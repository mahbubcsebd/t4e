---
title: 'Porti la sua app Emergent su Think4Ever e ottenga un report Production Hardening'
seoTitle: 'Da Emergent a Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Esporti il codice della sua app Emergent, lo importi in Think4Ever e ottenga un report Production Hardening con punteggio, rilievi documentati e correzioni.'
author: 'Sunil'
category: 'Migrazione'
readTime: '6 min di lettura'
hideThumbnail: true
---

<section>
<p class="mt-4">Esporti il codice una volta, lo importi una volta e lasci che nove agenti revisori lo controllino. Ottieni un punteggio di prontezza, un verdetto per ogni controllo e i file alla base di ogni rilievo.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Riepilogo di prontezza per la produzione di un report di esempio: punteggio 33, voto E, con 14 non superati, 20 avvisi, 2 superati e 3 non applicabili" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Prima di iniziare</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Un progetto Emergent con un piano a pagamento. Con il piano gratuito, Emergent mostra i file ma non li consegna.</li>
<li>Un account GitHub</li>
<li>Un account Think4Ever. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Si registri su think4ever.com</a>. Il piano gratuito, Think Free, non ha costi di piattaforma e include 500 crediti e un progetto, usato con la sua chiave AI.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Cosa viene trasferito</h2>

<p class="mt-4">Solo il codice: la parte web in React e il server in Python. Per ottenere il report non serve configurare un database MongoDB.</p>
<p class="mt-4">I record, i file caricati, la chiave AI di Emergent e la pagina di accesso di Emergent restano in Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 1: porta il codice fuori da Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>In Emergent, apra il progetto.</li>
<li>Prema <strong>+</strong> in basso a sinistra nella casella dei messaggi e scelga <strong>Save to GitHub</strong>.</li>
<li>Consenta a Emergent di usare il suo account GitHub, scelga o crea un repository e prema <strong>Save</strong>. Annoti il branch se le viene chiesto.</li>
<li>Apra il repository su GitHub. Se è <strong>pubblico</strong>, copia il suo indirizzo. Se è <strong>privato</strong>, scelga <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Il menu + della casella dei messaggi di Emergent con Save to GitHub evidenziato" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub si trova nel menu + della casella dei messaggi.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 2: porta il codice in Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>In Think4Ever, crea un nuovo progetto. Nella prima schermata, trova <strong>Production hardening</strong> e scelga <strong>Harden a project</strong>.</li>
<li>Scegli da dove arriva il codice:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> per un repository pubblico. Incolli l'indirizzo e scelga il branch in cui ha salvato.</li>
<li><strong>Upload a ZIP</strong> per un repository privato. Scegli lo ZIP del passo 1.</li>
</ul>
</li>
<li>Premi <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Prima schermata di Think4Ever con la scheda Production hardening evidenziata" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Scegli Production hardening, non Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Scelta del codice da rinforzare, con Upload a ZIP e Public GitHub URL evidenziati" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Scegli lo ZIP o l'indirizzo pubblico di GitHub.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Caricamento del progetto come ZIP, con un file scelto e il pulsante Import evidenziato" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Con uno ZIP: scelga il file, poi Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 3: lascia eseguire la revisione</h2>

<p class="mt-4">La revisione parte da sola dopo l'importazione. Think4Ever prima mappa la sua app: la tecnologia (React, Python e MongoDB), flussi aziendali, ruoli, permessi e oggetti dati.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Messaggio: il concept viene costruito dal suo codice, subito dopo parte la revisione Production Hardening" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Poi nove agenti revisori percorrono la checklist, uno per area: sicurezza, configurazione e ambiente, affidabilità e gestione degli errori, dati e database, osservabilità, prestazioni e scalabilità, build, deploy e operazioni, test e qualità, privacy e conformità.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Revisione in corso al 44%, con le aree completate spuntate e i risultati che compaiono nella checklist" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">I controlli compaiono man mano che ogni area termina. Può chiudere la finestra e la revisione continua.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>I valori del suo .env restano fuori dalla revisione.</strong> I revisori vedono solo i nomi delle variabili. L'intero repository non viene mai inviato al modello.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 4: legga il report</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Parti dal riepilogo in alto. Mostra punteggio e voto, il numero di controlli per stato e i problemi più urgenti.</li>
<li>Usi i filtri sopra la checklist. Apra prima <strong>Failed</strong>, poi <strong>Warnings</strong>.</li>
<li>Apra un controllo per vedere il rilievo, i file e le righe coinvolti e la correzione consigliata.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Checklist del report con filtri per non superati, avvisi, superati e non applicabili, con i controlli di sicurezza" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">La checklist di un report di esempio di un'altra app, con i filtri in alto.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cosa significa ogni stato</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (superato)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Il codice dimostra che il controllo è soddisfatto.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (avviso)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Soddisfatto in parte, con una gravità.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (non superato)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Non soddisfatto, con una gravità.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (non applicabile)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Non riguarda la sua app. Escluso dal punteggio.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cosa significa ogni voto</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Voto</th><th class="py-3 px-4 font-semibold text-gray-900">Punteggio</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 e oltre</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">da 75 a 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">da 60 a 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">da 40 a 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Sotto 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Come si calcola il punteggio</h3>

<p class="mt-4">Un controllo superato vale uno, un avviso mezzo punto e un controllo non superato zero. Il punteggio è questo totale in percentuale su tutti i controlli valutati.</p>

<p class="mt-4">Il report di esempio ha 2 superati, 20 avvisi e 14 non superati: (2 + 10) ÷ 36 = <strong>33</strong>. La gravità non cambia il punteggio. Usala per decidere cosa correggere prima.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cosa guardare con attenzione in un'app Emergent</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Accesso al database:</strong> tratta come urgenti i rilievi su come il codice gestisce la stringa di connessione o la password di MongoDB.</li>
<li><strong>Accesso utenti:</strong> se la sua app usa la pagina di accesso di Emergent, ne preveda una sua. I rilievi di sicurezza mostrano se pagine e dati sono protetti.</li>
<li><strong>Caricamenti e attività pianificate:</strong> qui i rilievi su affidabilità e dati di solito richiedono un archivio file o lo spostamento del lavoro altrove.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 5: correggi i rilievi</h2>

<p class="mt-4">Correggi un rilievo con <strong>Fix this check</strong>, dentro il controllo aperto. Oppure prema <strong>Fix findings</strong> in fondo al report per inviare tutti i controlli non superati più gli avvisi critici e alti, fino a 12 alla volta.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Un controllo aperto con rilievo, evidenza, raccomandazione e il pulsante Fix this check evidenziato" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Un controllo aperto: rilievo, evidenza, raccomandazione e Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Barra in fondo al report con il numero di rilievi pronti da correggere e il pulsante Fix findings evidenziato" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings invia insieme i più importanti.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Scegli chi corregge</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Agenti Think4Ever (modalità DEV)</th><th class="py-3 px-4 font-semibold text-gray-900">Il suo strumento di coding via MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Cosa fa Lei</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Legga le modifiche previste, poi prema <strong>Confirm &amp; Apply</strong> o <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Copi la richiesta di correzione in Claude Code, Cursor, Codex o un altro strumento MCP.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Dove cambia il codice</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Nel suo workspace Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Nella sua copia locale</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Costo</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Crediti Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Il suo abbonamento, senza crediti</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Prima della revisione successiva</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Niente da fare</td>
<td class="py-3 px-4 text-gray-800 align-top">Importi di nuovo il codice modificato, altrimenti la revisione valuta quello vecchio.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Come vuole correggere: Claude Code, Cursor, Codex o gli agenti Think4Ever in modalità DEV" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Scelga il suo strumento o gli agenti Think4Ever.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Modifiche previste elencate file per file, con i pulsanti Reject e Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Il piano elenca ogni file. Nulla cambia finché non confermi.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Le correzioni non compaiono da sole in Emergent.</strong> Gli agenti non fanno commit per Lei. Per salvarle, faccia commit e push dalla finestra <strong>Version Control</strong>. Se continui a sviluppare in Emergent, scarica lì l'ultima versione da GitHub prima di usare di nuovo Save to GitHub, così le due copie non vanno in conflitto.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 6: riesegui ed esporta il report</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Premi <strong>Run again</strong>. La nuova revisione mostra se le correzioni hanno funzionato.</li>
<li>Confronti il nuovo punteggio con le esecuzioni precedenti nella cronologia.</li>
<li>Ripeti i passi 5 e 6 finché il risultato le soddisfa.</li>
<li>Premi <strong>PDF</strong> per esportare il report e condividerlo.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Parte alta del report con una freccia verso Run again e il pulsante PDF evidenziato" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again e PDF sono in alto a destra nel report.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Passo 7: Pubblichi l'app</h2>

<p class="mt-4">La sua app non è ancora online. Apra <strong>Publish App</strong> (in Dev Mode è nel menu <strong>Run</strong>; in Design Mode sotto <strong>MCP &amp; Tools</strong>), scelga un indirizzo e prema <strong>Publish</strong>. Richiede da uno a due minuti e l'app funziona con HTTPS. Se la sua app usa Supabase, collegalo nella stessa finestra. Ogni progetto che mantenga usa 90 crediti al mese; Think Free include un progetto senza costi.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Da sapere</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>La revisione legge solo il codice.</strong> Non compila, esegue né testa la sua app e non vede le impostazioni del database. I file oltre 400 KB non vengono letti.</li>
<li><strong>Non è una certificazione SOC 2.</strong> È un'evidenza di ciò che è stato controllato. SEC-03, SEC-09, PRIV-01 e PRIV-02 coprono controlli esaminati nelle verifiche SOC 2 e GDPR.</li>
<li><strong>Non sostituisce una scansione di sicurezza né un penetration test.</strong> Usali insieme al report.</li>
<li><strong>Può automatizzarla.</strong> Chiama <code>POST /v1/projects/{id}/hardening/run</code> con un token che ha lo scope <code>agents:submit</code>. Per leggere i risultati serve <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Domande</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quanto dura una revisione?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Dipende dal codice. Il report di esempio ha richiesto 3 minuti e 45 secondi per 86 file.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Con che frequenza conviene eseguirla?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Dopo ogni giro di correzioni e prima di ogni rilascio.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Posso farlo con il piano gratuito di Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Save to GitHub richiede un piano Emergent a pagamento.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>I miei record e caricamenti vengono trasferiti?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Viene importato solo il codice.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever è affiliato a Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Continua a leggere</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Documentazione di Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Come aggiungere co-sviluppatori e collaboratori al suo progetto</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Come creare un'applicazione partendo dall'intento in Think4Ever</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Confrontare Think4Ever con altri builder di app IA</a></li>
</ul>

</section>
