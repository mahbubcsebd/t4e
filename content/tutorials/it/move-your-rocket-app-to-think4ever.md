---
title: 'Come: spostare la propria app Rocket.new su Think4Ever'
seoTitle: "Rocket.new chiude: sposti la sua app su Think4Ever"
date: '2026-12-03'
description: 'Rocket.new chiude il 31 dicembre 2026. Esporti il suo codice Rocket.new, lo pubblichi su Think4Ever con HTTPS, mantenga i dati Supabase e continui a modificarlo.'
seoDescription: "Rocket.new chiude il 31 dicembre 2026. Esporti il codice, lo pubblichi su Think4Ever con HTTPS, mantenga i dati Supabase e continui a svilupparlo."
author: 'Sunil'
category: 'Migrazione'
readTime: '10 min di lettura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Panoramica</h2>

<p class="mt-4">Rocket.new chiude il 31 dicembre 2026. Ha chiesto ai suoi utenti di scaricare codice e dati entro quella data e non vende più nuovi piani (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Non dia per scontato che la sua app resti online su Rocket.new dopo il 31 dicembre. Se ha creato un'app con Rocket.new, deve trovarle una nuova casa prima di quella data.</p>

<p class="mt-4">Think4Ever prende il codice che ha già e lo rimette online, di solito in uno o due minuti. Nulla viene rigenerato da zero: <strong>lei porta il suo codice, preme Publish e la sua app funziona al nuovo indirizzo con HTTPS</strong>. Se la sua app conserva i dati in Supabase, restano nel suo progetto Supabase e continuano a funzionare con gli stessi dati.</p>

<p class="mt-4">Una volta che l'app è online, continua a svilupparla chiedendo con parole semplici. Il Developer Agent modifica il codice e aggiorna l'app online, il tester agent la verifica come farebbe un visitatore e Think4Ever può trasformare il suo codice in un <strong>blueprint vivo</strong>: una mappa di ogni schermata, flusso di business, regola e oggetto dati della sua app.</p>

<p class="mt-4">Questa guida copre tre percorsi. Scelga quello adatto alla sua app:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Percorso 1: la sua app Rocket.new non ha un database.</strong> Un sito, un negozio online o una landing page. Lei porta il codice e preme Publish. Non c'è alcun account da collegare e nulla da inserire.</li>
<li><strong>Percorso 2: la sua app Rocket.new utilizza un database Supabase.</strong> Porti il codice, colleghi il suo account Supabase con un clic e preme Publish. I suoi dati non si spostano.</li>
<li><strong>Percorso 3: non ha codice da portare, oppure vuole ricominciare da zero.</strong> Descriva l'app con parole sue. Think4Ever la progetta, la sviluppa su Next.js e Supabase e la mette online.</li>
</ul>

<p class="mt-4">Tutti e tre i percorsi arrivano allo stesso punto: un'app online che può modificare, testare, fermare e riavviare da un'unica finestra. Questa parte è descritta una sola volta, dopo i tre percorsi.</p>

<p class="mt-4"><strong>Non aspetti l'ultima settimana.</strong> Esporti subito il suo codice da Rocket.new, anche se lo sposterà più tardi. Think4Ever non è affiliata a Rocket.new; abbiamo scritto questa guida per aiutare chi ha creato app con Rocket.new a mantenerle attive.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Prima di iniziare: estrarre il codice da Rocket.new</h2>

<p class="mt-4">Think4Ever importa il codice della sua app in due forme:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Un file ZIP</strong> scaricato dal suo progetto Rocket.new.</li>
<li><strong>Un repository GitHub</strong>, se in Rocket.new ha attivato la sincronizzazione con GitHub. Funziona sia un repository pubblico sia uno privato.</li>
</ul>

<p class="mt-4">Usi uno dei due entro il 31 dicembre. Se può, utilizzi la sincronizzazione con GitHub: uno ZIP di Rocket.new può non includere parte della configurazione del database, e il file caricato deve essere un .zip. Se manca qualcosa, Think4Ever le dice cosa e, quando è possibile rimediare, suggerisce come. Su Rocket.new, il download del codice e la sincronizzazione con GitHub sono funzioni dei piani a pagamento. Se utilizzava il piano gratuito di Rocket.new e non può esportare, segua il <strong>Percorso 3</strong> e descriva invece la sua app.</p>

<p class="mt-4">Se la sua app utilizza Supabase, non deve esportare nulla dal database. Il database, i suoi utenti e i suoi file si trovano già nel suo progetto Supabase, e l'app vi si ricollega da Think4Ever.</p>

<p class="mt-4">Poi si registri a Think4Ever su <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Il piano gratuito, Think Free, non ha costi di piattaforma e include 500 crediti. Ogni progetto che mantenga usa 90 crediti al mese. Think Free include un progetto senza costi.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Percorso 1: un'app Rocket.new senza database</h2>

<p class="mt-4">Per un'app che non conserva dati su un server: un sito, un negozio online, una landing page. Questo esempio sposta il sito di una pasticceria. Dall'importazione alla messa online occorrono pochi minuti e non c'è alcun account da collegare.</p>

<p class="mt-4"><strong>Cosa fa Think4Ever da solo:</strong> riconosce l'esportazione da Rocket.new, propone un indirizzo e verifica che sia libero, compila l'app, le assegna un indirizzo con HTTPS e la mette online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 1: importare il codice</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Scelga Analyze existing code.</strong> Prema <strong>Create New Project</strong>. Nella prima schermata scelga <strong>Analyze existing code</strong>.</li>
<li><strong>Scelga da dove proviene il codice:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> oppure <strong>Connect a repository</strong> per un repository privato.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Scelta dell'origine del codice" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Incolli l'indirizzo del repository, oppure scelga lo ZIP, e prema Import.</strong> L'importazione richiede pochi secondi.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Importazione del repository o dello ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 2: pubblicare</h3>

<p class="mt-4">Quando il codice è dentro, la finestra <strong>Publish App</strong> si apre da sola. Sa già cosa ha trovato: un'app Next.js, proveniente da Rocket.new. Un nome per l'indirizzo è già compilato; lo cambi se lo desidera. La riga sotto il campo indica subito se l'indirizzo è libero.</p>

<p class="mt-4"><strong>Other settings</strong> serve per le chiavi dei servizi che la sua app può utilizzare, ad esempio l'analisi dei dati. Lasci vuoto un campo se la sua app non lo utilizza. Prema <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Finestra Publish App con un nome per l'indirizzo" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La finestra mostra ogni passaggio. Richiede da uno a due minuti. Può chiudere la finestra; la pubblicazione prosegue.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Avanzamento della pubblicazione, passo dopo passo" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 3: la sua app è online</h3>

<p class="mt-4">La finestra mostra l'indirizzo. <strong>Open</strong> apre l'app, <strong>Copy</strong> copia l'indirizzo.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="L'app è online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="La pasticceria al suo nuovo indirizzo" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La pasticceria, spostata da Rocket.new, al suo nuovo indirizzo.</figcaption>
</figure>

<p class="mt-4">La sua app è stata spostata. Per modificarla, testarla, oppure fermarla e avviarla, vada a <strong>Dopo lo spostamento</strong> qui sotto. Se in seguito la sua app dovrà salvare dei dati, ad esempio un modulo di contatto, lo chieda al Developer Agent: proporrà Supabase e da quel momento l'app funzionerà come nel Percorso 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Percorso 2: un'app Rocket.new con un database Supabase</h2>

<p class="mt-4">Per un'app creata con Rocket.new che conserva i dati in Supabase. Continua a funzionare con gli stessi dati da un nuovo indirizzo. Questo esempio sposta un gestore di attività.</p>

<p class="mt-4"><strong>I suoi dati non si spostano.</strong> Il suo database, i suoi utenti e i suoi file restano nel suo progetto Supabase. Lo spostamento non modifica nulla al suo interno.</p>

<p class="mt-4"><strong>Cosa fa Think4Ever da solo:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Riconosce l'esportazione da Rocket.new e ciò di cui l'app ha bisogno.</li>
<li>Compila l'indirizzo e la chiave del suo progetto Supabase. Non c'è nulla da copiare né SQL da eseguire.</li>
<li>Lasci com'erano le tabelle e i dati presenti.</li>
<li>Compila l'app, le assegna un indirizzo con HTTPS e la mette online.</li>
<li>In seguito, quando una modifica richiede una nuova tabella o colonna, la aggiunge nel suo progetto Supabase durante l'aggiornamento.</li>
</ul>

<p class="mt-4"><strong>Cosa le serve:</strong> il codice della sua app (lo ZIP di Rocket.new o il suo repository GitHub) e l'account Supabase che la sua app utilizza già. Accede a Supabase una sola volta.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 1: importare il codice</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Prema <strong>Create New Project</strong>. Nella prima schermata scelga <strong>Analyze existing code</strong>.</li>
<li>Scelga da dove proviene il codice: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> oppure <strong>Connect a repository</strong> per un repository privato.</li>
<li>Scelga il file e prema <strong>Import</strong>. L'importazione richiede pochi secondi.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Importazione del codice dell'app" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 2: collegare Supabase e pubblicare</h3>

<p class="mt-4">Quando il codice è dentro, la finestra <strong>Publish App</strong> si apre da sola. La prima riga indica cosa ha trovato: un'app Next.js, proveniente da Rocket.new, con Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Scelga l'indirizzo.</strong> Un nome è già compilato; lo cambi se lo desidera. La riga sotto il campo indica subito se l'indirizzo è libero.</li>
<li><strong>Prema Connect Supabase.</strong> Si apre una finestra di Supabase. Acceda se richiesto, scelga la sua organizzazione e prema <strong>Authorize</strong>. La finestra si chiude da sola.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Collegamento a Supabase dalla finestra Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Scelga l'organizzazione che contiene il progetto della sua app. Supabase concede l'accesso a una sola organizzazione alla volta. Se ne ha scelta un'altra, la finestra lo segnala e propone <strong>Connect again</strong>.</p>

<p class="mt-4">La finestra mostra ora il suo progetto Supabase. L'indirizzo e la chiave sono compilati al suo posto, e le tabelle dell'app vengono trovate al loro posto. Se l'organizzazione ha più progetti Supabase, scelga quello utilizzato da questa app.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Progetto Supabase collegato, tabelle trovate" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> serve per le chiavi di altri servizi che la sua app può utilizzare. Lasci vuoto un campo se la sua app non lo utilizza.</li>
<li><strong>Prema Publish.</strong> La finestra mostra ogni passaggio. Richiede da uno a due minuti. Può chiudere la finestra; la pubblicazione prosegue.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Pubblicazione dell'app con Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 3: la sua app è online</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Il gestore di attività è online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Il gestore di attività al suo nuovo indirizzo" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Il gestore di attività al suo nuovo indirizzo, con i dati che aveva prima.</figcaption>
</figure>

<p class="mt-4">Colleghi Supabase una sola volta. La prossima app che porta le chiederà soltanto quale progetto Supabase utilizza.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Percorso 3: ricominciare da una descrizione</h2>

<p class="mt-4">Per chi ha creato app con Rocket.new e non ha codice da esportare, oppure preferirebbe ricostruire la propria app da zero. Lei descrive l'app; Think4Ever la progetta, la scrive su Next.js e Supabase, ne configura il database e la mette online. Questo esempio è una pagina di iscrizione per una giornata di workshop aziendale.</p>

<p class="mt-4"><strong>Cosa le serve:</strong> un account Supabase con un progetto al suo interno. Ne basta uno gratuito. Accede una sola volta; non c'è nulla da copiare né SQL da eseguire.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 1: descrivere l'app</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Prema <strong>Create New Project</strong>. Nella prima schermata scelga <strong>Design from intent</strong>.</li>
<li>Scriva cosa deve fare l'app, con parole sue. Se sta ricostruendo la sua app Rocket.new, descriva cosa fa: le sue pagine, cosa possono fare i visitatori e cosa viene salvato.</li>
<li>In <strong>Where the app will run</strong> scelga <strong>Next.js + Supabase</strong> e prema <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Descrizione dell'app e scelta di dove verrà eseguita" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La descrizione utilizzata in questo esempio:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Un'app di iscrizione per una giornata di workshop aziendale. Un visitatore apre la pagina, vede l'evento (nome, data e luogo) e si iscrive con un modulo: nome, email, a quale sessione partecipa (mattina, pomeriggio o entrambe) e una breve nota. Sotto il modulo tutti vedono l'elenco delle iscrizioni, dalla più recente. Una seconda pagina, Riepilogo, mostra quante persone partecipano a ciascuna sessione e il numero totale di iscrizioni. Nessuno deve accedere.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 2: rispondere ad alcune domande</h3>

<p class="mt-4">L'assistente legge la descrizione e pone domande su ciò che lascia aperto. Scelga una risposta, ne aggiunga una sua oppure spunti <strong>Let AI decide</strong>. Prema <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Domande dell'assistente" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Poi mostra i requisiti a partire dai quali svilupperà l'app. Tolga la spunta a ciò che non desidera e prema <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 3: il blueprint e i design delle schermate</h3>

<p class="mt-4">Think4Ever costruisce il blueprint dell'app: schermate, flussi di business, dati, ruoli e regole. Può osservarlo mentre viene costruito; in questo esempio ha richiesto meno di tre minuti. Ogni schermata è una scheda con i suoi testi, i suoi campi e i suoi pulsanti.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Il blueprint dell'app" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Apra la scheda <strong>UI Designs</strong> e prema <strong>Build UI screens</strong>.</li>
<li>Scelga un tema e prema <strong>Create Design</strong>. Le schermate compaiono nella scheda man mano che vengono completate.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Design delle schermate nella scheda UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> le apre come un'unica app da esplorare con i clic, su desktop, tablet o smartphone.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 4: sviluppare l'app</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Prema il pulsante <strong>Dev Mode</strong>.</li>
<li>Nella finestra <strong>What's next?</strong> prema <strong>Develop the app</strong> e scelga <strong>Think4Ever Agents</strong>. Può anche consegnare il progetto a Claude Code, Cursor o Codex tramite il Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Scelta di come sviluppare l'app" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Prema <strong>Draft plan</strong>. Esamini il piano e prema <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Gli agenti scrivono l'intera app a partire dal blueprint e dai design, passo dopo passo. In questo esempio ha richiesto otto minuti.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Passaggio 5: pubblicare</h3>

<p class="mt-4">Quando l'app è stata sviluppata, la finestra <strong>Publish App</strong> si apre da sola. Le chiede due cose: l'indirizzo della sua app e il suo progetto Supabase. Prema <strong>Connect Supabase</strong>, acceda, scelga la sua organizzazione e prema <strong>Authorize</strong>, come nel Percorso 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Finestra Publish App con Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Prema <strong>Publish</strong>. Think4Ever crea le tabelle dell'app nel suo progetto Supabase, compila l'app e la mette online. Richiede da uno a due minuti.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="L'app di iscrizione al workshop al suo indirizzo" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">L'app di iscrizione al workshop al suo indirizzo. Ciò che i visitatori inviano con il modulo viene salvato nel suo progetto Supabase.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Dopo lo spostamento: modificare, testare ed eseguire la sua app</h2>

<p class="mt-4">Da qui in poi ogni app funziona allo stesso modo, qualunque sia il percorso che l'ha portata qui.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Modificare l'app</h3>

<p class="mt-4">Prema il pulsante <strong>Dev Mode</strong>. I file della sua app sono a destra, la chat con il Developer Agent è a sinistra e la parte alta della pagina indica dove l'app è online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode con la chat del Developer Agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Chieda una modifica con parole sue. Indichi la modifica e che la desidera online, in un solo messaggio:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Aggiungi alle attività una scadenza facoltativa: un campo data con l'etichetta «Scadenza» nel modulo per una nuova attività, salvato insieme all'attività e mostrato accanto all'attività nell'elenco. Poi aggiorna l'app online.</p>
</blockquote>

<p class="mt-4">L'agente mostra prima ciò che sta per fare. <strong>Nulla cambia finché non preme Confirm &amp; Apply.</strong> Poi modifica il codice e aggiorna l'app online. Una piccola modifica è di solito online in circa due minuti.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Il Developer Agent mostra la modifica prima di applicarla" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Quando una modifica richiede una nuova colonna nel database, Think4Ever la aggiunge nel suo progetto Supabase durante l'aggiornamento. Non deve eseguire nulla a mano. Le tabelle e i dati che la sua app aveva già non vengono mai toccati da un aggiornamento, e una modifica che eliminerebbe dei dati le viene mostrata prima e viene eseguita solo dopo il suo consenso.</p>

<p class="mt-4">Se chiede una modifica senza chiedere di metterla online, l'agente modifica solo il codice. La metta online più tardi con <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Testare l'app</h3>

<p class="mt-4">Chieda nella stessa chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testi l'app online: aggiunga un'attività con una scadenza, verifica che compaia nell'elenco con la sua scadenza e controlla nel database che sia stata salvata.</p>
</blockquote>

<p class="mt-4">Il tester agent apre la sua app pubblicata in un browser proprio, la utilizza come farebbe una persona, esamina il database e riferisce cosa funziona e cosa no. Un problema che individua viene salvato come segnalazione, che può passare al Developer Agent.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Report del tester agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Il tester lavora sull'app che è online, quindi pubblichi una modifica prima di chiederne il test. Apre solo la sua app e può leggere il database ma non modificarlo.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Avviare, fermare e aggiornare</h3>

<p class="mt-4">Tutto si trova in un'unica finestra, <strong>Publish App</strong>. In Dev Mode è nel menu <strong>Run</strong>; in Design Mode è sotto <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App nel menu Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Prema <strong>Publish</strong>. L'indirizzo è lo stesso e Supabase è ancora collegato; non c'è nulla da inserire di nuovo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Interrompere una pubblicazione in corso</td>
<td class="py-3 px-4 text-gray-800">Prema <strong>Stop</strong> nella vista di avanzamento</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Verificare se l'app è online</td>
<td class="py-3 px-4 text-gray-800">Guardi la parte alta di Dev Mode, oppure chieda all'agente: «la mia app è online?»</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cambiare la chiave di un altro servizio</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, poi <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> chiede prima una conferma. L'indirizzo smette di rispondere entro circa mezzo minuto. Il suo progetto, il suo codice e i suoi dati in Supabase non vengono toccati. Per riavviare l'app prema <strong>Publish</strong>; l'indirizzo e il progetto Supabase vengono ricordati.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Conferma di Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Comprendere la sua app</h3>

<p class="mt-4">Think4Ever può leggere il codice che ha portato e costruirne il <strong>blueprint vivo</strong>: le schermate, i flussi di business, i dati, i ruoli e le regole. Apra il progetto e prema <strong>Analyze my codebase</strong>. Dal blueprint può anche ottenere il design di ogni schermata: apra <strong>UI Designs</strong> e prema <strong>Build UI screens</strong>. Consulti <a href="/it/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Come: trasformare il codice esistente in un blueprint vivo</a> per una guida completa.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Suggerimenti e domande frequenti</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Esporti subito.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new ha chiesto ai suoi utenti di scaricare codice e dati entro il 31 dicembre. Estragga subito il suo codice, anche se lo sposterà più tardi.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Dica «aggiorna l'app online».</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Metta la modifica e la richiesta di pubblicarla in un solo messaggio, e l'agente fa entrambe le cose.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Pubblichi prima di testare.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Il tester agent lavora sempre sull'app che è online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever è affiliata a Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Rocket.new ha annunciato che chiuderà il 31 dicembre 2026, e abbiamo scritto questa guida per aiutare chi la utilizza a spostare le proprie app.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>I miei dati si spostano?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Se la sua app utilizza Supabase, il suo database, i suoi utenti e i suoi file restano nel suo progetto Supabase. Think4Ever vi collega l'app e lascia com'erano le tabelle e i dati esistenti.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Posso importare un repository privato?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sì. Scelga <strong>Connect a repository</strong>, oppure carichi lo ZIP scaricato da Rocket.new.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quale indirizzo ottiene la mia app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Un nome a sua scelta su thinkapp.ai con HTTPS, ad esempio <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Può anche collegare un dominio proprio in <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>E se la mia app Rocket.new non aveva un database e voglio aggiungerne uno in seguito?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Chieda al Developer Agent ciò di cui ha bisogno, ad esempio un modulo di contatto che salvi i messaggi. Proporrà Supabase e da quel momento l'app funzionerà come nel Percorso 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Utilizzavo il piano gratuito di Rocket.new e non posso esportare il codice. Posso comunque spostarmi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sì. Segua il Percorso 3: descriva cosa fa la sua app e Think4Ever la progetta e la sviluppa di nuovo su Next.js e Supabase.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quanto costa?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non ci sono costi di piattaforma. Think Free costa $0 e include 500 crediti, un progetto, e utilizza una chiave IA propria. Se sposta più di un'app, i pacchetti di crediti Think New partono da $25 per 500 crediti, con fino a 10 progetti, e paga solo ciò che utilizza. Ogni progetto che mantenga usa 90 crediti al mese.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Posso continuare a sviluppare con Claude Code o Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sì. Li colleghi al suo progetto tramite il Think MCP Server. Gli strumenti esterni funzionano con il suo abbonamento e non utilizzano crediti Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Pronto a spostare la sua app?</strong> Inizi gratuitamente su <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, scelga <strong>Analyze existing code</strong> e porti qui la sua app Rocket.new entro il 31 dicembre.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Domande frequenti</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quando chiude Rocket.new e cosa posso ancora fare?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new chiude il 31 dicembre 2026. Ha chiesto ai suoi utenti di scaricare codice e dati entro quella data e non vende più nuovi piani. Fino al 31 dicembre può ancora esportare il suo codice, ma non dia per scontato che la sua app resti online su Rocket.new dopo quella data.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Come porto via il mio codice da Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Scarichi uno ZIP dal suo progetto Rocket oppure usi la sincronizzazione GitHub e importi il repository, pubblico o privato. La sincronizzazione GitHub è la scelta più sicura, perché uno ZIP di Rocket può omettere parte della configurazione del database. Su Rocket, il download del codice e la sincronizzazione GitHub sono funzioni dei piani a pagamento; con il piano gratuito descriva invece la sua app (Percorso 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Perdo i miei dati Supabase con il trasloco?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Il database, i suoi utenti e i suoi file sono già nel suo progetto Supabase. L'app si ricollega da Think4Ever, quindi i dati non si spostano e continuano a funzionare come prima.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quanto dura il trasferimento e la mia app viene ricostruita?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Di solito da uno a due minuti. Nulla viene rigenerato da zero: porta il suo codice, preme Pubblica e la sua app gira al nuovo indirizzo con HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Confrontare Think4Ever con altri builder di app IA</a></p>
</section>
