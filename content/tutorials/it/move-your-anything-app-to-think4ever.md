---
title: 'Come: spostare la propria app Anything su Think4Ever'
seoTitle: "Anything chiude: sposti la sua app su Think4Ever"
date: '2026-12-10'
description: 'Anything (ex Create) chiude. Porti su Think4Ever la sua app Anything: la esporti, colleghi il suo database Neon Postgres, la pubblichi con HTTPS e continui a modificarla.'
seoDescription: "Anything (ex Create) chiude. Esporti la sua app, colleghi il suo database Neon Postgres, la pubblichi con HTTPS e continui su Think4Ever."
author: 'Sunil'
category: 'Migrazione'
readTime: '10 min di lettura'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Panoramica</h2>

<p class="mt-4">Ora può portare su Think4Ever un'app creata con Anything (anything.com). Si tratta di un'app web con pagine, funzioni proprie e un database Postgres. <strong>Lei porta l'esportazione della sua app, indica l'indirizzo di un database proprio e preme Publish.</strong> Circa un minuto dopo l'app è online al suo indirizzo, con le sue pagine, le sue funzioni e i suoi record, e da quel momento la modifica qui.</p>
<p class="mt-4">Questa guida segue un esempio: il sito di un fondo comunitario con progetti, donazioni e volontari.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Cosa le serve:</strong> l'esportazione della sua app da Anything (un unico file ZIP) e un database Postgres proprio su Neon. Ne basta uno gratuito. Anything disattiva l'hosting il 4 gennaio 2027 e rimuove ciò che non è stato esportato il 4 marzo 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Cosa fa Think4Ever da solo</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Riconosce che l'app è stata creata con Anything, ovunque l'esportazione abbia collocato i suoi file.</li>
<li>Compila le pagine e le funzioni dell'app e le esegue insieme a un unico indirizzo, come avveniva in Anything.</li>
<li>Controlla l'indirizzo del suo database prima di creare qualsiasi cosa.</li>
<li>Inserisce i record della sua app nel suo database, a partire dall'esportazione del database di Anything.</li>
<li>Crea le tabelle dell'accesso quando l'app ha degli account, e il segreto con cui l'accesso viene firmato.</li>
<li>Assegna all'app un indirizzo con HTTPS e la mette online.</li>
<li>Chiede all'app pubblicata se si è avviata e se il suo database risponde, e gliene dà notizia.</li>
<li>Esegue le modifiche al database che l'agente scrive in seguito, a ogni aggiornamento dell'app.</li>
</ul>
<p class="mt-4">Si registri a Think4Ever su <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> prima di iniziare.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Cosa si sposta e cosa resta</h2>

<p class="mt-4">Alcune parti della sua app si spostano insieme al codice. Altre restano in Anything e lei le sostituisce con qualcosa di proprio.</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Il codice dell'app, pagine e funzioni</td>
<td class="py-3 px-4 text-gray-800">Nel suo progetto Think4Ever. D'ora in poi lo modifica qui.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Il database</td>
<td class="py-3 px-4 text-gray-800">Un database Postgres proprio su Neon. Anything utilizzava lo stesso tipo, quindi l'app funziona con esso così com'è.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">I record</td>
<td class="py-3 px-4 text-gray-800">Vengono trasferiti: il file <code>production.sql</code> dell'esportazione viene inserito nel suo database alla prima pubblicazione.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Gli account dei suoi utenti</td>
<td class="py-3 px-4 text-gray-800">Sono anch'essi record e vengono trasferiti. Le persone accedono con l'email e la password che avevano.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Servizi integrati di Anything (la sua IA e altre integrazioni)</td>
<td class="py-3 px-4 text-gray-800">Vengono forniti dai server di Anything e si interrompono quando Anything li disattiva. La finestra indica quelli che la sua app utilizza; l'agente, qui, può sostituirli con un servizio proprio.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">File caricati dai suoi utenti</td>
<td class="py-3 px-4 text-gray-800">I file caricati in precedenza restano dove puntano i loro link. I nuovi caricamenti richiedono un archivio proprio; l'agente può aggiungerne uno.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Pagamenti</td>
<td class="py-3 px-4 text-gray-800">Inserisca nelle impostazioni la chiave segreta del suo account Stripe. Rilasci l'account Stripe presso Anything solo dopo che l'app è attiva qui.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">L'app mobile</td>
<td class="py-3 px-4 text-gray-800">Publish App mette online l'app web. L'app mobile non viene compilata da esso.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 1: estrarre l'app da Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Acceda a <strong>anything.com/migrate</strong>, scelga <strong>Export</strong> e prema <strong>Continue to export</strong>.</li>
<li>Selezioni il suo progetto e prema <strong>Export selected</strong>. Anything le invia per email un link a un unico file ZIP con il codice, il database, le risorse e i segreti dell'app.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Se dispone solo del codice dell'app</strong> (<strong>Code → Download Project</strong>), prelevi i record separatamente: apra il visualizzatore del database in Anything e prema <strong>Export database</strong>. Lo ZIP ottenuto contiene due file; <code>production.sql</code> è quello con i record della sua app attiva. Il passaggio 4 mostra dove aggiungerlo.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 2: procurarsi un database</h2>

<p class="mt-4">All'interno di Anything il database della sua app è gestito da Anything. Qui l'app utilizza un database Postgres di sua proprietà. Se ne ha già uno su Neon, prenda la sua stringa di connessione e passi al passaggio 3. In caso contrario, ne basta uno gratuito, che richiede due minuti:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Su <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> crei un account e un progetto. Va bene qualsiasi regione; la migliore è quella più vicina ai suoi utenti.</li>
<li>Nella pagina del progetto prema <strong>Connect</strong>, prema <strong>Show password</strong> e copi la stringa di connessione. Ha questo aspetto: <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Utilizzi un database nuovo e vuoto.</strong> I record dell'esportazione vengono inseriti in un database che non contiene ancora alcuna tabella dell'app.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 3: importare l'esportazione</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>In Think4Ever prema <strong>Create New Project</strong>. Nella prima schermata scelga <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="La schermata iniziale di Think4Ever con Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Scelga <strong>Upload a ZIP</strong>. Se conserva il codice in un repository GitHub, scelga invece <strong>Public GitHub URL</strong> oppure <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Scelta di Upload a ZIP, Public GitHub URL o Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Scelga lo ZIP dell'esportazione e prema <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Caricamento del progetto come ZIP con il file di esportazione selezionato" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 4: pubblicare</h2>

<p class="mt-4">Quando l'esportazione è dentro, la finestra <strong>Publish App</strong> si apre da sola. La prima riga indica cosa ha trovato: un'app React con funzioni proprie, creata con Anything, con un database PostgreSQL. Sotto, la finestra indica cosa viene trasferito e cosa no. Chiede una sola cosa.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="La finestra Publish App prima dell'inserimento della stringa di connessione" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Scelga l'indirizzo. Un nome è già compilato; lo cambi se lo desidera. La riga sotto il campo indica subito se l'indirizzo è libero.</li>
<li>Incolli la stringa di connessione del passaggio 2 in <strong>Database connection string</strong>. Va direttamente al luogo in cui viene eseguita la sua app; Think4Ever non la conserva.</li>
<li>Prema <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="La finestra Publish App con l'indirizzo e la stringa di connessione compilati" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La stringa di connessione viene provata prima che venga creato qualsiasi cosa. Se la password è sbagliata, c'è ancora un segnaposto, oppure il database non si trova su Neon, la finestra lo segnala subito e non viene pubblicato nulla.</p>
<p class="mt-4">La finestra mostra ogni passaggio. Richiede circa un minuto. Può chiudere la finestra; la pubblicazione prosegue.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="La finestra Publish App che mostra ogni passaggio della pubblicazione" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Se il suo ZIP contiene solo il codice</h3>

<p class="mt-4">La finestra indica allora che i record non sono arrivati insieme al progetto. Prema <strong>Add the database export (.sql)</strong> e scelga il file <code>production.sql</code> del passaggio 1. Viene inserito nel suo database quando pubblica.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="La finestra Publish App che richiede l'esportazione del database quando lo ZIP contiene solo il codice" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 5: la sua app è online</h2>

<p class="mt-4">La finestra mostra l'indirizzo. Sotto, Think4Ever indica cosa ha riscontrato interrogando l'app pubblicata: l'app risponde, e risponde anche il suo database. La riga successiva indica quante tabelle e quanti record sono stati importati.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="L'app è online e il suo database risponde" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Se il database non risponde, lo stesso punto ne spiega il motivo e cosa modificare.</p>
<p class="mt-4">L'app al suo nuovo indirizzo, con i suoi record:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Il sito del fondo comunitario pubblicato al suo nuovo indirizzo, con i suoi record" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 6: modificare l'app</h2>

<p class="mt-4">Prema il pulsante <strong>Dev Mode</strong>. I file della sua app sono a destra, la chat con il Developer Agent è a sinistra e la parte alta della pagina indica dove l'app è online.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode con la chat del Developer Agent e i file dell'app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Chieda una modifica con parole sue, come faceva in Anything. Indichi la modifica e che la desidera online, in un solo messaggio:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Aggiungi un luogo ai progetti: una nuova colonna di testo «location» nel database con il valore predefinito «Riverside district». Restituiscila dalle funzioni che leggono i progetti e mostrala su ogni scheda di progetto della home page, sotto il titolo, come «Luogo: ...». Poi aggiorna l'app online.</p>
</blockquote>

<p class="mt-4">L'agente mostra prima ciò che sta per fare. <strong>Nulla cambia finché non preme Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="L'elenco delle modifiche pianificate, con Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Poi modifica il codice e aggiorna l'app online. Questa modifica richiedeva una nuova colonna nel database: l'agente l'ha scritta come un piccolo file SQL nel progetto, e Think4Ever ha eseguito quel file nel suo database prima che la nuova versione andasse online. Per questo non si digita né si incolla nulla. In questo esempio ha richiesto poco più di due minuti.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Il Developer Agent riferisce che la modifica è completata e online" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">L'app al suo indirizzo, con la modifica:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="L'app online che mostra il luogo su ogni scheda di progetto" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Se chiede una modifica senza chiedere di metterla online, l'agente modifica solo il codice. La metta online più tardi con <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passaggio 7: testare l'app</h2>

<p class="mt-4">Chieda nella stessa chat:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Testa l'app online: apri la home page e verifica che ciascuna delle tre schede di progetto mostri «Luogo: Riverside district». Poi apri la pagina /admin e verifica che la dashboard mostri il totale raccolto e le donazioni recenti.</p>
</blockquote>

<p class="mt-4">Il tester agent apre la sua app pubblicata in un browser proprio, la percorre come farebbe una persona e riferisce cosa funziona e cosa no. Un problema che individua viene salvato come segnalazione, che può passare al Developer Agent.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Il tester agent percorre l'app online e riferisce il risultato" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Incolli di nuovo la stringa di connessione e prema <strong>Publish</strong>. L'indirizzo viene ricordato e i suoi record sono nel suo database</td>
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
<img src="/images/tutorials/anything/anything-15.jpg" alt="La finestra Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Per riavviare l'app, incolli la stringa di connessione e prema <strong>Publish</strong>. Think4Ever non conserva la stringa di connessione, quindi la richiede di nuovo; l'indirizzo viene ricordato.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="La finestra Publish App con il pulsante Versions, pronta per pubblicare di nuovo" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Scopra come funziona nella <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentazione di Production Hardening</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Domande frequenti</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quando chiude Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (ex Create) spegne il suo hosting il 4 gennaio 2027 e il 4 marzo 2027 rimuove ciò che non è stato esportato. Esporti la sua app prima di allora.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Cosa mi serve per spostare la mia app Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>L'esportazione della sua app da Anything (un file ZIP), un database Postgres tutto suo su Neon (ne basta uno gratuito) e un account Think4Ever.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>I miei record vengono con l'app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sì. Think4Ever inserisce i record della sua app nel suo database a partire dall'esportazione del database di Anything. Se l'app ha degli account, crea anche le tabelle per l'accesso.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quanto ci vuole per pubblicare un'app Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Circa un minuto dopo aver premuto Pubblica. Think4Ever controlla prima l'indirizzo del suo database, costruisce le pagine e le funzioni, dà all'app un indirizzo con HTTPS e chiede all'app pubblicata se è partita e se il suo database risponde.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Confrontare Think4Ever con altri builder di app IA</a></p>
</section>
