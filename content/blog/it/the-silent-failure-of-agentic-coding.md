---
title: "Spec drift: il fallimento silenzioso della codifica agentica"
description: "Il contesto non è conformità: gli agenti di codifica hanno bisogno del design come struttura di controllo, e la Gap Analysis riporta il codice a ciò che aveva previsto."
seoDescription: "Il contesto non è conformità: perché gli agenti di codifica hanno bisogno del design e come la Gap Analysis riporta il codice al previsto."
date: "23 novembre 2026"
readTime: "6 min di lettura"
category: "Prodotto"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Dare a un agente di codifica un contesto dettagliato, perfino un design completo, non significa che costruirà l'applicazione che aveva in mente. Costruirà qualcosa che funziona, allontanandosi silenziosamente dalla specifica. Lo chiamiamo spec drift e non sarà l'agente a segnalarlo.</p>
<p class="mt-4">Abbiamo creato Think4Ever Gap Analysis, la nostra funzione più recente, per intercettarlo. Ecco che cosa ha trovato in un progetto reale.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Che cosa abbiamo trovato</h2>
<p>Abbiamo collegato un progetto reale di un cliente a Claude Code tramite il server Think MCP. L'intero design era a disposizione dell'agente: più di 100 schermate, 34 flussi di business, 92 regole di business, 26 ruoli e 126 oggetti dati. Claude Code lo ha letto e ha costruito l'app, fase per fase.</p>
<p class="mt-4">Poi abbiamo misurato il codice rispetto al design. La prima analisi di una fase ha trovato nel codice il 72% del design. La prima analisi della fase successiva ne ha trovato l'8%.</p>
<p class="mt-4">Non si trattava di un prompt debole o di una specifica mancante. L'agente aveva tutto. Le lacune sono del tipo che sembra completo e non lo è:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Schermate e campi mancanti, mentre le schermate principali funzionavano.</li>
<li>Flussi fermi al percorso ideale, con eccezioni, approvazioni e passaggi successivi mai realizzati.</li>
<li>Regole di business non applicate, pur essendo nel design letto dall'agente.</li>
<li>Funzioni con i nomi giusti e corpi vuoti, che in un riepilogo sembrano finite.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Perché accade</h2>
<p>Non è un difetto di un singolo strumento. È il modo in cui funzionano gli agenti di codifica di oggi:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Ottimizzano per «funziona».</strong> Compilatori, test e browser dicono all'agente che il codice funziona. Nulla gli dice che il codice è completo.</li>
<li><strong>Il contesto si sposta, quindi il codice si allontana dalla specifica.</strong> Un design reale è ampio. In una sessione lunga, parti di esso escono dalla memoria di lavoro dell'agente e ipotesi plausibili colmano le lacune. La deriva del contesto è la causa; lo spec drift è il risultato.</li>
<li><strong>Il «fatto» è dichiarato dall'agente stesso.</strong> È l'agente a decidere quando fermarsi e a valutare il proprio lavoro.</li>
</ul>
<p class="mt-4">Velocità e contesto non sono conformità. Lo spec drift è silenzioso: senza una verifica indipendente rispetto al design, il divario tra «funziona» e «è ciò che volevamo» resta invisibile finché non lo scoprono gli utenti.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Il design è la struttura di controllo</h2>
<p>È l'argomento più forte per progettare prima. Senza un design, la codifica agentica è improvvisata: l'agente inventa schermate, dati e flussi strada facendo e nessuno può dire che cosa manchi, perché nulla definisce che cosa dovrebbe esserci.</p>
<p class="mt-4">Con un design in Think4Ever, il «fatto» ha una definizione. Ma consegnare il design all'agente gli dà solo contesto. Una struttura di controllo richiede anche un ciclo di feedback che misuri il codice rispetto al design e rimandi indietro le lacune. È ciò che aggiunge la Gap Analysis.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Presentazione di Think4Ever Gap Analysis</h2>
<p>La Gap Analysis è la nostra funzione più recente di Think4Ever. Mostra che cosa è stato realizzato e che cosa manca ancora: confronta il design di Think4Ever con il codice del suo progetto e assegna una percentuale a ogni parte.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Ogni parte del design riceve un punteggio:</strong> schermate fino a ogni campo e pulsante, flussi di business passo dopo passo, oggetti dati, regole di business, endpoint API, ruoli e altro. Il rosso indica in gran parte mancante, l'arancione parzialmente realizzato, il verde realizzato.</li>
<li><strong>Ogni punteggio ha una motivazione:</strong> che cosa è stato trovato, che cosa manca e il codice stesso, con la lacuna evidenziata.</li>
<li><strong>I risultati diventano attività:</strong> «Create tasks from the findings» porta ogni lacuna sulla bacheca delle attività, con una sotto-attività per ogni punto mancante.</li>
<li><strong>Funziona dal suo agente di codifica:</strong> Claude Code, Cursor o Codex possono avviare un'analisi, leggere le lacune e correggerle tramite MCP, per esempio «Chiudi le lacune di questa attività e verifica di nuovo».</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Il ciclo chiuso</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Design &rarr; Sviluppo &rarr; Riportare il codice &rarr; Gap Analysis &rarr; Attività &rarr; Correzione &rarr; Nuova verifica</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Progettare in Think4Ever:</strong> concetto, flussi, dati, regole e schermate dell'interfaccia.</li>
<li><strong>Sviluppare</strong> con Claude Code tramite MCP, oppure con Cursor, Codex o gli agenti di Think4Ever.</li>
<li><strong>Riportare il codice</strong> in Think4Ever ed eseguire la Gap Analysis rispetto al design.</li>
<li><strong>Creare l'elenco delle attività</strong> a partire dai risultati.</li>
<li><strong>Affidare le attività a Claude Code</strong> perché le corregga, poi riportare il codice corretto.</li>
<li><strong>Verificare di nuovo</strong> e ripetere finché le parti che contano non sono verdi.</li>
</ol>
<p class="mt-4">L'agente di codifica fa il lavoro. Il design decide quando è finito.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Nella pratica: un progetto reale attraverso il ciclo</h2>
<p>Le schermate seguenti provengono da un progetto reale di un cliente, un ERP per la produzione progettato in Think4Ever e programmato da Claude Code tramite MCP, che attraversa questo ciclo. I dati identificativi sono sfocati.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Fase</th><th class="py-3 px-4 font-bold border-b border-gray-200">Prima analisi</th><th class="py-3 px-4 font-bold border-b border-gray-200">Dopo aver chiuso le lacune</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fase 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% un giorno dopo</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fase 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, poi 95% due giorni dopo</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis in think4ever: ogni analisi conservata per data e fase, con il punteggio di ogni parte del design." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Ogni analisi viene conservata per data e fase: la Fase 3 è passata dall'8% all'87% al 95% e la Fase 2 dal 72% al 94%.</figcaption>
</figure>
<p class="mt-4">Al 95%, tutti i 90 elementi della fase erano stati realizzati. Eppure l'analisi ha comunque individuato ciò che conta di più: le regole di business. Confermare un piano di taglio non lo bloccava come progettato e la regola «nessuna miscela di colori in uno strato» non aveva un percorso di rifiuto nel codice. Sono le lacune che superano una demo e falliscono in produzione, e il senso di «fatto» dell'agente non le ha segnalate.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Il risultato della Gap Analysis al 95%: 90 elementi verificati, con le lacune residue sulle regole indicate nel riepilogo." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">L'analisi al 95%: 90 elementi verificati rispetto a più di 1.100 file, con le lacune residue sulle regole indicate nel riepilogo.</figcaption>
</figure>
<p class="mt-4">I 65 punti aperti rimasti sono diventati 65 attività con 53 sotto-attività, senza eseguire un agente né consumare crediti. Le attività vengono affidate a Claude Code per la correzione, il codice torna indietro e la Gap Analysis lo verifica di nuovo.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="La finestra Create tasks from the findings, che trasforma 65 punti aperti in 65 attività con 53 sotto-attività." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: ogni lacuna diventa un'attività per il team o per l'agente di codifica.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">In conclusione</h2>
<p>Non chieda a un agente di codifica di giudicare se ha costruito ciò che intendeva. Gli dia un design, poi misuri ogni volta il codice rispetto a quel design.</p>
<p class="mt-4">Gli agenti di codifica sono veloci e capaci e un design tramite MCP li rende molto migliori. Ma anche con tutto il contesto, non producono in modo affidabile l'applicazione prevista. Il design definisce che cosa significa «fatto». La Gap Analysis lo misura, trasforma le lacune in attività e chiude il ciclo finché il codice non è conforme al design.</p>
<p class="mt-4">Provi Think4Ever Gap Analysis sul suo progetto: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Per saperne di più</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Documentazione della Gap Analysis</a>: come eseguire un'analisi, leggere i risultati e chiudere le lacune</li>
<li><a href="/it/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Tutorial: progettare in Think, programmare in Claude</a>: collegare Claude Code al suo design di Think4Ever tramite MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP con Claude Code</a>: configurazione e strumenti</li>
<li><a href="/it/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">White paper: Think Design, ridefinire l'harness di codifica con l'IA</a>: perché il design è la struttura di controllo</li>
<li><a href="/it/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Sviluppo agentico guidato dall'architettura con Think4Ever</a></li>
<li><a href="/it/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Mettere al lavoro il blueprint</a>: usare gli artefatti di design di Think4Ever lungo tutto l'SDLC</li>
</ul>
</section>
</div>
