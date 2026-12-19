---
title: 'Come: rendere pronte per la produzione le applicazioni «vibe-coded»'
date: '2026-10-15'
seoTitle: "Come rendere pronta per la produzione un'app vibe-coded"
description: 'Verifichi un''app creata con l''IA per sicurezza, configurazione, affidabilità, dati e distribuzione, e corregga ciò che manca prima del lancio.'
category: 'Sviluppo'
readTime: '6 min di lettura'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Conosce già il motivo? Passi alle istruzioni passo dopo passo &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Perché le app «vibe-coded» non sono pronte per l'ambito enterprise</h2>

<p>I builder di app con IA come Lovable ed Emergent possono trasformare un'idea in un'app funzionante in poche ore. Questa velocità deriva dal costruire il <strong>percorso ideale</strong> (happy path): il flusso in cui ogni utente si comporta bene, ogni servizio risponde e il traffico resta basso. Le applicazioni enterprise devono resistere a usi impropri, dipendenze che falliscono e picchi di traffico, e restare manutenibili per gli ingegneri che le ereditano.</p>

<p class="mt-4">Per far funzionare rapidamente una demo, le app «vibe-coded» adottano spesso scorciatoie che non appartengono a un sistema enterprise:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Il frontend parla direttamente con il database.</strong> Il browser legge e scrive i dati direttamente, protetto soltanto dalle regole a livello di riga del database. Manca un livello server che applichi la logica di business, controlli i permessi o convalidi l'input.</li>
<li><strong>La fiducia risiede nel browser.</strong> Identità, ruoli o prezzi sono forniti dal client, quindi un utente può modificarli.</li>
<li><strong>Segreti e impostazioni sono scritti nel codice.</strong> Le chiavi API sono nel codice e la configurazione non è separata per ambiente.</li>
<li><strong>Gli errori non sono gestiti.</strong> Nessun nuovo tentativo, alternativa o messaggio d'errore comprensibile, e le stack trace finiscono agli utenti.</li>
<li><strong>Nessuno vede cosa sta succedendo.</strong> Nessun log strutturato, tracciamento degli errori o metrica.</li>
<li><strong>È pensata per un solo utente.</strong> Lo stato in memoria si rompe quando l'app gira su più di un server e gli elenchi non sono paginati.</li>
<li><strong>Manca un percorso verso la produzione.</strong> Nessuna migrazione del database versionata, pipeline CI, backup, test o runbook.</li>
</ul>

<p class="mt-4">Le scansioni pre-pubblicazione dei builder aiutano, ma controllano le impostazioni di sicurezza di una sola piattaforma. Non coprono i requisiti enterprise più ampi: configurazione, affidabilità, dati, osservabilità, prestazioni, distribuzione, test e privacy.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> colma questa lacuna. Verifica qualsiasi codebase, che provenga da Lovable, da Emergent, da un agente di codifica o da un team tradizionale, rispetto a una checklist di prontezza per la produzione. Ottiene un punteggio, prove citate per ogni risultato e correzioni che approva lei prima che qualsiasi cosa cambi.</p>

<p class="mt-4">Per approfondire: <a href="/it/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Dal prototipo alla produzione</a> e la <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">documentazione di Production Hardening</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Cosa verifica Production Hardening</h2>

<p>La revisione copre nove pilastri. Ciascuno ha un proprio agente revisore e una serie di controlli.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Pilastro</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Controlli</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Lacune tipiche nelle app «vibe-coded»</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Sicurezza</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Sicurezza a livello di riga troppo permissiva, nessuna autorizzazione lato server, sessioni deboli, segreti esposti, nessun limite di frequenza né intestazioni di sicurezza</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Dati e database</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Nessuna migrazione versionata, connessioni illimitate, vincoli e indici mancanti, nessun backup</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Osservabilità</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Nessun log strutturato, ID di correlazione, tracciamento degli errori o metriche</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Affidabilità e gestione degli errori</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Eccezioni non gestite, stack trace esposte, nessuna alternativa quando una dipendenza fallisce</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Prestazioni e scalabilità</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Stato in memoria che si rompe tra più istanze, elenchi non paginati, query N+1, operazioni lente dentro la richiesta</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Build, distribuzione e operatività</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Runtime non fissati a una versione, nessuna pipeline CI, container eseguiti come root con segreti incorporati, nessun runbook</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Configurazione e ambiente</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Parametri scritti nel codice, variabili d'ambiente non convalidate, deriva della configurazione</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Test e qualità</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Copertura di test automatici scarsa o assente</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Privacy e conformità</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Dati personali non minimizzati né cifrati, nessun percorso di cancellazione, nessuna traccia di audit per le azioni sensibili</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Ogni pilastro ha una propria checklist con un ID, ciò che il controllo richiede e una gravità predefinita. Il pilastro Sicurezza è il più ampio:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Checklist del pilastro Sicurezza (da SEC-01 a SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Le checklist di tutti e nove i pilastri sono nella scheda <strong>Full checklist</strong>.</p>

<p class="mt-4">Ogni controllo riceve uno di quattro risultati, con la relativa motivazione e i file e gli intervalli di righe su cui si basa:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> il controllo è soddisfatto.</li>
<li><strong>Warning:</strong> una lacuna parziale, con una gravità.</li>
<li><strong>Failed:</strong> una lacuna evidente, con una gravità.</li>
<li><strong>Not applicable:</strong> il controllo non si applica al suo stack, ad esempio la sicurezza a livello di riga quando non esiste un database esposto al client.</li>
</ul>

<p class="mt-6">Il <strong>Production Readiness Score</strong> è la quota di controlli applicabili superati, con gli avvisi che valgono la metà, classificata da A a E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">La gravità non modifica il punteggio. Stabilisce l'ordine in cui correggere i problemi.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Scala di valutazione della prontezza per la produzione (da A a E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Esempio dal blog:</strong> un'app di messaggistica React creata con Lovable, <strong>Natter</strong> (86 file), è stata rivista in meno di sei minuti e ha ottenuto <strong>57, voto D</strong>. Il risultato più urgente era che l'identità dell'utente veniva fornita interamente dal browser, quindi qualsiasi utente poteva impersonarne un altro. Poiché l'app non aveva un database, una scansione incentrata sulla sicurezza a livello di riga non avrebbe trovato nulla.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Revisione Production Hardening di Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Passo dopo passo</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Passaggio 1: avviare un progetto di hardening</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Nella schermata di onboarding di Think4Ever (<em>«What do you need to understand or change?»</em>), scelga <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Scelta di Production hardening nella schermata di onboarding" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Importi la codebase in uno di questi tre modi:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> utilizzi un progetto locale senza collegare un account di controllo del codice sorgente</li>
<li><strong>Public GitHub URL:</strong> incolli il link di un repository pubblico e scelga il branch</li>
<li><strong>Connect a repository:</strong> autorizzi con le credenziali un repository GitHub, GitLab, Bitbucket, Git o SVN</li>
</ul>
<p class="mt-2">Per un'app Lovable o Emergent, colleghi il repository GitHub con cui si sincronizza, oppure esporti il codice come ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Importazione della codebase da sottoporre a hardening" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Passaggio 2: lasciare che Think4Ever mappi il sistema</h3>

<p>Think4Ever rileva lo stack tecnologico e costruisce il concept del progetto: flussi di business (con ruolo, schermata e dati per ogni passaggio), ruoli e permessi, e oggetti dati. I controlli vengono valutati rispetto a questa mappa, così la revisione comprende cosa l'app deve fare, non soltanto come appare il codice. La revisione attende che la mappa sia completa.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Creazione del concept a partire dalla codebase" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Passaggio 3: eseguire la revisione</h3>

<p>Un agente revisore per pilastro esegue i propri controlli. Ogni agente legge il riepilogo del concept, l'albero dei file e i file chiave come i manifest delle dipendenze, il Dockerfile, la configurazione CI, il README e i punti di ingresso, e può richiedere altri file sorgente. L'avanzamento si aggiorna in tempo reale e può chiudere la finestra mentre la revisione è in corso.</p>

<p class="mt-4">La revisione è una <strong>lettura statica del codice sorgente</strong>. Non compila, non esegue e non testa la sua app. I valori nei file <code>.env</code> sono nascosti ai revisori, che vedono solo i nomi delle variabili.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Revisione della codebase per la produzione" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Passaggio 4: leggere il report</h3>

<p>L'intestazione del report mostra il punteggio e il voto, il numero di controlli per ogni stato, un riepilogo in linguaggio semplice dei problemi più urgenti, lo stack rilevato, il numero di file analizzati e il modello utilizzato. Utilizzi <strong>Report Filters</strong> per mostrare i controlli falliti, con avviso, superati o non applicabili. Ogni risultato cita i file e le righe su cui si basa.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Punteggio di prontezza per la produzione e riepilogo dei risultati" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Utilizzi <strong>PDF</strong> per esportare il report per il suo team o per i revisori. Le esecuzioni precedenti restano nella cronologia delle revisioni.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Report completo della revisione e Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Passaggio 5: correggere i risultati</h3>

<p>Clicchi su <strong>Fix findings</strong> per correggere ogni controllo fallito più gli avvisi di gravità critica e alta, fino a 12 per volta, oppure su <strong>Fix this check</strong> per un singolo risultato. Poi scelga chi svolge il lavoro:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Clic su Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Scelta di come correggere i risultati" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Developer Agent di Think4Ever</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Il suo agente di codifica</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Come</td>
<td class="p-3 border border-gray-200">Viene eseguito in modalità DEV all'interno di Think4Ever</td>
<td class="p-3 border border-gray-200">Copi la richiesta di correzione in Claude Code, Cursor o Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Controllo</td>
<td class="p-3 border border-gray-200">Mostra un piano che elenca ogni file che creerà, modificherà o eliminerà e quali controlli risolve ciascuna modifica. Nulla cambia finché non clicca su <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Il suo strumento modifica la sua copia locale secondo le proprie regole di approvazione</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Costo</td>
<td class="p-3 border border-gray-200">Utilizza crediti Think4Ever</td>
<td class="p-3 border border-gray-200">Utilizza il suo abbonamento, nessun credito Think4Ever</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Salvataggio del risultato</td>
<td class="p-3 border border-gray-200">Scrive nei file del workspace. Esegua commit e push da <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">Reimporti il codice corretto in Think4Ever prima di rieseguire la revisione</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Revisione delle modifiche pianificate e Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La richiesta di correzione per gli strumenti esterni include i risultati, le prove, le raccomandazioni e le chiamate Think MCP che recuperano i risultati completi e le regole di valutazione.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Passaggio 6: rieseguire prima di ogni rilascio</h3>

<p>Clicchi su <strong>Run again</strong> dopo ogni ciclo di correzioni e prima di ogni rilascio. La nuova esecuzione verifica le sue correzioni e individua le regressioni, come un segreto che è ricomparso o un controllo di autorizzazione che è stato rimosso. Può anche avviare le esecuzioni dall'API REST (<code>POST /v1/projects/{id}/hardening/run</code>) o tramite MCP, ad esempio da una pipeline CI.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Percorso consigliato verso la produzione</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Esegua la scansione di sicurezza del suo builder, ad esempio i controlli pre-pubblicazione di Lovable.</li>
<li>Sottoponga l'app a hardening con Think4Ever su tutti e nove i pilastri.</li>
<li>Riesegua la revisione di Think4Ever prima di ogni rilascio.</li>
<li>Esegua un penetration test prima dei rilasci principali.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Domande frequenti</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Sostituisce la scansione integrata nel mio builder?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Continui a utilizzarla. Production Hardening copre tutti e nove i pilastri, non solo la sicurezza, e funziona con il codice di qualsiasi provenienza.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Il report è una certificazione SOC 2?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. È una prova di ciò che è stato verificato e riscontrato, utile per le verifiche SOC 2 e GDPR, ma non è l'attestazione di un revisore indipendente.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Sostituisce un penetration test?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Legge il codice sorgente senza eseguire l'app. Esegua un penetration test prima dei rilasci principali.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Cosa succede al mio codice?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>La revisione legge solo la copia importata nel suo workspace Think4Ever. Non si collega mai al suo computer né al suo repository originale. I revisori vedono un riepilogo, l'albero dei file e un insieme limitato di file, con i valori di <code>.env</code> nascosti. I file superiori a 400 KB non vengono mai letti.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Devo correggere tutto all'interno di Think4Ever?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Può inviare i risultati a Claude Code, Cursor o Codex e correggerli nel suo ambiente senza utilizzare crediti Think4Ever. Consulti <a href="/it/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Come: progettare in Think, programmare in Claude</a> per collegare il suo strumento.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Il punteggio salirà dopo le correzioni?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Riesegua la revisione. Ogni esecuzione viene memorizzata con il proprio punteggio e i propri verdetti, così può seguire i progressi e individuare le regressioni.</p>
</div>
</details>
</div>
</section>

</div>
