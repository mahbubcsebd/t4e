---
title: "Spec Drift: η σιωπηλή αποτυχία του agentic coding"
description: "Το πλαίσιο δεν είναι συμμόρφωση: γιατί οι πράκτορες κώδικα χρειάζονται τον σχεδιασμό ως harness και πώς το Gap Analysis επαναφέρει τον κώδικα σε όσα σκοπεύατε."
date: "23 Νοεμβρίου 2026"
readTime: "6 λεπτά ανάγνωσης"
category: "Προϊόν"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Το να δώσετε σε έναν πράκτορα κώδικα λεπτομερές πλαίσιο, ακόμη και ένα πλήρες σχέδιο, δεν σημαίνει ότι θα χτίσει την εφαρμογή που είχατε στο μυαλό σας. Θα χτίσει κάτι που τρέχει, αποκλίνοντας αθόρυβα από την προδιαγραφή. Το ονομάζουμε spec drift και ο πράκτορας δεν είναι αυτός που θα σας το πει.</p>
<p class="mt-4">Χτίσαμε το Gap Analysis του think4ever, το νεότερο χαρακτηριστικό μας, για να το εντοπίζει. Δείτε τι βρήκε σε ένα πραγματικό έργο.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Τι βρήκαμε</h2>
<p>Συνδέσαμε ένα πραγματικό έργο πελάτη με το Claude Code μέσω του Think MCP server. Ολόκληρο το σχέδιο ήταν διαθέσιμο για να το διαβάσει ο πράκτορας: πάνω από 100 οθόνες, 34 επιχειρησιακές ροές, 92 επιχειρησιακοί κανόνες, 26 ρόλοι και 126 αντικείμενα δεδομένων. Το Claude Code το διάβασε και έχτισε την εφαρμογή, φάση προς φάση.</p>
<p class="mt-4">Στη συνέχεια μετρήσαμε τον κώδικα με βάση το σχέδιο. Η πρώτη ανάλυση μιας φάσης βρήκε το 72% του σχεδίου στον κώδικα. Η πρώτη ανάλυση της επόμενης φάσης βρήκε το 8%.</p>
<p class="mt-4">Αυτό δεν οφειλόταν σε αδύναμο prompt ή σε ελλιπή προδιαγραφή. Ο πράκτορας είχε τα πάντα. Τα κενά είναι από εκείνα που φαίνονται ολοκληρωμένα και δεν είναι:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ελλείπουσες οθόνες και πεδία, ενώ οι κύριες οθόνες λειτουργούσαν.</li>
<li>Ροές που σταματούσαν στην ιδανική διαδρομή, με εξαιρέσεις, εγκρίσεις και μεταγενέστερα βήματα που δεν χτίστηκαν ποτέ.</li>
<li>Επιχειρησιακοί κανόνες που δεν εφαρμόζονταν, παρότι ήταν στο σχέδιο που διάβασε ο πράκτορας.</li>
<li>Συναρτήσεις με σωστά ονόματα και κενά σώματα, που φαίνονται τελειωμένες σε μια περίληψη.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Γιατί συμβαίνει</h2>
<p>Αυτό δεν είναι ελάττωμα ενός εργαλείου. Έτσι λειτουργούν οι σημερινοί πράκτορες κώδικα:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Βελτιστοποιούν για το «τρέχει».</strong> Οι compilers, οι δοκιμές και ο browser λένε στον πράκτορα ότι ο κώδικας λειτουργεί. Τίποτα δεν του λέει ότι ο κώδικας είναι πλήρης.</li>
<li><strong>Το πλαίσιο αποκλίνει, άρα αποκλίνει και ο κώδικας από την προδιαγραφή.</strong> Ένα πραγματικό σχέδιο είναι μεγάλο. Σε μια μακρά συνεδρία, μέρη του βγαίνουν από τη μνήμη εργασίας του πράκτορα και εύλογες υποθέσεις γεμίζουν τα κενά. Η απόκλιση πλαισίου είναι η αιτία· το spec drift το αποτέλεσμα.</li>
<li><strong>Το «ολοκληρώθηκε» δηλώνεται από τον ίδιο.</strong> Ο πράκτορας αποφασίζει πότε θα σταματήσει και βαθμολογεί τη δική του δουλειά.</li>
</ul>
<p class="mt-4">Η ταχύτητα και το πλαίσιο δεν είναι συμμόρφωση. Το spec drift είναι σιωπηλό: χωρίς ανεξάρτητο έλεγχο με βάση το σχέδιο, το χάσμα ανάμεσα στο «τρέχει» και στο «είναι αυτό που σκοπεύαμε» μένει αόρατο μέχρι να το βρουν οι χρήστες.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ο σχεδιασμός είναι το harness</h2>
<p>Αυτό είναι το ισχυρότερο επιχείρημα για να σχεδιάζουμε πρώτα. Χωρίς σχέδιο, το agentic coding είναι ad hoc: ο πράκτορας επινοεί οθόνες, δεδομένα και ροές στην πορεία και κανείς δεν μπορεί να πει τι λείπει, επειδή τίποτα δεν ορίζει τι θα έπρεπε να υπάρχει.</p>
<p class="mt-4">Με ένα σχέδιο στο think4ever, το «ολοκληρώθηκε» έχει ορισμό. Όμως η παράδοση του σχεδίου στον πράκτορα του δίνει μόνο πλαίσιο. Ένα harness χρειάζεται και βρόχο ανατροφοδότησης που μετρά τον κώδικα με βάση το σχέδιο και στέλνει πίσω τα κενά. Αυτό προσθέτει το Gap Analysis.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Παρουσιάζουμε το Gap Analysis του think4ever</h2>
<p>Το Gap Analysis είναι το νεότερο χαρακτηριστικό του think4ever. Δείχνει τι έχει χτιστεί και τι λείπει ακόμη: συγκρίνει το σχέδιό σας στο think4ever με τον κώδικα του έργου σας και βάζει ποσοστό σε κάθε μέρος του.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Κάθε μέρος του σχεδίου βαθμολογείται:</strong> οθόνες έως και κάθε πεδίο και κουμπί, επιχειρησιακές ροές βήμα προς βήμα, αντικείμενα δεδομένων, επιχειρησιακοί κανόνες, endpoints API, ρόλοι και άλλα. Το κόκκινο σημαίνει ότι λείπει ως επί το πλείστον, το πορτοκαλί ότι έχει χτιστεί εν μέρει, το πράσινο ότι έχει χτιστεί.</li>
<li><strong>Κάθε βαθμολογία έχει αιτιολόγηση:</strong> τι βρέθηκε, τι λείπει και ο ίδιος ο κώδικας, με το κενό επισημασμένο.</li>
<li><strong>Τα ευρήματα γίνονται εργασίες:</strong> το «Create tasks from the findings» βάζει κάθε κενό στον πίνακα εργασιών, με υποεργασία για κάθε ελλείπον σημείο.</li>
<li><strong>Λειτουργεί από τον πράκτορα κώδικά σας:</strong> το Claude Code, το Cursor ή το Codex μπορούν να ξεκινήσουν ανάλυση, να διαβάσουν τα κενά και να τα διορθώσουν μέσω MCP, π.χ. «Κλείσε τα κενά αυτής της εργασίας και έλεγξέ την ξανά».</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ο κλειστός βρόχος</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Σχεδιασμός &rarr; Κατασκευή &rarr; Επαναφορά του κώδικα &rarr; Gap Analysis &rarr; Εργασίες &rarr; Διόρθωση &rarr; Νέος έλεγχος</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Σχεδιάστε στο think4ever:</strong> έννοια, ροές, δεδομένα, κανόνες και οθόνες UI.</li>
<li><strong>Χτίστε</strong> με το Claude Code μέσω MCP ή με Cursor, Codex ή τους πράκτορες του think4ever.</li>
<li><strong>Επαναφέρετε τον κώδικα</strong> στο think4ever και εκτελέστε Gap Analysis με βάση το σχέδιο.</li>
<li><strong>Δημιουργήστε τη λίστα εργασιών</strong> από τα ευρήματα.</li>
<li><strong>Δώστε τις εργασίες στο Claude Code</strong> για διόρθωση και μετά επαναφέρετε τον διορθωμένο κώδικα.</li>
<li><strong>Ελέγξτε ξανά</strong> και επαναλάβετε μέχρι να γίνουν πράσινα τα σημεία που μετράνε.</li>
</ol>
<p class="mt-4">Ο πράκτορας κώδικα κάνει τη δουλειά. Το σχέδιο αποφασίζει πότε τελείωσε.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Στην πράξη: ένα πραγματικό έργο μέσα από τον κύκλο</h2>
<p>Οι παρακάτω οθόνες προέρχονται από ένα πραγματικό έργο πελάτη, ένα ERP παραγωγής που σχεδιάστηκε στο think4ever και κωδικοποιήθηκε από το Claude Code μέσω MCP, καθώς περνά από αυτόν τον κύκλο. Τα στοιχεία αναγνώρισης έχουν θολωθεί.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Φάση</th><th class="py-3 px-4 font-bold border-b border-gray-200">Πρώτη ανάλυση</th><th class="py-3 px-4 font-bold border-b border-gray-200">Μετά το κλείσιμο των κενών</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Φάση 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% μία ημέρα αργότερα</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Φάση 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, μετά 95% δύο ημέρες αργότερα</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis στο think4ever: κάθε ανάλυση διατηρείται ανά ημερομηνία και φάση, με τη βαθμολογία για κάθε μέρος του σχεδίου." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Κάθε ανάλυση διατηρείται ανά ημερομηνία και φάση: η Φάση 3 πήγε από 8% σε 87% και 95% και η Φάση 2 από 72% σε 94%.</figcaption>
</figure>
<p class="mt-4">Στο 95%, καθένα από τα 90 στοιχεία της φάσης είχε χτιστεί. Κι όμως η ανάλυση εντόπισε και πάλι το σημαντικότερο: τους επιχειρησιακούς κανόνες. Η επιβεβαίωση ενός σχεδίου κοπής δεν το κλείδωνε όπως είχε σχεδιαστεί και ο κανόνας «χωρίς ανάμειξη χρωμάτων σε ένα lay» δεν είχε διαδρομή απόρριψης στον κώδικα. Αυτά είναι τα κενά που περνούν ένα demo και αποτυγχάνουν στην παραγωγή, και η αίσθηση του «ολοκληρώθηκε» του ίδιου του πράκτορα δεν τα επισήμανε.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Το αποτέλεσμα Gap Analysis 95%: 90 στοιχεία ελέγχθηκαν, με τα υπόλοιπα κενά κανόνων να επισημαίνονται στη σύνοψη." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Η ανάλυση του 95%: 90 στοιχεία ελέγχθηκαν με βάση πάνω από 1.100 αρχεία, με τα υπόλοιπα κενά κανόνων να επισημαίνονται στη σύνοψη.</figcaption>
</figure>
<p class="mt-4">Τα 65 εναπομείναντα ανοιχτά σημεία έγιναν 65 εργασίες με 53 υποεργασίες, χωρίς να εκτελεστεί πράκτορας ή να καταναλωθούν credits. Οι εργασίες δίνονται στο Claude Code για διόρθωση, ο κώδικας επιστρέφει και το Gap Analysis τον ελέγχει ξανά.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Το παράθυρο Create tasks from the findings, που μετατρέπει 65 ανοιχτά σημεία σε 65 εργασίες με 53 υποεργασίες." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: κάθε κενό γίνεται εργασία για την ομάδα ή τον πράκτορα κώδικα.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Το συμπέρασμα</h2>
<p>Μη ζητάτε από έναν πράκτορα κώδικα να κρίνει αν έχτισε αυτό που σκοπεύατε. Δώστε του ένα σχέδιο και μετά μετρήστε τον κώδικα με βάση αυτό το σχέδιο, κάθε φορά.</p>
<p class="mt-4">Οι πράκτορες κώδικα είναι γρήγοροι και ικανοί και ένα σχέδιο μέσω MCP τους κάνει πολύ καλύτερους. Όμως ακόμη και με πλήρες πλαίσιο, δεν παράγουν αξιόπιστα την προβλεπόμενη εφαρμογή. Ο σχεδιασμός ορίζει τι σημαίνει «ολοκληρώθηκε». Το Gap Analysis το μετρά, μετατρέπει τα κενά σε εργασίες και κλείνει τον βρόχο μέχρι ο κώδικας να συμμορφωθεί με το σχέδιο.</p>
<p class="mt-4">Δοκιμάστε το Gap Analysis του think4ever στο δικό σας έργο: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Μάθετε περισσότερα</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Τεκμηρίωση Gap Analysis</a>: πώς να εκτελέσετε μια ανάλυση, να διαβάσετε τα αποτελέσματα και να κλείσετε τα κενά</li>
<li><a href="/el/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Οδηγός: Σχεδιάστε στο Think, κωδικοποιήστε στο Claude</a>: συνδέστε το Claude Code με τον σχεδιασμό σας στο think4ever μέσω MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP με Claude Code</a>: ρύθμιση και εργαλεία</li>
<li><a href="/el/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">White paper: Think Design, επανασχεδιάζοντας το AI coding harness</a>: γιατί ο σχεδιασμός είναι το harness</li>
<li><a href="/el/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Ανάπτυξη με πράκτορες και προτεραιότητα στην αρχιτεκτονική με το think4ever</a></li>
<li><a href="/el/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Αξιοποιήστε το σχέδιο στην πράξη</a>: χρήση των artifacts σχεδιασμού του think4ever σε όλο τον SDLC</li>
</ul>
</section>
</div>
