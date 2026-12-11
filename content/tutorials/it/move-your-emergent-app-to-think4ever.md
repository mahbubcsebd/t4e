---
unlisted: true
title: 'Come: spostare la propria app Emergent su Think4Ever e generare un report di Production Hardening'
seoTitle: 'Come spostare la sua app Emergent su Think4Ever'
date: '2026-12-09'
description: 'Porti su Think4Ever la sua app creata con Emergent. Colleghi il suo database MongoDB, la pubblichi con HTTPS e continui a modificarla qui.'
author: 'Sunil'
category: 'Migrazione'
readTime: '11 min di lettura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Panoramica</h2>

<p class="mt-4">Ora può portare su Think4Ever un'app creata con Emergent. Si tratta di un'app web con un server proprio e un database MongoDB. <strong>Lei porta il codice, indica l'indirizzo di un database proprio e preme Publish.</strong> Circa un minuto dopo l'app è online al suo indirizzo, con le sue pagine e il suo server insieme, e da quel momento la modifica qui.</p>

<p class="mt-4">Questa guida segue un esempio: una bacheca di attività per un team.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Cosa le serve:</strong> il codice della sua app in un repository GitHub (Emergent lo salva lì) e un database MongoDB proprio. Ne basta uno gratuito su MongoDB Atlas.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Cosa fa Think4Ever da solo</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Riconosce che l'app è stata creata con Emergent, con la sua parte web e la sua parte server.</li>
<li>Individua quali pacchetti la parte server utilizza davvero e installa quelli.</li>
<li>Esegue la parte server allo stesso indirizzo delle pagine, come avveniva in Emergent.</li>
<li>Sceglie il nome del database e genera il segreto con cui l'app firma l'accesso.</li>
<li>Controlla l'indirizzo del suo database prima di creare qualsiasi cosa.</li>
<li>Compila l'app, le assegna un indirizzo con HTTPS e la mette online.</li>
<li>Chiede all'app pubblicata se la sua parte server si è avviata e se il database risponde, e gliene dà notizia.</li>
</ul>

<p class="mt-4">Si registri a Think4Ever su <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> prima di iniziare.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Cosa si sposta e cosa resta</h2>

<p class="mt-4">Alcune parti della sua app si spostano insieme al codice. Altre restano in Emergent e lei le sostituisce con qualcosa di proprio.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Parte della sua app</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Dopo lo spostamento</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Il codice dell'app, parte web e parte server</td>
<td class="py-3 px-4 text-gray-800">Nel suo progetto Think4Ever. D'ora in poi lo modifica qui.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Il database</td>
<td class="py-3 px-4 text-gray-800">Un database MongoDB proprio. L'app vi predispone da sola ciò che le serve.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">I record e i file caricati presenti in Emergent</td>
<td class="py-3 px-4 text-gray-800">Restano lì: Emergent non permette di raggiungere il suo database dall'esterno. Il nuovo database parte vuoto.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">La chiave IA di Emergent</td>
<td class="py-3 px-4 text-gray-800">Funziona solo all'interno di Emergent. Inserisca una chiave propria del servizio IA utilizzato dalla sua app; la finestra indica quale.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">L'accesso tramite la pagina di Emergent</td>
<td class="py-3 px-4 text-gray-800">Quella pagina appartiene a Emergent e non viene spostata. Chieda all'agente, qui, di aggiungere un accesso proprio.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 1: estrarre il codice da Emergent</h2>

<p class="mt-4">Emergent consegna l'intero progetto tramite GitHub. Lo fa una sola volta.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>In Emergent apra il suo progetto. Prema il pulsante <strong>+</strong> in basso a sinistra nella casella dei messaggi e scelga <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Il menu + in Emergent con Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Autorizzi Emergent a utilizzare il suo account GitHub, scelga o crei un repository e prema <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Il repository si trova ora nel suo account GitHub. Le servirà il suo indirizzo nel passaggio 3. Se preferisce un file, apra il repository su GitHub e scelga <strong>Code</strong>, poi <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> fa parte dei piani a pagamento di Emergent. Con il piano gratuito Emergent mostra i file ma non li consegna.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 2: procurarsi un database</h2>

<p class="mt-4">All'interno di Emergent il database della sua app è gestito da Emergent. Qui l'app utilizza un database MongoDB di sua proprietà. Se ne ha già uno, prenda la sua stringa di connessione e passi al passaggio 3. In caso contrario, ne basta uno gratuito, che richiede pochi minuti:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Su <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> crei un account e un cluster, e scelga <strong>Free</strong>. MongoDB Atlas crea per lei un utente del database e ne mostra la password una sola volta: la conservi.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Apra <strong>Network Access</strong>, prema <strong>Add IP Address</strong>, inserisca <code>0.0.0.0/0</code> e prema <strong>Confirm</strong>. La sua app viene eseguita su un host che non ha indirizzi fissi, quindi il database deve accettare connessioni da qualsiasi luogo; a proteggerlo sono il nome utente e la password.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry in MongoDB Atlas con 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Apra il suo cluster, prema <strong>Connect</strong>, scelga <strong>Drivers</strong> e copi la stringa di connessione. Al posto di <code>&lt;db_password&gt;</code> inserisca la password dell'utente del database.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Connessione al cluster con la stringa di connessione Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 3: portare il codice in Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>In Think4Ever prema <strong>Create New Project</strong>. Nella prima schermata scelga <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Scelta di Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Scelga da dove proviene il codice: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> per un repository privato, oppure <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Scelta dell'origine del codice" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Incolli l'indirizzo del repository, oppure scelga lo ZIP, e prema <strong>Import</strong>. L'importazione richiede pochi secondi.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Caricamento del progetto come ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 4: pubblicare</h2>

<p class="mt-4">Quando il codice è dentro, la finestra <strong>Publish App</strong> si apre da sola. La prima riga indica cosa ha trovato: un'app React con un server Python, creata con Emergent, con MongoDB. Sotto, la finestra indica ciò che non viene trasferito. Chiede una sola cosa.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="La finestra Publish App prima dell'inserimento della stringa di connessione" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Scelga l'indirizzo. Un nome è già compilato; lo cambi se lo desidera. La riga sotto il campo indica subito se l'indirizzo è libero.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Incolli la stringa di connessione del passaggio 2 in <strong>MongoDB connection string</strong>. Va direttamente al luogo in cui viene eseguita la sua app; Think4Ever non la conserva.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Prema <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="La finestra Publish App con la stringa di connessione inserita" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La stringa di connessione viene controllata prima che venga creato qualsiasi cosa. Se contiene ancora il segnaposto della password, oppure se è l'indirizzo che Emergent utilizzava all'interno della propria macchina, la finestra lo segnala subito e non viene pubblicato nulla.</p>

<p class="mt-4">La finestra mostra ogni passaggio. Richiede circa un minuto. Può chiudere la finestra; la pubblicazione prosegue.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Avanzamento della pubblicazione: preparazione, lettura, invio, compilazione, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 5: la sua app è online</h2>

<p class="mt-4">La finestra mostra l'indirizzo. Sotto, Think4Ever indica cosa ha riscontrato interrogando l'app pubblicata: la parte server risponde, e risponde anche il suo database.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="L'app è online e il suo server e il suo database rispondono" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Se il database non risponde, lo stesso punto ne spiega il motivo e cosa modificare, più spesso la regola del passaggio 2 in <strong>Network Access</strong> oppure la password nella stringa di connessione.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="La bacheca di attività al suo nuovo indirizzo" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">L'app al suo nuovo indirizzo.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 6: modificare l'app</h2>

<p class="mt-4">Prema il pulsante <strong>Dev Mode</strong>. I file della sua app sono a destra, la chat con il Developer Agent è a sinistra e la parte alta della pagina indica dove l'app è online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode con la chat del Developer Agent e i file dell'app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Chieda una modifica con parole sue, come faceva in Emergent. Indichi la modifica e che la desidera online, in un solo messaggio:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Aggiungi una priorità alle attività: Bassa, Normale o Alta. Falla scegliere quando si aggiunge un'attività (Normale per impostazione predefinita), salvala insieme all'attività e mostrala accanto al responsabile nell'elenco. Poi aggiorna l'app online.</p>
</blockquote>

<p class="mt-4">L'agente mostra prima ciò che sta per fare. <strong>Nulla cambia finché non preme Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Il piano dell'agente, con Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Poi modifica il codice e aggiorna l'app online. Questa modifica ha interessato entrambe le parti dell'app: la parte server ora conserva la priorità insieme a ogni attività, e la parte web la richiede e la mostra. In questo esempio ha richiesto circa due minuti.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="L'agente riferisce le modifiche alla parte server e alla parte web" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="La bacheca di attività con il nuovo campo della priorità" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">L'app al suo indirizzo, con la modifica.</figcaption>
</figure>

<p class="mt-4">Se chiede una modifica senza chiedere di metterla online, l'agente modifica solo il codice. La metta online più tardi con <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 7: testare l'app</h2>

<p class="mt-4">Chieda nella stessa chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testa l'app online: aggiungi un'attività con il titolo «Chiamare il fornitore», responsabile «Anna», una scadenza qualsiasi e priorità Alta. Verifica che compaia nell'elenco con la sua priorità, poi contrassegnala come completata e verifica che venga conteggiata tra le completate.</p>
</blockquote>

<p class="mt-4">Il tester agent apre la sua app pubblicata in un browser proprio, la percorre come farebbe una persona e riferisce cosa funziona e cosa no. Un problema che individua viene salvato come segnalazione, che può passare al Developer Agent.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Il tester agent percorre l'app online e riferisce il risultato" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Il tester lavora sull'app che è online, quindi pubblichi una modifica prima di chiederne il test.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 8: avviare, fermare e aggiornare</h2>

<p class="mt-4">Tutto si trova in un'unica finestra, <strong>Publish App</strong>. In Dev Mode è nel menu <strong>Run</strong>; in Design Mode è sotto <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Vuole</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Faccia così</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Avviare l'app (metterla online)</td>
<td class="py-3 px-4 text-gray-800">Prema <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mettere online una modifica del codice</td>
<td class="py-3 px-4 text-gray-800">Prema <strong>Update the app</strong>, oppure chieda all'agente: «aggiorna l'app online»</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Fermare l'app</td>
<td class="py-3 px-4 text-gray-800">Prema <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Riavviarla dopo un arresto</td>
<td class="py-3 px-4 text-gray-800">Incolli di nuovo la stringa di connessione e prema <strong>Publish</strong>. L'indirizzo e il nome del database vengono ricordati, quindi i suoi record sono ancora lì</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tornare a uno stato precedente dei file</td>
<td class="py-3 px-4 text-gray-800">Prema <strong>Versions</strong> e scelga quello desiderato</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Capire perché un aggiornamento non è terminato</td>
<td class="py-3 px-4 text-gray-800">La finestra mostra il motivo. <strong>Show the build log</strong> apre il log completo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Utilizzare un dominio proprio</td>
<td class="py-3 px-4 text-gray-800">Lo digiti in <strong>Your own domain</strong> e prema <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cambiare il database o la chiave di un altro servizio</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, poi <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> chiede prima una conferma. L'indirizzo smette di rispondere entro circa mezzo minuto. Il suo progetto, il suo codice e i record del suo database non vengono toccati.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="La conferma Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Per riavviare l'app, incolli la stringa di connessione e prema <strong>Publish</strong>. Think4Ever non conserva la stringa di connessione, quindi la richiede di nuovo; l'indirizzo viene ricordato.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App dopo che l'app è stata portata offline" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 9: cosa funziona in modo diverso qui</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>La parte server della sua app funziona mentre risponde a una richiesta. Un job che eseguiva con un timer proprio, o una connessione attiva che teneva aperta, qui non viene eseguito; la finestra lo segnala prima della pubblicazione quando la sua app ne ha uno.</li>
<li>I file che la sua app salva sul disco del proprio server qui sono temporanei. I caricamenti che devono restare richiedono un servizio di archiviazione; l'agente può aggiungerne uno.</li>
<li>Una chiave che la parte server legge all'avvio compare nella finestra come campo a sé. La inserisca prima di pubblicare: senza di essa la parte server potrebbe non avviarsi, e la finestra indica allora il nome della chiave.</li>
</ul>

<p class="mt-4">Una parte server che include librerie molto pesanti (machine learning, un browser) può essere troppo grande per essere eseguita qui. La finestra lo segnala, con la dimensione.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 10: rendere la sua app pronta per la produzione</h2>

<p class="mt-4">La sua app è online e l'ha testata. Prima di comunicare l'indirizzo a utenti reali, verifichi se il codice è pronto per loro. Emergent le ha fornito rapidamente un'app funzionante; Production Hardening le dice cosa serve per eseguirla in modo sicuro e affidabile.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Cosa fa Production Hardening</h3>

<p class="mt-4">Verifica il suo codice rispetto a una checklist di prontezza per la produzione che copre nove pilastri: Sicurezza; Configurazione e ambiente; Affidabilità e gestione degli errori; Dati e database; Osservabilità; Prestazioni e scalabilità; Build, distribuzione e operatività; Test e qualità; Privacy e conformità. Ottiene tre cose:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>un Production Readiness Score e un voto,</li>
<li>un verdetto per ogni controllo, con le prove trovate nel suo codice,</li>
<li>richieste di correzione che può passare al Developer Agent di Think4Ever o al suo agente di codifica.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Il report di Production Hardening: punteggio di prontezza, tecnologia rilevata e primi controlli del pilastro Sicurezza" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Per saperne di più sul report, sui suoi pilastri e sui suoi controlli, consulti la <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentazione di Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Avviare una revisione</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Nella schermata di onboarding di Think4Ever, scelga <strong>Production Hardening</strong>.</li>
<li>Importi lo stesso codice che ha spostato in precedenza: incolli l'URL GitHub pubblico (può scegliere un branch) oppure carichi uno ZIP. Se il repository creato per lei da Emergent è privato, lo scarichi come ZIP da GitHub (<strong>Code → Download ZIP</strong>) e carichi quello. I repository privati devono essere importati come ZIP.</li>
<li>Think4Ever rileva lo stack tecnologico (per questa app, una parte web React con un server Python e MongoDB) e analizza il codice per mappare i flussi di business, i ruoli e i permessi, e gli oggetti dati. La revisione parte quando questa mappa è pronta.</li>
<li>Un agente revisore per pilastro esegue i propri controlli, e può seguire l'avanzamento pilastro per pilastro. Può chiudere la finestra; la revisione continua a funzionare.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cosa esaminano i revisori</h3>

<p class="mt-4">Ogni revisore riceve il riepilogo del concept, il profilo tecnologico, l'albero dei file del workspace e i file chiave come i manifest delle dipendenze, il Dockerfile, la configurazione CI, il README e i punti di ingresso. Può richiedere altri file, fino a tre round da otto. I valori nei file <code>.env</code> vengono sostituiti con i soli nomi delle variabili, i file superiori a 400 KB non vengono mai letti e l'intero repository non viene mai inviato al modello.</p>

<p class="mt-4">La revisione lavora solo sulla copia del codice presente nel suo workspace Think4Ever. Non si collega mai al suo computer né al repository originale. Il riepilogo dell'esecuzione e ogni verdetto, con le sue prove e la sua raccomandazione, vengono conservati insieme al suo progetto.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>I suoi segreti restano fuori dalla revisione.</strong> La sua stringa di connessione MongoDB non viene mai conservata da Think4Ever, e qualsiasi chiave nei file <code>.env</code> viene ridotta al solo nome prima che venga inviato qualcosa al modello.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Leggere il report</h3>

<p class="mt-4">Ogni controllo termina con uno di quattro stati:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Stato</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Cosa significa</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Il revisore ha trovato prove che il controllo è soddisfatto.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Soddisfatto in parte. Ha una gravità che indica con quanta urgenza occuparsene.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Non soddisfatto. Ha una gravità (un valore predefinito per il controllo, che il revisore può adeguare al caso specifico).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Il controllo non può applicarsi allo stack rilevato, quindi viene saltato prima che si avvii qualsiasi revisore. Un controllo che termina senza verdetto viene registrato come errore ed elencato anch'esso qui.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Ogni risultato spiega il ragionamento e cita i file e gli intervalli di righe esatti su cui si basa, così può aprire il codice e vedere il problema di persona. Utilizzi i filtri sopra la checklist per mostrare solo i controlli falliti, con avviso, superati o non applicabili. Parta da <strong>Failed</strong>.</p>

<p class="mt-4">L'intestazione del report riepiloga l'esecuzione: punteggio e voto, conteggio per stato, un riepilogo in linguaggio semplice dei problemi più urgenti, quando è iniziata l'esecuzione e quanto è durata, lo stack rilevato, il numero di file analizzati, e il modello e il numero di chiamate al modello utilizzati.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Come viene calcolato il punteggio</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Punteggio = 100 × (Passed + 0,5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Il risultato viene arrotondato a un numero intero. I controlli non applicabili e quelli senza verdetto sono esclusi, così un'app piccola non viene penalizzata per funzionalità che non ha. La gravità non modifica il punteggio; decide solo l'ordine in cui correggere i problemi. Ad esempio, 25 superati, 6 avvisi e 4 falliti danno 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Correggere i risultati</h3>

<p class="mt-4">Può correggere tutto in una volta oppure un risultato alla volta:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> passa tutti i controlli falliti più gli avvisi di gravità critica e alta, fino a 12 per volta.</li>
<li><strong>Fix this check</strong>, accanto a qualsiasi risultato, passa solo quel risultato.</li>
</ul>

<p class="mt-4">In entrambi i casi sceglie poi chi esegue la correzione.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opzione 1: il Developer Agent di Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>L'agente legge i file citati come prova.</li>
<li>Prima di modificare qualsiasi cosa, mostra un piano: ogni file che creerà, aggiornerà o eliminerà, cosa fa ciascuna modifica e quali controlli risolve.</li>
<li>Prema <strong>Confirm &amp; Apply</strong> per procedere, oppure <strong>Reject</strong> per scartare il piano. Nulla cambia finché non conferma.</li>
</ol>

<p class="mt-4">Questa opzione utilizza crediti della piattaforma. L'agente scrive direttamente nei file del suo workspace Think4Ever ed esegue poi i test o il lint già presenti nel progetto, se ce ne sono. Non apre una pull request né esegue un commit al posto suo; esegua commit e push dalla finestra Version Control (GitHub, GitLab o Bitbucket). Poi prema <strong>Update the app</strong> nella finestra <strong>Publish App</strong> (oppure chieda all'agente di mettere online la modifica) affinché le correzioni raggiungano il suo indirizzo online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opzione 2: il suo agente di codifica (MCP)</h3>

<p class="mt-4">Copi la richiesta di correzione in Claude Code, Cursor o Codex. Contiene i risultati, le prove, le correzioni consigliate e le chiamate thinkMCP che il suo strumento può utilizzare per recuperare i risultati completi e le regole di valutazione. Il suo strumento modifica la sua copia locale del codice con il suo abbonamento, quindi non vengono utilizzati crediti Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Importante:</strong> la revisione verifica sempre la copia del codice presente nel suo workspace Think4Ever. Se corregge in locale, reimporti il codice o lo riscriva tramite l'API dei file prima di rieseguire la revisione. In caso contrario la prossima esecuzione valuterà il vecchio codice.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Verificare e mantenere l'hardening</h3>

<p class="mt-4">Non esiste un passaggio di verifica separato: la revisione successiva è la verifica. Prema <strong>Run again</strong> dopo ogni ciclo di correzioni e prima di ogni rilascio. Questo intercetta le regressioni, come un segreto che è ricomparso nel codice o un controllo di autorizzazione che è stato rimosso. Le esecuzioni precedenti restano nella cronologia delle revisioni, così può confrontare i punteggi nel tempo, e <strong>PDF</strong> esporta qualsiasi report da condividere con il suo team o con un cliente.</p>

<p class="mt-4">Production Hardening legge il codice ma non compila, non esegue e non testa l'app. Due elementi lo completano:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Il tester agent (vedi Testare l'app) mette alla prova l'app online dopo la pubblicazione delle correzioni.</li>
<li>Un penetration test prima di un rilascio importante, perché un pen test attacca l'applicazione in esecuzione, cosa che una revisione statica non può fare.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">A cosa prestare particolare attenzione in un'app Emergent</h3>

<p class="mt-4">Alcune parti di questo spostamento meritano particolare attenzione quando legge il report:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Il database.</strong> La sua regola di rete MongoDB è aperta a <code>0.0.0.0/0</code>, quindi a proteggere il database sono il nome utente e la password. Consideri urgente qualsiasi risultato su come vengono gestite la stringa di connessione o le credenziali.</li>
<li><strong>L'accesso.</strong> La pagina di accesso di Emergent non si è spostata con la sua app. Se ha chiesto al Developer Agent di aggiungerne una propria, i risultati di Sicurezza mostreranno se le rotte e i dati sono davvero protetti da essa.</li>
<li><strong>Caricamenti e lavoro in background.</strong> I file salvati sul disco del server sono temporanei e i job basati su timer non vengono eseguiti (passaggio 9). I risultati di Affidabilità e Dati in queste aree di solito significano aggiungere un servizio di archiviazione o spostare il lavoro.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Da sapere</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Non sostituisce la scansione di sicurezza della sua piattaforma. Continui a utilizzarla; Production Hardening aggiunge gli altri otto pilastri e funziona con il codice di qualsiasi provenienza.</li>
<li>Il report non è una certificazione SOC 2. È una prova di ciò che è stato verificato e di ciò che è stato riscontrato. SOC 2 è un'attestazione di un revisore indipendente. I controlli SEC-03, SEC-09, PRIV-01 e PRIV-02 coprono i controlli esaminati dalle verifiche SOC 2 e GDPR.</li>
<li>Lo automatizzi. Avvii un'esecuzione con <code>POST /v1/projects/{id}/hardening/run</code> utilizzando un token di accesso con l'ambito <code>agents:submit</code> (per leggere una revisione serve <code>projects:read</code>). I token possono essere limitati a progetti specifici. <code>get_hardening_checklist</code> con <code>include_instructions</code> restituisce la checklist e le regole di valutazione tramite l'API o MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Suggerimenti e domande frequenti</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Posso spostare la mia app Emergent con il piano gratuito?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p><strong>Save to GitHub</strong> di Emergent fa parte dei suoi piani a pagamento. Con il piano gratuito Emergent mostra i file ma non li consegna, quindi non è possibile estrarre il codice tramite GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>I miei record e i file caricati vengono trasferiti?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Emergent non permette di raggiungere il suo database dall'esterno, quindi i record e i file caricati restano lì. Il nuovo database MongoDB parte vuoto e l'app vi predispone da sola ciò che le serve.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Perché il database accetta connessioni da 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>La sua app viene eseguita su un host che non ha indirizzi fissi, quindi il database deve accettare connessioni da qualsiasi luogo. A proteggerlo sono il nome utente e la password del database.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever conserva la mia stringa di connessione?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Va direttamente al luogo in cui viene eseguita la sua app. Per questo Think4Ever la richiede di nuovo quando riavvia l'app dopo un arresto.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Il mio accesso era fornito da Emergent. E ora?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>La pagina di accesso di Emergent appartiene a Emergent e non viene spostata. Chieda al Developer Agent in Think4Ever di aggiungere un accesso proprio.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Pronto a portare la sua app?</strong> Inizi gratuitamente su <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, scelga <strong>Analyze existing code</strong> e porti qui il suo progetto Emergent.</p>
</section>
