---
unlisted: true
title: "Come: spostare la propria app Lovable su Think4Ever e generare un report di Production Hardening"
seoTitle: "Come spostare la sua app Lovable su Think4Ever e generare un report di Production Hardening"
date: '2026-12-04'
description: "Porti la sua app Lovable su Think4Ever. La pubblichi con HTTPS, con o senza database, funzioni server e AI, poi continui a modificarla qui."
author: 'Sunil'
category: "Migrazione"
readTime: "13 min di lettura"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Panoramica</h2>

<p class="mt-4">Ora può portare su Think4Ever un progetto creato con Lovable, e Think4Ever lo ospita. <strong>Lei porta il codice e preme Publish. Think4Ever configura tutto e fa girare la sua app dalla nostra parte</strong>, a un indirizzo proprio con HTTPS. Da quel momento continua a lavorarci all'interno di Think4Ever: chiede le modifiche con parole sue, come faceva in Lovable, e gli agenti modificano il codice e aggiornano l'app online.</p>

<p class="mt-4">Ci sono due modi per spostare un'app Lovable. Quale sia il suo dipende da ciò che fa l'app:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Percorso A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Un'app senza database</p>
<p class="mt-2 text-sm text-gray-600">Non conserva dati su un server: una calcolatrice, uno strumento, un sito, una landing page.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Le serve:</strong> solo il codice. Nessun account da collegare e nulla da inserire.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online in:</strong> circa un minuto.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Percorso B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Un'app con database, funzioni server o AI</p>
<p class="mt-2 text-sm text-gray-600">Conserva dati, gestisce l'accesso degli utenti, esegue funzioni server o usa l'AI di Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Le serve:</strong> il codice e un proprio progetto Supabase, collegato con un clic.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online in:</strong> circa un minuto. Tabelle e funzioni vengono configurate per lei.</p>
</div>
</div>

<p class="mt-6">Entrambi i percorsi iniziano allo stesso modo: estrae il codice da Lovable e lo porta in Think4Ever. Questa parte è descritta una sola volta. Poi segua il percorso adatto alla sua app. Entrambi arrivano allo stesso punto: un'app online che può modificare, testare, fermare e riavviare da un'unica finestra.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Che cosa fa Think4Ever in autonomia</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Riconosce che l'app è stata creata con Lovable, che tipo di progetto Lovable è e di che cosa ha bisogno.</li>
<li>La installa e la compila come faceva Lovable.</li>
<li>Propone un indirizzo e verifica che sia libero.</li>
<li><strong>Solo percorso B:</strong> inserisce l'indirizzo e la chiave del suo progetto Supabase, vi crea le tabelle dell'app e predispone le sue funzioni server. Individua quali chiavi leggono le funzioni e chiede soltanto quelle.</li>
<li><strong>Solo percorso B:</strong> fa in modo che le richieste inviate dalle sue funzioni all'AI di Lovable ricevano risposta da Claude.</li>
<li>Compila l'app, le assegna un indirizzo con HTTPS e la mette online.</li>
</ul>

<p class="mt-4">Prima di iniziare si registri a Think4Ever su <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Il piano gratuito, Think Free, non ha costi di piattaforma e include 500 crediti.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 1: estrarre il codice da Lovable</h2>

<p class="mt-4">Lovable consegna l'intero progetto tramite Git. Lo fa una sola volta, per entrambi i percorsi.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>In Lovable apra il suo progetto. Apra il menu con il nome del progetto e scelga <strong>Settings</strong>.</li>
<li>Apra <strong>Developer</strong>, poi <strong>Git</strong>, e scelga <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Impostazioni di Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Prema <strong>Add connection</strong> e consenta a Lovable di usare il suo account GitHub. Lovable crea un repository con il codice del suo progetto.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Aggiunta della connessione a GitHub in Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Il repository è ora nel suo account GitHub. Le serve il suo indirizzo nel passaggio successivo. Se preferisce un file, apra il repository su GitHub e scelga <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 2: portare il codice in Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>In Think4Ever prema <strong>Create New Project</strong>. Nella prima schermata scelga <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Scelta di Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Scelga da dove proviene il codice: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> per uno privato oppure <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Scelta della provenienza del codice" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Incolli l'indirizzo del repository, oppure scelga lo ZIP, e prema <strong>Import</strong>. L'importazione richiede pochi secondi.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Caricamento del progetto come ZIP e importazione" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Quando il codice è dentro, la finestra <strong>Publish App</strong> si apre da sola. Ciò che chiede in seguito dipende dalla sua app: prosegua con il <strong>percorso A</strong> se l'app non conserva dati, oppure con il <strong>percorso B</strong> se ha un database, funzioni server o AI.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Percorso A: un'app Lovable senza database</h2>

<p class="mt-4">Questo esempio sposta una calcolatrice nutrizionale.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pubblicazione</h3>

<p class="mt-4">La prima riga della finestra <strong>Publish App</strong> indica ciò che ha trovato: un'app React, creata con Lovable. Un nome per l'indirizzo è già inserito; lo modifichi se preferisce. La riga sotto il campo dice subito se l'indirizzo è libero. Prema <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Finestra Publish App con un nome per l'indirizzo" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La finestra mostra ogni passaggio. Ci vuole circa un minuto. Può chiudere la finestra: la pubblicazione continua.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Avanzamento della pubblicazione, passo dopo passo" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">La sua app è online</h3>

<p class="mt-4">La finestra mostra l'indirizzo. <strong>Open</strong> apre l'app, <strong>Copy</strong> copia l'indirizzo.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="L'app è online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="La calcolatrice nutrizionale al suo nuovo indirizzo" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La calcolatrice nutrizionale, spostata da Lovable, al suo nuovo indirizzo.</figcaption>
</figure>

<p class="mt-4">La sua app è stata spostata. Per modificarla, testarla, fermarla o riavviarla, vada a <strong>Dopo lo spostamento</strong> più sotto.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Percorso B: un'app Lovable con database, funzioni server e AI</h2>

<p class="mt-4">Questo esempio sposta un sito che elenca eventi per sviluppatori. Ha quattro tabelle, quattro funzioni server, l'accesso con login e tre delle sue funzioni usano l'AI di Lovable.</p>

<p class="mt-4"><strong>Che cosa le serve:</strong> un account Supabase con un progetto nuovo e vuoto al suo interno. Ne basta uno gratuito. Vi accede una sola volta. Non c'è nulla da copiare e nessun SQL da eseguire.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Che cosa si sposta e che cosa resta</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Il codice dell'app</td>
<td class="py-3 px-4 text-gray-800">Nel suo progetto Think4Ever. Da ora in poi lo modifica qui.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tabelle, regole e accesso</td>
<td class="py-3 px-4 text-gray-800">Create nel suo progetto Supabase, identiche a prima.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Funzioni server</td>
<td class="py-3 px-4 text-gray-800">Eseguite nel suo progetto Supabase.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">L'AI di Lovable</td>
<td class="py-3 px-4 text-gray-800">Risponde solo all'interno di Lovable. Le stesse richieste ricevono risposta da Claude, con la sua chiave Anthropic.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Righe e account utente nel database di Lovable</td>
<td class="py-3 px-4 text-gray-800">Restano lì; il nuovo database parte vuoto. Le persone si registrano di nuovo nell'app spostata.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Collegare il suo progetto Supabase</h3>

<p class="mt-4">La prima riga della finestra <strong>Publish App</strong> indica ciò che ha trovato: un'app React, creata con Lovable, con Supabase. La finestra elenca anche le funzioni server dell'app e le chiavi che leggono.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Scelga l'indirizzo.</strong> Un nome è già inserito; lo modifichi se preferisce. La riga sotto il campo dice subito se l'indirizzo è libero.</li>
<li><strong>Prema Connect Supabase.</strong> Si apre una finestra di Supabase. Acceda se richiesto, scelga la sua organizzazione e prema <strong>Authorize</strong>. La finestra si chiude da sola.</li>
<li><strong>Scelga il progetto Supabase per questa app:</strong> quello nuovo e vuoto. La finestra elenca i progetti di quell'organizzazione.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Scelta del progetto Supabase dell'app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Scelga l'organizzazione che contiene il suo progetto. Supabase concede l'accesso a una sola organizzazione per volta. Se ne ha scelta un'altra, prema <strong>Connect again</strong> e scelga lì quell'organizzazione. Collega Supabase una sola volta: la sua prossima app chiederà soltanto quale progetto Supabase utilizzare.</p>

<p class="mt-4">La finestra mostra ora il suo progetto Supabase. L'indirizzo e la chiave sono già inseriti per lei. Le tabelle e le funzioni server vengono configurate al momento della pubblicazione.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Progetto Supabase collegato, funzioni server elencate" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Inserire le chiavi delle sue funzioni</h3>

<p class="mt-4">Le funzioni server leggono spesso chiavi di altri servizi. Think4Ever individua i nomi delle chiavi lette dalle sue funzioni, quindi le vengono chieste solo quelle. Prema <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Chiavi delle sue funzioni" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Una chiave che inserisce va direttamente al suo progetto Supabase.</strong> Think4Ever non la conserva.</li>
<li><strong>La sua chiave Anthropic</strong> viene richiesta quando una funzione usa l'AI di Lovable. L'AI di Lovable risponde solo all'interno di Lovable; con la sua chiave, le stesse richieste ricevono risposta da Claude. Le sue funzioni non vengono riscritte.</li>
<li><strong>Le altre chiavi</strong> sono quelle che la sua app aveva già in Lovable. In questo esempio è la chiave di un servizio che legge pagine web. Inserisca quelle usate dalla sua app; una funzione a cui manca la chiave non funziona finché non la inserisce.</li>
</ul>

<p class="mt-4">Può pubblicare prima e inserire le chiavi più tardi: la finestra conserva l'elenco e indica quali chiavi non sono ancora state inserite.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pubblicazione</h3>

<p class="mt-4">Prema <strong>Publish</strong>. Think4Ever crea le tabelle nel suo progetto Supabase, predispone le funzioni, compila l'app e la mette online. In questo esempio ci è voluto meno di un minuto. Può chiudere la finestra: la pubblicazione continua.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Pubblicazione: tabelle e funzioni nel suo progetto Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">La sua app è online</h3>

<p class="mt-4">La finestra mostra l'indirizzo, il progetto Supabase e conferma che tutte le funzioni sono al loro posto.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="L'app è online con il suo progetto Supabase e le sue funzioni" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Le persone accedono alla sua app? Comunichi a Supabase il nuovo indirizzo.</strong> La finestra mostra che cosa inserire sotto <strong>Left for you to do</strong>: in Supabase apra <strong>Authentication → URL Configuration</strong> e imposti lì i due indirizzi. Senza questo passaggio, l'accesso indirizza le persone al vecchio indirizzo.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Il sito di eventi al suo nuovo indirizzo" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Il sito di eventi, spostato da Lovable, al suo nuovo indirizzo.</figcaption>
</figure>

<p class="mt-4">Nel suo progetto Supabase può vedere che cosa è stato configurato. Le tabelle dell'app:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Le tabelle dell'app in Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">E le sue funzioni server:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Le funzioni server dell'app in Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Dopo lo spostamento: modificare, testare ed eseguire la propria app</h2>

<p class="mt-4">Da qui in avanti ogni app funziona allo stesso modo, a prescindere dal percorso con cui è stata portata.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Modificare l'app</h3>

<p class="mt-4">Prema il pulsante <strong>Dev Mode</strong>. I file della sua app sono a destra, la chat con l'agente sviluppatore è a sinistra e in alto nella pagina compare dove l'app è online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode con la chat dell'agente sviluppatore" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Chieda una modifica con parole sue, come faceva in Lovable. Indichi la modifica e che la vuole online, in un unico messaggio. Per la calcolatrice nutrizionale del percorso A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Aggiungi una breve riga sotto il titolo nell'intestazione: «Gratis per tutti. Nessuna registrazione necessaria.» Poi aggiorna l'app online.</p>
</blockquote>

<p class="mt-4">L'agente mostra prima che cosa intende fare. <strong>Nulla cambia finché non preme Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="L'agente sviluppatore mostra la modifica prima di applicarla" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Poi modifica il codice e aggiorna l'app online. In questo esempio ci sono voluti circa due minuti.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="L'agente segnala che la modifica è online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="La calcolatrice con la nuova riga sotto il titolo" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">L'app al suo indirizzo, con la modifica.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Quando una modifica richiede il database</h3>

<p class="mt-4">Per un'app del percorso B funziona allo stesso modo. Per il sito di eventi:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Aggiungi agli eventi un testo facoltativo «Organizer»: salvalo con l'evento e mostralo sulla scheda dell'evento quando è impostato. Poi aggiorna l'app online.</p>
</blockquote>

<p class="mt-4">Questa modifica richiede una nuova colonna nel database, quindi il piano include un file apposito. Nulla cambia finché non preme <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Il piano include una modifica al database" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Poi modifica il codice e aggiorna l'app online. In questo esempio ci è voluto poco più di un minuto.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="La modifica è completata e pubblicata" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever ha aggiunto la colonna nel suo progetto Supabase durante l'aggiornamento: la tabella degli eventi ha una colonna in più. <strong>Non esegue nulla a mano.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="La tabella degli eventi ha una colonna in più" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Quando una modifica riguarda una funzione server, quella funzione viene predisposta di nuovo durante l'aggiornamento. Le altre restano così come sono. Una modifica che comporterebbe la rimozione di dati le viene mostrata prima e viene eseguita solo dopo il suo consenso.</p>

<p class="mt-4">Se chiede una modifica senza chiedere di metterla online, l'agente modifica solo il codice. La metta online più tardi con <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Testare l'app</h3>

<p class="mt-4">Lo chieda nella stessa chat e indichi che cosa controllare:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testa l'app online: verifica che la riga «Gratis per tutti. Nessuna registrazione necessaria.» sia mostrata sotto il titolo, poi inserisci età 35, altezza 70 e peso 180 e verifica che i risultati vengano calcolati.</p>
</blockquote>

<p class="mt-4">L'agente tester apre la sua app pubblicata in un browser proprio, la esplora come farebbe una persona e riferisce che cosa funziona e che cosa no. Un problema che trova viene salvato come issue, che può affidare all'agente sviluppatore.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Report dell'agente tester" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Il tester lavora sull'app online, quindi pubblichi una modifica prima di chiederne il test. Per un'app con database, può leggere il suo database ma non modificarlo.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Avviare, fermare e aggiornare</h3>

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
<td class="py-3 px-4 text-gray-800">Prema <strong>Publish</strong>. L'indirizzo è lo stesso e, per il percorso B, Supabase è ancora collegato; non c'è nulla da inserire di nuovo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tornare a uno stato precedente dei file</td>
<td class="py-3 px-4 text-gray-800">Prema <strong>Versions</strong> e scelga quella desiderata</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vedere perché un aggiornamento non è terminato</td>
<td class="py-3 px-4 text-gray-800">La finestra mostra il motivo. <strong>Show the build log</strong> apre il log completo</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Usare il proprio dominio</td>
<td class="py-3 px-4 text-gray-800">Lo digiti sotto <strong>Your own domain</strong> e prema <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cambiare la chiave di un altro servizio</td>
<td class="py-3 px-4 text-gray-800">Chiavi delle sue funzioni server: <strong>Enter the keys</strong>. Altre chiavi: <strong>Settings</strong>, poi <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> chiede prima conferma. L'indirizzo smette di rispondere entro circa mezzo minuto. Il suo progetto e il suo codice non vengono toccati e, per il percorso B, nemmeno le tabelle, le funzioni e i dati in Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Conferma di Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Per riavviare l'app prema <strong>Publish</strong>. L'indirizzo viene ricordato, così come il progetto Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Nuova pubblicazione allo stesso indirizzo" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Comprendere la propria app</h3>

<p class="mt-4">Think4Ever può leggere il codice che ha portato e costruirne il <strong>Living Blueprint</strong>: schermate, flussi di business, dati, ruoli e regole. Apra il progetto e prema <strong>Analyze my codebase</strong>. Per una guida completa veda <a href="/it/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Come: trasformare il codice esistente in un living blueprint</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Generare un report di Production Hardening</h2>

<p class="mt-4">La sua app Lovable è ora online su Think4Ever e può modificarla e testarla da un'unica finestra. L'ultimo passaggio prima di invitare utenti reali è scoprire se il codice è pronto per la produzione. A questo serve il report di Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Che cosa fa Production Hardening</h3>

<p class="mt-4">Esamina il suo codice rispetto a una checklist di production readiness articolata in nove pilastri: sicurezza; configurazione e ambiente; affidabilità e gestione degli errori; dati e database; osservabilità; prestazioni e scalabilità; build, deploy e operations; test e qualità; privacy e conformità. Funziona con codice di qualsiasi origine: piattaforme di vibe coding come Lovable, agenti di coding o team tradizionali. Ottiene tre cose:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>un punteggio e un voto di Production Readiness,</li>
<li>un verdetto per ogni controllo, con le evidenze trovate nel suo codice,</li>
<li>richieste di correzione che può affidare all'agente sviluppatore di Think4Ever o al suo agente di coding.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="The Production Hardening report: readiness score, detected technology and the first checks of the Security pillar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Per saperne di più sul report, sui suoi pilastri e sui suoi controlli, consulti la <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentazione di Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Avviare una revisione</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Nella schermata di onboarding di Think4Ever scelga <strong>Production Hardening</strong>.</li>
<li>Importi lo stesso codice che ha portato in precedenza: incolli l'URL GitHub pubblico (può scegliere un branch) oppure carichi uno ZIP. Usi il repository creato da Lovable nel passaggio 1. Se è privato, lo scarichi da GitHub come ZIP (<strong>Code → Download ZIP</strong>) e carichi quello. I repository privati vanno importati come ZIP.</li>
<li>Think4Ever rileva lo stack tecnologico (ad esempio un'app React, più Supabase per un'app del percorso B) e analizza il codice per mappare flussi di business, ruoli e permessi e oggetti dati. La revisione parte quando questa mappa è pronta.</li>
<li>Un agente revisore per ogni pilastro esegue i propri controlli e può seguire l'avanzamento pilastro per pilastro. Può chiudere la finestra: la revisione continua.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Che cosa esaminano i revisori</h3>

<p class="mt-4">Ogni revisore riceve il riepilogo del concept, il profilo tecnologico, l'albero dei file del workspace e file chiave come i manifest delle dipendenze, il Dockerfile, la configurazione CI, il README e i punti di ingresso. Può richiedere altri file, fino a tre round da otto. I valori nei file <code>.env</code> vengono sostituiti con i soli nomi delle variabili, i file superiori a 400 KB non vengono mai letti e l'intero repository non viene mai inviato al modello.</p>

<p class="mt-4">La revisione lavora solo sulla copia del codice presente nel suo workspace Think4Ever. Non si collega mai al suo computer né al repository originale. Il riepilogo dell'esecuzione e ogni verdetto, con le relative evidenze e raccomandazioni, vengono salvati insieme al suo progetto.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Le sue chiavi restano fuori dalla revisione.</strong> Le chiavi inserite per le sue funzioni server sono andate direttamente al suo progetto Supabase e non vengono conservate da Think4Ever, e gli eventuali valori nei file <code>.env</code> vengono ridotti ai soli nomi prima che qualsiasi cosa venga inviata al modello.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Leggere il report</h3>

<p class="mt-4">Ogni controllo termina con uno di quattro stati:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Stato</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Che cosa significa</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Il revisore ha trovato evidenze che il controllo è soddisfatto.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Soddisfatto in parte. Riporta una gravità che indica con quanta urgenza affrontarlo.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Non soddisfatto. Riporta una gravità (un valore predefinito per il controllo, che il revisore può adeguare al singolo risultato).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Il controllo non può applicarsi allo stack rilevato, quindi viene saltato prima che qualsiasi revisore parta. Un controllo che termina senza verdetto viene registrato come errore ed elencato anch'esso qui.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Ogni risultato spiega il ragionamento e cita i file e gli intervalli di righe esatti su cui si basa, così può aprire il codice e vedere il problema di persona. Usi i filtri sopra la checklist per mostrare solo i controlli falliti, in avviso, superati o non applicabili. Parta da <strong>Failed</strong>.</p>

<p class="mt-4">L'intestazione del report riassume l'esecuzione: punteggio e voto, conteggi per stato, un riepilogo in linguaggio semplice dei problemi più urgenti, quando è iniziata l'esecuzione e quanto è durata, lo stack rilevato, il numero di file analizzati, il modello e il numero di chiamate al modello utilizzate.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Come viene calcolato il punteggio</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Punteggio = 100 × (Passed + 0,5 × Warning) ÷ (Passed + Warning + Failed)</p>
</blockquote>

<p class="mt-4">Il risultato viene arrotondato a un numero intero. I controlli non applicabili e quelli senza verdetto vengono esclusi, quindi un'app piccola non è penalizzata per funzionalità che non ha. La gravità non modifica il punteggio; decide solo l'ordine in cui correggere. Ad esempio, 25 superati, 6 avvisi e 4 falliti danno 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Correggere i risultati</h3>

<p class="mt-4">Può correggere tutto in una volta o un risultato alla volta:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> affida tutti i controlli falliti più gli avvisi di gravità critica e alta, fino a 12 per volta.</li>
<li><strong>Fix this check</strong>, accanto a qualsiasi risultato, affida soltanto quel singolo risultato.</li>
</ul>

<p class="mt-4">In ogni caso, sceglie poi chi esegue la correzione.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opzione 1: l'agente sviluppatore di Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>L'agente legge i file citati come evidenza.</li>
<li>Prima di modificare qualsiasi cosa, mostra un piano: ogni file che creerà, aggiornerà o eliminerà, che cosa fa ciascuna modifica e quali controlli affronta.</li>
<li>Prema <strong>Confirm &amp; Apply</strong> per procedere, oppure <strong>Reject</strong> per scartare il piano. Nulla cambia finché non conferma.</li>
</ol>

<p class="mt-4">Questa opzione usa crediti della piattaforma. L'agente scrive direttamente nei file del suo workspace Think4Ever ed esegue poi i test o il lint già presenti nel progetto, se ce ne sono. Non apre una pull request né esegue commit al suo posto; faccia commit e push dalla finestra Version Control (GitHub, GitLab o Bitbucket). Poi prema <strong>Update the app</strong> (o chieda all'agente di mettere online la modifica) affinché le correzioni raggiungano il suo indirizzo online. Per un'app del percorso B, ogni modifica al database prevista dal piano viene applicata durante l'aggiornamento e qualsiasi operazione che eliminerebbe dati le viene mostrata prima.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opzione 2: il suo agente di coding (MCP)</h3>

<p class="mt-4">Copi la richiesta di correzione in Claude Code, Cursor o Codex. Contiene i risultati, le evidenze, le correzioni consigliate e le chiamate thinkMCP che il suo strumento può usare per recuperare i risultati completi e le regole di valutazione. Il suo strumento modifica la sua copia locale del codice con il proprio abbonamento, quindi non vengono utilizzati crediti Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Importante:</strong> la revisione esamina sempre la copia del codice presente nel suo workspace Think4Ever. Se corregge in locale, reimporti il codice o lo riscriva tramite l'API dei file prima di rieseguire la revisione. Altrimenti la prossima esecuzione valuterà il vecchio codice.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Verificare e mantenere il livello di hardening</h3>

<p class="mt-4">Non esiste un passaggio di verifica separato: la revisione successiva è la verifica. Prema <strong>Run again</strong> dopo ogni ciclo di correzioni e prima di ogni rilascio. Così individua regressioni, come un segreto rientrato nel codice o un controllo di autorizzazione rimosso. Le esecuzioni precedenti restano nella cronologia delle revisioni, così può confrontare i punteggi nel tempo, e <strong>PDF</strong> esporta qualsiasi report da condividere con il suo team o con un cliente.</p>

<p class="mt-4">Production Hardening legge il codice ma non compila, non esegue né testa l'app. Due elementi lo completano:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>L'agente tester (vedere Testare l'app) mette alla prova l'app online dopo la pubblicazione delle correzioni.</li>
<li>Un penetration test prima di un rilascio importante, perché un pen test attacca l'applicazione in esecuzione, cosa che una revisione statica non può fare.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Che cosa aspettarsi per ciascun percorso</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Percorso</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Su che cosa si concentra di solito il report</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Percorso A</strong>: senza database</td>
<td class="py-3 px-4 text-gray-800">I controlli che richiedono un database o un server, come Row Level Security, sono contrassegnati come Not applicable ed esclusi dal punteggio. Si aspetti un'attenzione su configurazione, build e deploy, prestazioni e sicurezza del front-end.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Percorso B</strong>: Supabase, funzioni, AI</td>
<td class="py-3 px-4 text-gray-800">Entra in gioco l'intera checklist. La sua app comunica con Supabase dal browser, quindi si applicano i controlli sul database esposto al client, come Row Level Security. Legga per primi i risultati di sicurezza e di dati e database e guardi con attenzione come l'accesso protegge ogni tabella e ogni funzione server.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Suggerimento:</strong> dopo aver corretto i risultati relativi all'accesso, verifichi di aver eseguito anche il passaggio manuale sotto <strong>Left for you to do</strong>: impostare i due indirizzi in Supabase <strong>Authentication → URL Configuration</strong>. La revisione legge il suo codice, non le sue impostazioni Supabase.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Da sapere</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Non sostituisce la scansione di sicurezza della sua piattaforma. Continui a usarla; Production Hardening aggiunge gli altri otto pilastri e funziona con codice di qualsiasi origine.</li>
<li>Il report non è una certificazione SOC 2. È una prova di ciò che è stato controllato e di ciò che è stato trovato. SOC 2 è un'attestazione rilasciata da un revisore indipendente. I controlli SEC-03, SEC-09, PRIV-01 e PRIV-02 coprono controlli che le verifiche SOC 2 e GDPR esaminano.</li>
<li>Lo automatizzi. Avvii un'esecuzione con <code>POST /v1/projects/{id}/hardening/run</code> usando un token di accesso con lo scope <code>agents:submit</code> (per leggere una revisione serve <code>projects:read</code>). I token possono essere limitati a progetti specifici. <code>get_hardening_checklist</code> con <code>include_instructions</code> restituisce la checklist e le regole di valutazione tramite API o MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Suggerimenti e FAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quale percorso è il mio?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non deve decidere in anticipo. Dopo l'importazione, la finestra Publish App indica ciò che ha trovato. Se cita Supabase o elenca funzioni server, segua il percorso B; altrimenti il percorso A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Si spostano anche i dati della mia app Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Le tabelle, le regole e l'accesso vengono ricreati nel suo progetto Supabase, ma le righe e gli account utente nel database di Lovable restano lì. Il nuovo database parte vuoto e le persone si registrano di nuovo nell'app spostata.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Perché mi serve una chiave Anthropic?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Solo se le funzioni della sua app usano l'AI di Lovable. Quell'AI risponde solo all'interno di Lovable. Con la sua chiave Anthropic le stesse richieste ricevono risposta da Claude e le sue funzioni non vengono riscritte.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever conserva le mie chiavi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Una chiave che inserisce per le sue funzioni va direttamente al suo progetto Supabase. Think4Ever non la conserva.</p>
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
<p>Metta la modifica e la richiesta di pubblicarla in un unico messaggio e l'agente fa entrambe le cose. Pubblichi prima di chiedere un test: l'agente tester lavora sempre sull'app online.</p>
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
<p>Sì. Scelga <strong>Connect a repository</strong>, oppure scarichi il repository come ZIP e scelga <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Che indirizzo ottiene la mia app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Un nome a sua scelta su thinkapp.ai con HTTPS, ad esempio <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Può anche collegare il suo dominio sotto <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever è affiliata a Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Abbiamo scritto questa guida per aiutare chi crea con Lovable a portare le proprie app su Think4Ever e a continuare a lavorarci qui.</p>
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
<p>Non ci sono costi di piattaforma. Think Free costa $0 e include 500 crediti e un progetto, e porta la sua chiave AI. Se sposta più di un'app, i pacchetti di crediti Think New partono da $25 per 500 crediti, con progetti illimitati, e paga solo ciò che usa.</p>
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
<p>Sì. Li colleghi al suo progetto tramite il Think MCP Server. Gli strumenti esterni funzionano con il suo abbonamento e non usano crediti Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Pronto a spostare la sua app?</strong> Inizi gratis su <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, scelga <strong>Analyze existing code</strong> e porti qui il suo progetto Lovable.</p>
</section>
