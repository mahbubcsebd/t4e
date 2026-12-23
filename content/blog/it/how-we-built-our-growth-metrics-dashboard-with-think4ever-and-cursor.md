---
title: "Come abbiamo creato la nostra dashboard con Think4Ever e Cursor"
seoTitle: "La nostra dashboard di crescita con Think4Ever e Cursor"
description: "Progettare il sistema in Think4Ever, dare a Cursor un brief di sviluppo e verificare il risultato rispetto al design: così abbiamo creato la dashboard in due giorni."
seoDescription: "Progettare in Think4Ever, dare a Cursor un brief di sviluppo e verificare il risultato: così abbiamo creato la dashboard in due giorni."
date: "17 novembre 2026"
readTime: "8 min di lettura"
category: "Prodotto"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Ogni strumento interno di Think4Ever nasce come design in Think4Ever e finisce come codice scritto da un agente di codifica IA. Progettiamo il sistema in Think4Ever, poi affidiamo un brief di sviluppo all'agente più adatto al lavoro: Codex, Claude o, in questo articolo, Cursor.</p>
<p class="mt-4">Ecco un esempio reale: la dashboard che il nostro management usa per vedere come cresce Think4Ever. Segue lo stesso schema del nostro tutorial <a href="/it/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Progettare in Think, programmare in Codex</a>, con Cursor che scrive il codice.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="La dashboard completata: tutte le fonti di dati in un unico posto." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">La dashboard completata: tutte le fonti di dati in un unico posto.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Il problema: i nostri numeri erano in otto posti</h2>
<p>I nostri dati di crescita erano sparsi su otto strumenti, ciascuno dei quali misurava una parte diversa del funnel, con cifre sovrapposte e nessun modo semplice per eliminare i duplicati. Il management voleva un'unica vista dell'andamento di acquisizione e conversione e di dove si trovasse l'attrito maggiore, dal momento in cui qualcuno vede un annuncio a quello in cui crea un progetto.</p>
<p class="mt-4">Abbiamo quindi deciso di creare un'unica dashboard che:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tenga traccia dei nuovi account ogni mese e dell'intero funnel, dall'impression dell'annuncio alla creazione del progetto</li>
<li>Mostri la spesa pubblicitaria per piattaforma e le visite alle landing page per canale</li>
<li>Raccolga i dati da HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn e Google Ads</li>
<li>Consenta l'accesso solo al nostro team, con il single sign-on aziendale</li>
</ul>
<p class="mt-4">All'interno, ogni persona ha uno di tre ruoli:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Ruolo</th><th class="py-3 px-4 font-bold border-b border-gray-200">Chi</th><th class="py-3 px-4 font-bold border-b border-gray-200">Che cosa può fare</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Il team che realizza la dashboard</td><td class="py-3 px-4">Tutto: collegare e sincronizzare le fonti di dati, modificare i dati e preparare le metriche per il management</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read (lettura)</td><td class="py-3 px-4">Il management e chiunque abbia bisogno dei numeri</td><td class="py-3 px-4">Visualizzare ogni metrica</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Il team marketing</td><td class="py-3 px-4">Tutto ciò che può fare chi ha il ruolo Read, più l'ad loader: caricare un annuncio una sola volta e pubblicarlo su Meta, LinkedIn e Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Passo 1: progettarlo in Think4Ever</h2>
<p>Non siamo partiti da un editor di codice. Siamo partiti da Think4Ever, con Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Descrivere l'obiettivo.</strong> Abbiamo scritto le metriche desiderate, come suddividerle in sezioni, chi avrebbe usato la dashboard e che cosa significa «fatto».</li>
<li><strong>Chiarire prima le decisioni importanti.</strong> Think4Ever ha sollevato subito le questioni aperte: la frequenza di aggiornamento dei dati, quale database usare, come definire un utente attivo e come collegare ciascuna fonte di dati.</li>
<li><strong>Rispondere alle domande sui requisiti.</strong> In tre round abbiamo definito metriche, intervalli di date e regole di accesso. Abbiamo lasciato decidere all'IA solo dove la scelta non contava.</li>
<li><strong>Approvare il blueprint.</strong> Abbiamo rivisto obiettivi, ruoli, regole, flussi di lavoro e decisioni tecniche, poi abbiamo fatto clic su Approve &amp; Build.</li>
<li><strong>Rivedere le schermate.</strong> Think4Ever ha generato tutte e nove le schermate, dall'accesso alle note della timeline. Le abbiamo verificate in Preview Designs e colmato le lacune prima che esistesse del codice.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Requisiti: obiettivi, ruoli e funzionalità, concordati prima di qualsiasi codice." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Requisiti: obiettivi, ruoli e funzionalità, concordati prima di qualsiasi codice.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Il blueprint in Think4Ever: ogni schermata e blocco della dashboard." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Il blueprint in Think4Ever: ogni schermata e blocco della dashboard.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Le nove schermate generate, pronte per la revisione." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Le nove schermate generate, pronte per la revisione.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="La schermata Data Sources come progettata in Think4Ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">La schermata Data Sources come progettata in Think4Ever.</figcaption>
</figure>
<p class="mt-4">Il risultato è stato un'unica fonte di verità: ogni metrica definita e ogni schermata concordata. È ciò che ha reso veloce il passo successivo.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Passo 2: affidare il design a Cursor</h2>
<p>Con il design approvato, abbiamo lasciato che Cursor scrivesse il codice. Cursor legge il design direttamente da Think4Ever tramite MCP, quindi nulla si perde in una specifica copiata e incollata. La nostra <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">documentazione di Think MCP</a> spiega come collegare Claude, Codex e Cursor.</p>
<p class="mt-4"><strong>Collegare Cursor una sola volta.</strong> Nel progetto, apra MCP &amp; Tools e crei un token di accesso. Aggiunga il server Think4Ever alle impostazioni MCP di Cursor, riavvii Cursor e verifichi che gli strumenti di Think4Ever vengano caricati. I passaggi sono gli stessi del nostro tutorial <a href="/it/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Progettare in Think, programmare in Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Think4Ever fornisce lo snippet di configurazione per Cursor. Il token viene mostrato una sola volta." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever fornisce lo snippet di configurazione per Cursor. Il token viene mostrato una sola volta.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Think4Ever collegato in Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever collegato in Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Copiare il brief di sviluppo.</strong> In UI Designs, faccia clic su Build UI e copi il brief. Indica all'agente di caricare concetto, requisiti tecnici e design delle schermate prima di scrivere qualsiasi codice.</p>
<p class="mt-4"><strong>Partire da una cartella vuota.</strong> Abbiamo aperto una cartella nuova in Cursor, incollato il brief e lasciato che Cursor recuperasse il design.</p>
<p class="mt-4">Da lì Cursor ha creato un'app Node.js ed Express con un database MySQL e un frontend in JavaScript puro. Ha collegato le fonti di dati e realizzato ogni schermata in base ai design approvati. Lo sviluppo avviene in Cursor, quindi non consuma crediti Think4Ever.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor che crea la dashboard a partire dal design di Think4Ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor che crea la dashboard a partire dal design di Think4Ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Riportare il codice</h3>
<p>Per mantenere allineati design e codice, abbiamo collegato il progetto a GitHub tramite il controllo di versione di Think4Ever. Un push da Cursor e un pull in Think4Ever, e Think4Ever ha letto il codice e mappato ciò che Cursor aveva realizzato.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Il codice della dashboard su GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Il codice della dashboard su GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="Think4Ever rilegge il codice e lo mappa sul design." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever rilegge il codice e lo mappa sul design.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Come si incastrano i pezzi: ogni fonte confluisce in un unico database prima che la dashboard la legga." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Come si incastrano i pezzi: ogni fonte confluisce in un unico database prima che la dashboard la legga.</figcaption>
</figure>
<p class="mt-4">Think4Ever ha anche verificato il codice rispetto alle nostre regole di sviluppo. Ha segnalato che tutte le route API si trovano in un unico file del server invece che in cartelle separate. Per ora va bene per uno strumento interno e la nostra revisione di hardening per la produzione ci dirà se suddividerlo prima che cresca.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Passo 3: verificarlo rispetto al design</h2>
<p>Poiché il design vive in Think4Ever, «è finito?» ha una risposta chiara. Abbiamo chiesto a Cursor di verificare il proprio lavoro rispetto al blueprint:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ogni schermata dei design ha una pagina</li>
<li>Le definizioni delle metriche nel codice corrispondono a quelle concordate</li>
<li>I ruoli sono applicati: chi ha il ruolo Read non può modificare i dati né sincronizzare le fonti</li>
<li>Ogni grafico ha gli stati vuoto, di caricamento e di errore</li>
<li>Test e build passano da un checkout pulito</li>
</ul>
<p class="mt-4">Quando il codice si discostava, non discutevamo con l'agente. Gli dicevamo di ricaricare da Think4Ever le schermate e le regole pertinenti e di colmare la lacuna. Quando volevamo una modifica, la facevamo prima nel design, poi Cursor ricostruiva a partire dal brief aggiornato.</p>
<p class="mt-4">Dal primo prompt a una dashboard che il team usa ogni giorno sono serviti due giorni, comprese le modifiche apportate in parallelo dai membri del team.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Un design, molti agenti di codifica</h2>
<p>La dashboard non è un caso isolato. Ogni strumento interno che realizziamo segue lo stesso ciclo: progettare in Think4Ever, sviluppare con l'agente di codifica IA più adatto al lavoro e verificare il risultato rispetto al design.</p>
<p class="mt-4">Questo ci permette di scegliere l'agente per ogni progetto senza cambiare il nostro modo di lavorare: Cursor quando vogliamo restare nell'editor, Codex per lunghe esecuzioni autonome e Claude per rivedere uno strumento e trovare lacune nella sua logica. Per usare invece Claude Code come sviluppatore, veda il nostro tutorial <a href="/it/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Progettare in Think, programmare in Claude</a>. Il design, le regole e la checklist restano gli stessi.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Un unico design in Think4Ever alimenta ogni agente di codifica." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Un unico design in Think4Ever alimenta ogni agente di codifica.</figcaption>
</figure>
<p class="mt-4">Tra gli altri strumenti realizzati in questo modo ci sono uno strumento per il nostro programma per i primi sviluppatori e Research Hub, che tiene traccia di ciò che abbiamo fatto e di ciò che manca ancora.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Che cosa abbiamo imparato</h2>
<p><strong>Definire le metriche prima del codice.</strong> La maggior parte dei bug delle dashboard sono bug di definizione. Stabilire durante i requisiti che cosa conta come utente attivo ci ha risparmiato rifacimenti.</p>
<p class="mt-4"><strong>Cambiare il design, non il prompt.</strong> Quando qualcosa deve cambiare, lo si aggiorna in Think4Ever e si ricostruisce. Il design resta la fonte di verità.</p>
<p class="mt-4"><strong>Tenere aggiornato il brief.</strong> Lo copi di nuovo ogni volta che cambia il design o passa a un altro progetto, altrimenti l'agente lavora su una versione vecchia.</p>
<p class="mt-4"><strong>Trattare i token come password.</strong> Li tenga fuori dal codice e dagli screenshot e revochi quelli che trapelano.</p>
<p class="mt-4"><strong>Usare ogni strumento per ciò che sa fare meglio.</strong> Esistono più agenti IA che mai. Il lavoro consiste nel sapere quale si adatta a ciascun compito e nel collegarli. Think4Ever rende facile questo collegamento e impedisce che il contesto vada perso.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Lo provi lei stesso</h2>
<p>Scelga uno strumento interno che ha rimandato. Lo progetti in Think4Ever, colleghi il suo agente di codifica preferito e lo lasci sviluppare a partire dal brief. Può <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">iniziare gratis</a>, con 500 crediti.</p>
<p class="mt-4">Vuole la configurazione passo per passo? Veda il nostro tutorial <a href="/it/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Progettare in Think, programmare in Codex</a>. Gli stessi passaggi valgono per Cursor.</p>
</section>
</div>
