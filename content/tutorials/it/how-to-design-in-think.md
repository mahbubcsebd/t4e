---
title: 'Come: progettare in Think, programmare in Claude'
date: '2026-10-07'
description: 'Scopra come collegare Claude Code a Think4Ever e sviluppare il suo progetto, dalla progettazione fino all''app in esecuzione.'
author: 'Sunil'
category: 'Sviluppo'
readTime: '5 min di lettura'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Panoramica</h2>
<p>Think4Ever conserva il progetto della sua applicazione: concept, requisiti, flussi, schermate dell'interfaccia e attività. Claude Code scrive il codice. Il server Think MCP collega i due, così Claude Code legge il suo progetto in Think e sviluppa in base ad esso.</p>

<p class="mt-4">Questa guida mostra come:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Collegare un progetto Claude Code a Think4Ever in circa due minuti</li>
<li>Scegliere come e dove viene creato il codice</li>
<li>Creare, testare ed eseguire l'app su un URL pubblico di Think4Ever</li>
<li>Mantenere Think4Ever e il codice sincronizzati</li>
</ul>

<p class="mt-4">Gli stessi passaggi valgono per qualsiasi agente di codifica che supporti MCP, come Cursor oppure OpenAI Codex.</p>

<p class="mt-4"><strong>A chi è rivolta.</strong> Se lavora da solo su un piccolo progetto, Claude Code da solo può bastare. Utilizzi Think4Ever con Claude Code quando più sviluppatori condividono un progetto, oppure quando ha bisogno di vedere e controllare i flussi di business che ne stanno alla base. Think4Ever custodisce il «cervello» condiviso del progetto, così i membri del team possono lavorare in parallelo dalle proprie sessioni di Claude Code.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Come si collegano le parti" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Come si collegano le parti</figcaption>
</figure>

<p>Claude Code legge il progetto dal suo progetto Think4Ever e scrive il codice nel workspace di Think4Ever, dove l'app viene eseguita.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Prima di iniziare</h2>
<p>Le servono:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Un account Think4Ever e un progetto con il concept già definito (requisiti, flussi e, idealmente, schermate dell'interfaccia)</li>
<li>Claude Code installato su Windows o macOS</li>
<li>Una cartella vuota sul suo computer per questo progetto</li>
<li>Facoltativo: Git o un altro sistema di controllo di versione, se desidera il codice nel suo repository</li>
</ul>

<p class="mt-4"><strong>Suggerimento:</strong> progetti le schermate dell'interfaccia in Think4Ever prima di iniziare a programmare. L'app dimostrativa ha saltato questo passaggio, quindi Claude Code ha progettato le schermate da sé. Quando le schermate sono pianificate prima in Think4Ever, l'app viene costruita schermata per schermata in base ad esse e il risultato è molto migliore.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Passaggio 1: collegare Claude Code a Think4Ever</h2>
<p>Il collegamento si fa una sola volta per progetto e richiede circa due minuti.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Crei una cartella per il progetto sul suo computer, apra un terminale, si sposti al suo interno con <code>cd</code> e avvii Claude Code.</li>
<li>In Think4Ever, apra il suo progetto e scelga <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Menu MCP e Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Clicchi su <strong>Create token</strong> e copi subito il token. Viene mostrato una sola volta. Potrà gestire o revocare i token in seguito da <strong>API → Access Tokens</strong>.</li>
<li>Copi il comando <strong>Add the server</strong> dalla stessa pagina. Ha questo aspetto:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Pagina MCP di Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Incolli il comando nel terminale, oppure in Claude Code lasciando che lo esegua lui. Claude Code conferma che il server MCP Think4Ever è stato aggiunto e collegato.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Configurazione di Claude Code nel terminale" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Riavvii Claude Code nella stessa cartella. Gli strumenti di un nuovo server MCP vengono caricati solo in una nuova sessione. Può anche eseguire <code>/mcp</code> per verificare che siano stati caricati.</li>
<li>Verifichi il collegamento. Chieda a Claude Code qualcosa come <em>«Vedi il mio progetto Think4Ever?»</em> Dovrebbe indicare il nome del suo progetto.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Verifica del collegamento con Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Per condividere la configurazione con il suo team, la stessa pagina offre anche <code>--scope user</code> (disponibile in ogni progetto) e un file <code>.mcp.json</code> che può includere nel repository. Non inserire mai il suo token in un file di cui faccia il commit. Faccia leggere il token al file condiviso da una variabile d'ambiente e faccia creare a ogni persona il proprio token.</p>

<p class="mt-4">Una volta collegato, Claude Code può utilizzare gli strumenti Think MCP per leggere e modificare il suo progetto:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Area</th><th class="px-6 py-3 border border-gray-200">Cosa può fare l'agente</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Progetti</td><td class="px-6 py-4 border border-gray-200">Elencare, leggere, creare e aggiornare i progetti</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept</td><td class="px-6 py-4 border border-gray-200">Leggere il concept attivo, elencare le opzioni tecnologiche</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Attività</td><td class="px-6 py-4 border border-gray-200">Elencare le attività, leggere un'attività</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">File</td><td class="px-6 py-4 border border-gray-200">Leggere l'albero dei file, cercare file, cercare all'interno dei file, trovare e sostituire, eliminare file</td></tr>
</tbody>
</table>
</div>

<p>Per vedere tutti gli strumenti, apra <strong>MCP & Tools → Tools & Test</strong> nel suo progetto Think4Ever e clicchi su <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Elenco degli strumenti MCP" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Passaggio 2: scegliere come sviluppare</h2>
<p>Chieda a Claude Code come è possibile sviluppare questo progetto, ad esempio: <em>«Quali opzioni di sviluppo abbiamo?»</em> Non deve specificare locale o cloud. Il server Think MCP informa già Claude Code delle opzioni, e lui gliele elenca.</p>

<p class="mt-4">In ogni scenario si progetta in Think4Ever. Cambia chi scrive il codice e dove viene eseguito.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Scenario</th>
<th class="px-6 py-3 border border-gray-200">Chi sviluppa</th>
<th class="px-6 py-3 border border-gray-200">Dove viene eseguito</th>
<th class="px-6 py-3 border border-gray-200">Utilizzo dell'IA</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Progettare in Think4Ever, sviluppare in Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Gli agenti di Think4Ever (Developer, Database, Security, Test Cases e altri) scrivono il codice a partire dal suo progetto</td>
<td class="px-6 py-4 border border-gray-200">Cloud di Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Crediti IA di Think4Ever</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Progettare in Think4Ever, sviluppare in locale con Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Claude Code legge il progetto tramite MCP e costruisce l'app nella sua cartella locale</td>
<td class="px-6 py-4 border border-gray-200">Il suo computer. Server dell'app, database e servizi sono eseguiti in locale (ad esempio Node e MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Il suo piano Claude Code</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Progettare in Think4Ever, sviluppare nel cloud di Think4Ever tramite Claude Code (consigliato)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code legge il progetto e scrive il codice direttamente nel suo workspace Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Strumenti cloud di Think4Ever: server dell'app, database, servizi e un URL pubblico</td>
<td class="px-6 py-4 border border-gray-200">Il suo piano Claude Code</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code può utilizzare nomi propri per questi scenari. Nella demo li ha chiamati «Develop inside Think4Ever» (scenario 1), «Develop locally with me» (scenario 2) e «Hybrid» (scenario 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Opzioni di sviluppo di Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Consigliato: scenario 3.</strong> Claude Code scrive il codice con il suo piano, e Think4Ever conserva in un unico posto condiviso dal team il progetto, l'app ospitata e il relativo database.</p>

<p class="mt-4">Per lo scenario 3, Claude Code le chiede poi <strong>come deve essere creato il codice all'interno di Think4Ever</strong>. Scelga <strong>I write it into Think4Ever</strong>. Claude Code scrive allora ogni file direttamente nel suo workspace Think4Ever. Le altre scelte affidano la scrittura del codice agli agenti di Think4Ever, ovvero lo scenario 1, che consuma crediti IA di Think4Ever.</p>

<p class="mt-4">Se Claude Code inizia comunque a scrivere i file in locale, gli dica <em>«not locally»</em>. Le chiederà se eliminare la struttura locale e passerà a scrivere in Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Scelta di come viene creato il codice" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Passaggio 3: creare, testare ed eseguire l'app</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Avviare lo sviluppo.</strong> Dica a Claude Code di iniziare a sviluppare. Scrive i file nel suo progetto Think4Ever e può vederli comparire nell'esplora file del progetto man mano che vengono scritti.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="I file compaiono in Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Avviare il servizio.</strong> Dica a Claude Code di avviare il servizio. Think4Ever ospita l'app e le fornisce un URL pubblico che chiunque può aprire. Condivida quell'URL con Claude Code.</li>
<li><strong>Lasciare che Claude Code la testi.</strong> Claude Code apre l'URL pubblico in un browser, controlla le pagine e corregge i bug che trova. Tutto il debug avviene in Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code che testa l'app" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Aggiungere dati dimostrativi.</strong> Un'app nuova è vuota. Chieda a Claude Code di <em>«aggiungere anche dati dimostrativi»</em>. Nella demo ha aggiunto uno script di popolamento con artisti e brani di esempio, completi di copertine.</li>
<li><strong>Lasciare che anche Think4Ever corregga i problemi.</strong> L'agente di Think4Ever può individuare problemi nel codice inviato da Claude Code. Li invii in correzione da Think4Ever. In questo caso, due agenti lavorano sullo stesso progetto.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever e Claude Code al lavoro insieme" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Rivedere e ripetere.</strong> Apra l'URL pubblico, controlli l'app e chieda a Claude Code eventuali modifiche al design o alle funzionalità.</li>
</ol>

<p class="mt-4"><strong>Regolare quanto Claude Code ragiona.</strong> In Claude Code può impostare il livello di impegno (ad esempio high, medium o max). Un impegno più alto significa un ragionamento più lungo a ogni passaggio e un maggiore consumo di token.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Suggerimenti e risoluzione dei problemi</h2>

<p class="mt-4"><strong>Claude Code sviluppa in locale anche se ho detto di sviluppare in Think4Ever.</strong> Claude Code non sempre segue le istruzioni. Può costruire e testare prima sul suo computer, per poi trasferire il tutto in Think4Ever. Se non lo desidera, lo dica chiaramente all'inizio: <em>«Do not run anything locally. Build and run only inside Think4Ever.»</em> Glielo ricordi se se ne dimentica.</p>

<p class="mt-4"><strong>Due agenti si sovrascrivono a vicenda il codice.</strong> Non lasci che Claude Code e l'agente di Think4Ever modifichino gli stessi file nello stesso momento. Attenda che uno finisca, oppure ne interrompa uno, prima che parta l'altro.</p>

<p class="mt-4"><strong>L'app in Think4Ever non mostra le mie ultime modifiche.</strong> Claude Code potrebbe essere ancora in fase di distribuzione, oppure potrebbe aver sviluppato in locale senza ancora trasferire il codice. Attenda la fine della distribuzione, poi esegua di nuovo l'app in Think4Ever.</p>

<p class="mt-4"><strong>Dopo aver spostato il codice, i collegamenti puntano a un database locale.</strong> Il codice scritto in origine per il suo computer (collegamenti al database, stringhe di connessione) va aggiornato prima di poter funzionare in Think4Ever. Chieda a Claude Code di correggerli per l'ambiente di Think4Ever.</p>

<p class="mt-4"><strong>Dopo la scrittura del codice, il concept di Think4Ever non è aggiornato.</strong> Chieda a Think4Ever di avviare una nuova scansione del codice. Aggiorna la struttura del progetto e i concetti, così da farli corrispondere.</p>

<p class="mt-4"><strong>Controllo di versione.</strong> Ha due possibilità: mantenere il codice in locale e collegare Git o SVN dal suo computer, oppure utilizzare il controllo di versione di Think4Ever. Scelga quella più adatta al suo team.</p>

<p class="mt-4"><strong>Lavorare in team.</strong> Dia ai colleghi l'accesso al progetto Think4Ever. Ognuno collega la propria sessione di Claude Code (passaggio 1) e lavora in parallelo senza compromettere il lavoro degli altri.</p>

<p class="mt-4"><strong>Altri agenti di codifica.</strong> Cursor, OpenAI Codex e altri agenti che supportano MCP si collegano allo stesso modo e ottengono gli stessi strumenti Think MCP.</p>
</section>

</div>
