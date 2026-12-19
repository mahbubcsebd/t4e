---
title: "Mettere il blueprint al lavoro"
description: "Come usare gli artefatti di design di Think4Ever, per fase dell'SDLC e per ruolo: requisiti, flussi, regole, dati, architettura, UI e report di readiness, con esempi reali."
seoDescription: "Come usare gli artefatti di design di Think4Ever per fase e ruolo: requisiti, flussi, regole, dati, architettura, UI e report di readiness."
category: "Design e sviluppo"
readTime: "8 min di lettura"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Panoramica</h2>
<p>Ogni progetto Think4Ever produce un Living Blueprint: requisiti, flussi, regole, dati, architettura e schermate, tutti collegati e tutti verificabili. <strong>Questa guida riguarda ciò che si fa con questi artefatti una volta ottenuti</strong>: quali contano in ogni fase della delivery, chi dovrebbe aprire quale e che cosa fanno risparmiare al team.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Percorso di delivery:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Intento di business</span>
<span class="text-gray-400">oppure</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Codice esistente</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Living Blueprint</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Sviluppo con qualsiasi agente</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Verifica e hardening</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Modifiche in sicurezza</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">L'AI ha reso il codice economico. Il blueprint lo mantiene corretto.</h2>

<p>Gli agenti di coding lavorano con ciò che c'è nella loro sessione. Le persone vedono ciascuna la propria porzione del sistema. Gli artefatti di design di Think4Ever sono il registro condiviso da cui entrambi leggono, così la decisione presa in una revisione dei requisiti è la stessa su cui un agente costruisce tre settimane dopo.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Chiarezza</h3>
<p class="text-sm text-gray-600">Tutti vedono lo stesso sistema, nella vista adatta al proprio ruolo: un flusso per l'analista, un ERD per l'ingegnere, un punteggio di readiness per il leader.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Coerenza</h3>
<p class="text-sm text-gray-600">Ogni agente e ogni sviluppatore costruisce a partire dalla stessa specifica rivista, recuperata tramite MCP in Claude Code, Cursor, Codex o negli agenti di Think4Ever.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Controllo</h3>
<p class="text-sm text-gray-600">Le modifiche vengono verificate prima rispetto alle regole e ai flussi approvati, così un conflitto emerge in revisione anziché in produzione.</p>
</div>
</div>

<p class="mt-4">Gli stessi artefatti si ottengono sia che si parta da una frase di intento di business (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) sia da un repository (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Per questo sono utili lungo l'intero ciclo di vita: le nuove realizzazioni e i sistemi ereditati finiscono per essere descritti nello stesso modo.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Che cosa contiene il blueprint e la domanda a cui risponde ciascun elemento</h2>

<p>Tredici artefatti in cinque famiglie. Ogni scheda indica la domanda a cui risponde, come usarla e chi ne trae più vantaggio.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Intento <span class="text-sm font-normal text-gray-500 ml-2">Che cosa stiamo costruendo e per chi?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Requisiti</h4>
<span class="text-xs text-gray-500">scheda &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Abbiamo concordato l'obiettivo prima che qualcuno scrivesse codice?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Obiettivi, ruoli utente, epic, funzionalità e user story, generati da ThinkBrain a partire dal suo obiettivo e dalle sue risposte, poi approvati da lei.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Deselezionare l'ambito non desiderato, fissare l'MVP e dare a ogni artefatto successivo un'unica fonte da cui derivare.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leader</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Mappa dei concept</h4>
<span class="text-xs text-gray-500">scheda &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Quali sono i pezzi principali e come si collegano?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Blocchi di concept per ogni schermata e componente, raggruppati per modulo, ciascuno con un riepilogo in linguaggio semplice, campi, azioni, connessioni e fase della roadmap.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Verificare che il design sia funzionalmente completo, mappare le dipendenze e fare l'onboarding di una persona senza leggere il codice.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architetto</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sviluppatore</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Business manager</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Architettura funzionale</h4>
<span class="text-xs text-gray-500">scheda &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Che cosa fa davvero questa applicazione, end to end?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Tutte le schermate e i flussi mappati end to end come un unico concept applicativo.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Guidare gli stakeholder attraverso l'intero prodotto in un'unica vista, oppure capire un'app ereditata senza aprire il codice.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architetto</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Comportamento <span class="text-sm font-normal text-gray-500 ml-2">Come deve funzionare e che cosa deve essere sempre vero?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Flussi di business</h4>
<span class="text-xs text-gray-500">scheda &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Che cosa succede, passo dopo passo, quando un utente fa questo?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Ogni processo dal trigger al risultato: attori, passaggi numerati, decisioni, percorsi di successo e di errore e dati coinvolti.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Individuare lacune di UX prima dello sviluppo e ricavare gli scenari di test direttamente dai percorsi di successo e di errore.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sviluppatore</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Regole di business</h4>
<span class="text-xs text-gray-500">scheda &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Quale logica governa il business, indipendentemente dal codice?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Linguaggio naturale e breve espressione, tipo di regola, gravità, fase della roadmap, oggetti e flussi collegati e comportamento in caso di violazione.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Rivedere con il responsabile di business, individuare la logica che nessuno ha annotato e confrontare le modifiche proposte con l'intento approvato.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sicurezza</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sviluppatore</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Ruoli e permessi</h4>
<span class="text-xs text-gray-500">scheda &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Chi può vedere e fare che cosa?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Tipi di utente e azioni consentite, che costituiscono l'elenco di controllo degli accessi per il frontend e le API.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Definire gli accessi prima che esista il codice, poi testare e fare l'audit rispetto a essi.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Sicurezza</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architetto</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Struttura <span class="text-sm font-normal text-gray-500 ml-2">Di che cosa è fatto e dove vanno i dati?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Oggetti dati</h4>
<span class="text-xs text-gray-500">scheda &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Quali sono i sostantivi di questo sistema?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Entità con campi, tipi e chiavi, e relazioni (ad es. un animale appartiene a una categoria; ordini per animale).</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Dare a ogni agente lo schema reale, così nessuno ne inventa uno.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Sviluppatore</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architetto</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Mappe di integrazione e API</h4>
<span class="text-xs text-gray-500">scheda &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Con che cosa comunichiamo all'esterno del sistema?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Sistemi esterni (pagamenti, modelli AI, identità), punti di scambio dati, endpoint API, eventi del ciclo di vita e configurazione.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Individuare per tempo i rischi legati a terze parti e le modifiche dei contratti, e pianificare gli ambienti.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architetto</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sicurezza</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sviluppatore</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Architettura tecnica e diagrammi</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Com'è costruito e come si muovono i dati?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Componenti per livello collegati ai file sorgente, più diagrammi (ERD, DFD, sicurezza, infrastruttura, sequenza, stack).</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Rivedere le decisioni di design, informare gli auditor e mantenere i diagrammi sempre allineati al codice.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architetto</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sicurezza</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leader</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Esperienza <span class="text-sm font-normal text-gray-500 ml-2">Che cosa vedranno le persone?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Design UI</h4>
<span class="text-xs text-gray-500">scheda &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«È il prodotto che abbiamo approvato, prima di pagare per realizzarlo?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Una schermata per ogni blocco di concept, anteprima interattiva di tutte le schermate, viste desktop/tablet/mobile, modifiche indicando un punto e chiedendo.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Ottenere per tempo l'approvazione su aspetto e flusso; gli agenti di coding costruiscono schermata per schermata rispetto alla UI pianificata.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Sviluppatore</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leader</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Delivery e garanzia <span class="text-sm font-normal text-gray-500 ml-2">Che cosa rilasciamo, in quale ordine ed è pronto?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Documenti dei requisiti</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Che cosa invio allo stakeholder che non accederà?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Concept Summary, Functional Spec, Technical Spec e Database Design, rigenerati dal blueprint vivo.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Consegnare a sponsor, clienti e auditor specifiche formali che corrispondono a ciò che è stato realmente costruito.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Leader</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Partner</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Business manager</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Fasi della roadmap e piano di build</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Che cosa costruiamo per primo e chi lo costruisce?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> Fasi derivate dal design e un piano verificabile in cui ogni passaggio indica pagine, API, agente e schermata di destinazione.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Rilasciare per porzioni, approvare il piano prima che qualcosa venga eseguito e seguire l'avanzamento passo dopo passo.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Business manager</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architetto</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leader</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Report di production readiness</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«È sicuro metterlo davanti a utenti reali?»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Contiene</strong> 39 controlli su 9 pilastri con risultati, punteggio di readiness e voto A&ndash;E, con passaggio dei Fix findings tramite MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Usalo per</strong> Subordinare un rilascio ai controlli, dare priorità alle correzioni in base alla gravità e conservare le evidenze di ciò che è stato verificato.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Destinatari:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Sicurezza</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Leader</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Architetto</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Quale artefatto serve in quale fase</h2>

<p>Il blueprint non è un deliverable della fase di design destinato a finire in un cassetto. La maggior parte degli artefatti continua a lavorare durante build, test e modifiche.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Legenda:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Principale:</strong> l'artefatto guida le decisioni in questa fase
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Di supporto:</strong> consultato o usato come riferimento di controllo
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artefatto</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Scoperta e definizione</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Design</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Sviluppo</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Test e verifica</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Rilascio e hardening</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Operatività e modifiche</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Requisiti</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Mappa dei concept</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Architettura funzionale</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Flussi di business</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Regole di business</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Ruoli e permessi</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Oggetti dati</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Mappe di integrazione e API</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Architettura tecnica e diagrammi</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Design UI</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Documenti dei requisiti</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roadmap e piano di build</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Report di production readiness</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Di supporto"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Principale"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sei momenti in cui il blueprint ripaga</h2>

<p>Per ogni fase: il momento in cui ci si trova, gli artefatti da aprire, che cosa farne e che cosa ottiene il team. Le schermate provengono da progetti Think4Ever reali; faccia clic su una qualsiasi per ingrandirla.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 1 &middot; Scoperta e definizione</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Trasformare un obiettivo di business in un ambito che tutti sottoscrivono</h3>
<p class="text-sm italic text-gray-600 mb-4">Ha un'idea, un brief o un backlog Jira e una stanza di persone che si immaginano ciascuna qualcosa di diverso.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Scriva l'obiettivo come risultato.</strong> «I clienti possono richiedere rimborsi, i manager esaminano le eccezioni, ogni decisione resta visibile al cliente.» Alleghi le specifiche o importi da Jira, se le ha.</li>
<li><strong>Risponda alle domande di ThinkBrain</strong> in Requirements Analysis. Usi <em>Let AI decide</em> dove ha dubbi e riveda la sua scelta in seguito.</li>
<li><strong>Riveda i requisiti generati</strong> insieme: obiettivi, ruoli, epic, user story. Deselezioni ciò che è fuori ambito, poi Approve &amp; Build.</li>
<li><strong>Legga le regole di business ad alta voce</strong> insieme al responsabile di business. Sono le decisioni che più spesso restano implicite.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Che cosa ottiene</span>
Una definizione approvata e in linguaggio semplice del prodotto, da cui derivano ogni artefatto successivo e ogni agente. I disaccordi emergono in una revisione, non in una demo di sprint.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Schermata Design an application che chiede che cosa deve ottenere l'applicazione, con un campo per l'obiettivo di business e design di soluzioni già pronti" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Partire dal risultato.</strong> Il campo dell'obiettivo, più 299 design di soluzioni già pronti da cui partire.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Revisione dei requisiti con l'elenco delle user story generate, caselle di selezione e un pulsante Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Approvare prima che venga costruito qualsiasi cosa.</strong> Ruoli, epic e user story, ciascuno selezionabile.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 2 &middot; Design</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Vedere l'intero sistema prima di pagare per realizzarlo</h3>
<p class="text-sm italic text-gray-600 mb-4">I requisiti sono approvati. Ora la domanda è se il design sia completo, coerente e realizzabile.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Apra il riepilogo Concept Ready.</strong> Conta ciò che è stato creato: blocchi di concept, oggetti dati, flussi, regole, integrazioni e ruoli.</li>
<li><strong>Percorra i flussi di business</strong> per i percorsi principali. Verifichi che ogni decisione abbia sia un percorso di successo sia uno di errore e che ogni passaggio coinvolga i dati giusti.</li>
<li><strong>Generi le schermate UI</strong>, una per ogni blocco di concept, e faccia clic su Preview Designs per esplorare il prodotto come mockup.</li>
<li><strong>Riveda architettura e oggetti dati</strong> con il tech lead. Corregga qui qualsiasi cosa, in chat o con una modifica diretta, finché costa poco.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Che cosa ottiene</span>
Una visione a 360 gradi dell'applicazione prima dello sviluppo: intento di business, specifica tecnica, aspetto grafico e flussi operativi, collegati in modo che una modifica in uno compaia negli altri.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Finestra Concept Ready sopra la mappa dei concept, con il conteggio di blocchi di concept, oggetti dati, flussi, regole, integrazioni e ruoli" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Per l'esempio di pianificazione pensionistica, 75 elementi del blueprint a partire da un paragrafo di intento.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Canvas dei flussi di business con i passaggi del processo e le diramazioni" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Flussi di business</strong> con decisioni e dati per ogni passaggio.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Scheda UI Designs con una griglia di schermate generate" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Design UI,</strong> una schermata per ogni blocco di concept.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 3 &middot; Sviluppo</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Dare a ogni agente di coding la stessa specifica rivista</h3>
<p class="text-sm italic text-gray-600 mb-4">Il codice sta per essere scritto, forse da più persone e più agenti contemporaneamente.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Scelga chi sviluppa.</strong> Gli agenti Think4Ever sulla piattaforma, oppure Claude Code, Cursor, Codex e altri strumenti MCP con il suo abbonamento. In entrambi i casi il blueprint è una specifica leggibile dalle macchine.</li>
<li><strong>Colleghi il suo agente una sola volta</strong> tramite MCP &amp; Tools. Da quel momento legge concept, flussi, regole, oggetti dati e schermate invece di indovinarli.</li>
<li><strong>Pianifichi per fase della roadmap.</strong> Selezioni solo le fasi da sviluppare ora, faccia clic su Draft plan e riveda pagine, API, dati, agente e schermata di destinazione di ogni passaggio prima di Confirm and run.</li>
<li><strong>Costruisca schermata per schermata</strong> rispetto alla UI pianificata. I team che saltano il design della UI lasciano che sia lo strumento di coding a inventare le schermate, e si vede.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Che cosa ottiene</span>
Gli agenti implementano un sistema specificato anziché generarne uno. In una sessione Claude Code l'agente ha recuperato da Think4Ever un ERD con 23 entità e le regole con nome e ha scritto il codice rispetto a esse, senza dover rispiegare nulla.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Finestra Review plan con l'elenco dei passaggi di build con pagine, API e agenti" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Rivedere il piano.</strong> Ogni passaggio indica che cosa costruisce e quale agente lo esegue. Nulla viene eseguito finché non conferma.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Finestra «How do you want to build it» con Claude Code, Cursor, Codex e gli agenti Think4Ever" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Il suo agente, il nostro blueprint.</strong> Gli strumenti esterni non usano crediti Think4Ever.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server collegato a Claude Code, Codex, Cursor, VS Code, Gemini CLI e Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> serve il blueprint a qualsiasi client MCP.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 4 &middot; Test e verifica</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Testare rispetto a ciò che è stato approvato, non a ciò che è stato scritto</h3>
<p class="text-sm italic text-gray-600 mb-4">L'app funziona. Un'app funzionante è il risultato dello sviluppo, non la prova che ogni requisito sia soddisfatto.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Trasformi i flussi in scenari di test.</strong> Trigger, attori, passaggi e percorsi di errore di ogni flusso sono una traccia di test già pronta.</li>
<li><strong>Testi il percorso di violazione di ogni regola.</strong> Le regole indicano esattamente che cosa deve succedere quando vengono violate (rifiutare con un 400, riautenticarsi, riformattare), quindi il risultato atteso è già scritto.</li>
<li><strong>Verifichi gli accessi rispetto a Ruoli e permessi,</strong> un ruolo alla volta.</li>
<li><strong>Confronti le schermate realizzate con i design UI</strong> e registri le discrepanze come task con il contesto del blueprint allegato.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Che cosa ottiene</span>
Un filo tracciabile dalla regola approvata al risultato del test. L'esempio del sito Think4Ever: una finestra di rimborso approvata a 24 ore ma implementata a 48 viene segnalata prima del rilascio, non dopo il reclamo di un cliente.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Elenco delle regole di business con tipo di regola, gravità, fase, espressione, oggetti e flussi collegati e comportamento in caso di violazione" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Regole di business, Petstore.</strong> «Lo username è la chiave di business univoca»: espressione <code>!exists(user, user.username)</code>, collegata a registrazione e profilo, rifiutata con un 400 in caso di violazione.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Pannello di dettaglio di un flusso di business con trigger, attori e passaggi numerati" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Dettaglio del flusso.</strong> Pet Search &amp; Discovery: validare lo stato, eseguire la query, restituire l'elenco o un 400. Questo è un caso di test.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 5 &middot; Rilascio e hardening</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Decidere go o no-go in base alle evidenze</h3>
<p class="text-sm italic text-gray-600 mb-4">Qualcuno deve dare il via libera. Oggi spesso è una decisione d'istinto su codice che nessuno ha rivisto del tutto.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Esegua Production Hardening.</strong> Un agente revisore per ogni pilastro legge il concept, l'albero dei file e il codice, poi valuta 39 controlli.</li>
<li><strong>Legga prima il riepilogo.</strong> Indica la correzione più urgente in linguaggio semplice, prima della checklist.</li>
<li><strong>Faccia clic su Fix findings</strong> per affidare i controlli falliti agli agenti Think4Ever o al suo agente tramite MCP, poi riesegua.</li>
<li><strong>Ricostruisca i documenti dei requisiti</strong> in modo che le specifiche consegnate a sponsor, cliente o auditor corrispondano al rilascio.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Che cosa ottiene</span>
Un punteggio di readiness, un voto e un elenco di risultati che può esportare e conservare, invece di una rassicurazione in una riunione.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Report di production readiness per Natter con punteggio 57, voto D, 2 falliti, 15 avvisi, 5 superati e una checklist di sicurezza" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Report di readiness di Natter.</strong> 86 file esaminati in meno di sei minuti: punteggio 57, voto D. Il risultato principale, SEC-03, è l'assenza di autorizzazione lato server: qualsiasi utente connesso poteva impersonare chiunque.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Pagina Requirements Documents con le schede Concept Summary, Functional Specification, Technical Specification e Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Documenti dei requisiti</strong>, ciascuno con Open e Rebuild, rigenerati dal blueprint attuale.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 6 &middot; Operatività e modifiche</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Modificare un sistema esistente senza romperlo</h3>
<p class="text-sm italic text-gray-600 mb-4">L'app è online, o ereditata, e le persone che l'hanno scritta potrebbero non esserci più. Ogni modifica è un rischio.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Mappi il codice.</strong> Scelga Analyze existing code, indichi il repository e il branch. Il repository di origine non viene modificato.</li>
<li><strong>Faccia l'onboarding con i riepiloghi.</strong> I nuovi membri del team leggono prima i riepiloghi delle schermate e i flussi di business, poi l'architettura. È molto più rapido che leggere il codice.</li>
<li><strong>Pianifichi la modifica nel blueprint.</strong> Modifichi il blocco, i suoi elementi, le connessioni o la fase, poi verifichi quali flussi, regole e oggetti coinvolge.</li>
<li><strong>Riesegua la scansione dopo modifiche esterne.</strong> Se il codice è cambiato fuori da Think4Ever, una nuova scansione riallinea il blueprint.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Che cosa ottiene</span>
Documentazione recuperata per sistemi che non ne avevano, onboarding più rapido e modifiche verificate per impatto prima che vengano rilasciate.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Architettura di schermate e blocchi di OpenAPI Petstore raggruppata in moduli, con il percorso del cliente" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, mappato dal codice.</strong> Quattro moduli e il percorso del cliente: autorizzarsi, sfogliare, visualizzare un animale, effettuare e gestire un ordine.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Architettura tecnica dell'applicazione con i componenti raggruppati per livello" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Architettura tecnica</strong> per livello, ogni blocco collegato ai propri file.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Finestra Edit Block con fase, elementi e connessioni" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Modificare un blocco</strong>: fase, elementi e connessioni.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Lo stesso blueprint, un primo clic diverso</h2>

<p>I profili seguono la bozza Value and Differentiation del progetto. Ogni riquadro indica che cosa la persona si sta realmente chiedendo, quali artefatti aprire per primi, una breve routine e che cosa può affermare in seguito.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Leader aziendale &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">«Stiamo ottenendo controllo e ritorno da ciò che spendiamo nello sviluppo con l'AI?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Da aprire per primi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Report di production readiness</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Documenti dei requisiti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fasi della roadmap</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Controllare il punteggio e il voto di readiness di ogni release candidate.</li>
<li>Leggere il Concept Summary dei programmi che si sponsorizzano.</li>
<li>Chiedere le fasi della roadmap prima del budget, non dopo.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Risultato:</strong> Un unico registro governato tra team, fornitori e agenti; conoscenza che resta in azienda; evidenze pronte quando auditor o clienti le chiedono.</p>
<p class="text-xs italic text-gray-500 mt-2">«Scalare lo sviluppo con l'AI senza perdere il controllo di ciò che viene costruito.»</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Business manager &middot; Product owner, BA, delivery manager</div>
<p class="italic text-sm text-gray-600 mb-4">«Ciò che viene rilasciato corrisponderà a ciò che abbiamo approvato?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Da aprire per primi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Requisiti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Flussi di business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Regole di business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Design UI</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Approvare i requisiti e deselezionare ciò che è fuori ambito.</li>
<li>Percorrere i flussi principali ed esplorare l'anteprima della UI insieme agli stakeholder.</li>
<li>Rivedere la gravità e il comportamento in caso di violazione di ogni regola, poi approvare il piano di build per fase.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Risultato:</strong> Ciò che viene rilasciato corrisponde a ciò che è stato approvato, con meno sorprese dell'ultimo minuto e un filo tracciabile dalla regola al codice.</p>
<p class="text-xs italic text-gray-500 mt-2">«Approvi l'intento. Sappia che è stato realizzato.»</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Architetto &middot; Tech lead</div>
<p class="italic text-sm text-gray-600 mb-4">«Come mantengo intatto il design quando dieci agenti scrivono codice?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Da aprire per primi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architettura tecnica</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Oggetti dati</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Mappe di integrazione</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Mappa dei concept</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Rivedere l'architettura per livello e l'ERD prima che inizi lo sviluppo.</li>
<li>Collegare gli agenti del team tramite MCP, così leggono gli stessi contratti.</li>
<li>Verificare l'impatto nel blueprint prima di approvare una modifica; eseguire l'hardening prima di ogni rilascio.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Risultato:</strong> Un'architettura applicata e non soltanto documentata, e un refactoring e una modernizzazione dei sistemi legacy più sicuri.</p>
<p class="text-xs italic text-gray-500 mt-2">«La sua architettura, applicata da ogni agente.»</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Sviluppatore</div>
<p class="italic text-sm text-gray-600 mb-4">«Perché devo rispiegare questo prodotto a ogni agente?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Da aprire per primi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Mappa dei concept e riepiloghi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Oggetti dati</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Regole di business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Design UI</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Collegare Claude Code, Cursor o Codex al progetto una sola volta.</li>
<li>Chiedere all'agente di recuperare concept, schema e regole prima di scrivere codice.</li>
<li>Su un repository ereditato, leggere prima i riepiloghi dei blocchi e i flussi.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Risultato:</strong> Meno prompt ripetuti e meno rifacimenti, agenti che smettono di inventare schemi e un onboarding su codice sconosciuto senza leggerlo riga per riga.</p>
<p class="text-xs italic text-gray-500 mt-2">«Basta rispiegare il prodotto a ogni agente.»</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Sicurezza &middot; Rischio e compliance</div>
<p class="italic text-sm text-gray-600 mb-4">«Che cosa doveva fare questo sistema e posso dimostrare che lo fa?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Da aprire per primi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Flussi di business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Regole di business</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ruoli e permessi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Report di readiness</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Ricavare i casi di test dai percorsi di errore dei flussi e dalle violazioni delle regole.</li>
<li>Testare gli accessi un ruolo alla volta rispetto alla matrice dei permessi.</li>
<li>Usare DFD, diagrammi di sicurezza e il report di hardening come evidenze di revisione.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Risultato:</strong> Documentazione, flussi di dati e regole collegate per codice che non hanno scritto, e risultati ordinati per gravità.</p>
<p class="text-xs italic text-gray-500 mt-2">«Riveda il sistema, non solo il diff.»</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Partner di consulenza e delivery</div>
<p class="italic text-sm text-gray-600 mb-4">«Come consegno un risultato governato e lo passo in modo pulito?»</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Da aprire per primi:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Architettura funzionale</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Documenti dei requisiti</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Piano di build</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Mappare il sistema esistente del cliente nella prima settimana.</li>
<li>Concordare ambito e fasi sul blueprint, non sulle slide.</li>
<li>Consegnare, insieme al codice, il blueprint e le specifiche ricostruite.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Risultato:</strong> Un metodo di delivery ripetibile che possono vendere come risultato, con la conoscenza trasferita in modo pulito al cliente.</p>
<p class="text-xs italic text-gray-500 mt-2">«Comprendere, codificare, costruire, governare.»</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tre progetti, dall'inizio alla fine</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Dall'intento</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Pianificatore pensionistico basato su AI</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Un paragrafo: un'app di pianificazione pensionistica personale che consiglia come un banchiere d'investimento professionista. Dopo una discovery completa e un'unica approvazione, ThinkBrain ha prodotto il blueprint seguente.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">blocchi</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">oggetti dati</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">flussi</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">regole</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">integrazioni</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ruoli</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 schermate, dal Login allo Scenario Modeling e alla Admin Console, in tre fasi della roadmap. Gli agenti hanno completato un piano di 22 passaggi fino al lancio.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Da codice esistente</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Un'API Spring Boot pubblica per animali, ordini e utenti, importata da GitHub (26 file). Nessuno aveva scritto un documento di design; Think4Ever ne ha recuperato uno.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">schermate</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">flussi</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">regole</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">oggetti</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ruoli</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">moduli</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Regole come «Lo username è univoco» e «Il token di sessione scade dopo 1 ora» recuperate direttamente in linguaggio naturale per essere confermate.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">App di messaggistica Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Un frontend di messaggistica React creato con Lovable. Sembrava finito. La revisione di readiness ha detto il contrario.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">readiness</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">voto</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">file</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">falliti</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">avvisi</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">superati</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">L'identità era interamente fornita dal client, quindi chiunque poteva impersonare chiunque. Affidato direttamente a un agente tramite Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Project Structure Map che si compone per dominio durante l'analisi del codice" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Mappa della struttura</strong> che si compone per dominio mentre Petstore viene analizzato.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Riepilogo in linguaggio semplice di una schermata: dove si colloca e chi la usa" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Riepilogo del blocco</strong>: che cosa si può fare qui, chi lo usa, aspetti da sapere.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Oggetti dati Pet, User, Order, Category e Tag con le relazioni" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Oggetti dati</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Galleria Technical Diagrams con schede di diagrammi di stack, sicurezza, infrastruttura, ERD, DFD e altri" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Galleria dei diagrammi tecnici</strong> (modalità Dev).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Che cosa cambia quando gli artefatti di design sono vivi</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Momento</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Senza un living blueprint</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Con gli artefatti di Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Kick-off</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Requisiti in slide e ticket, interpretati in modo diverso da ogni team</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Obiettivi, ruoli, epic e storie approvati da cui deriva ogni artefatto successivo</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Revisione del design</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Un diagramma disegnato una volta, obsoleto allo sprint successivo</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Concept, flussi, dati e schermate generati insieme e mantenuti collegati</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Sessione con l'agente</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">La prima parte di ogni sessione spesa a descrivere di nuovo il modello dati e le regole</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">L'agente recupera schema, regole e schermate tramite MCP e costruisce rispetto a essi</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Test</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Casi di test ricavati a ritroso dal codice scritto</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Casi di test ricavati dai flussi approvati e dai percorsi di violazione delle regole</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Rilascio</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Decisione go/no-go basata sulla fiducia</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Punteggio di readiness, voto e risultati ordinati, con le correzioni affidate agli agenti</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Modifiche e onboarding</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Leggere il codice, chiedere a chi è rimasto</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Leggere riepiloghi e flussi, verificare l'impatto nel blueprint, rieseguire la scansione per restare allineati</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Fonti e note</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Descrizioni degli artefatti:</strong> documentazione di think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Introduzione a Designer</a>), il manuale utente di Think4Ever v1.1 e le guide pratiche <a href="/it/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Creare un'applicazione a partire dall'intento</a>, <a href="/it/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Trasformare il codice esistente in un living blueprint</a> e <a href="/it/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Progettare in Think, programmare in Claude</a>.</li>
<li><strong>Esempi e conteggi:</strong> Tratti da quelle guide, dal white paper su Production Hardening (Natter) e dal white paper <em>Una specifica, ogni agente</em> (sessione Claude Code). L'esempio del rimborso a 24 contro 48 ore proviene dalla pagina «How it works» di think4ever.com.</li>
<li><strong>Profili, risultati e messaggi:</strong> Provengono dalla bozza Value and Differentiation del progetto. Le routine dei profili e la mappa delle fasi sono raccomandazioni scritte per questa guida, non comportamenti automatici del prodotto.</li>
<li><strong>Schermate:</strong> Le schermate dei diagrammi tecnici e dei documenti dei requisiti provengono dal manuale utente e mostrano la precedente interfaccia in modalità Dev.</li>
</ul>
</section>

</div>
