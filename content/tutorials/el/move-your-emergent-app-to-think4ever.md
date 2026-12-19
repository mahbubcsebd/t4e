---
title: "Οδηγός: Μεταφέρετε την εφαρμογή σας από το Emergent στο Think4Ever και δημιουργήστε αναφορά Production Hardening"
seoTitle: "Μεταφορά της εφαρμογής σας από το Emergent στο Think4Ever: Production Hardening"
date: '2026-12-09'
description: "Φέρτε στο Think4Ever μια εφαρμογή που χτίστηκε με το Emergent. Συνδέστε τη δική σας βάση δεδομένων MongoDB, δημοσιεύστε με HTTPS και εκτελέστε μια αξιολόγηση Production Hardening πριν φτάσουν πραγματικοί χρήστες."
author: 'Sunil'
category: "Μετάβαση"
readTime: "11 λεπτά ανάγνωσης"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Επισκόπηση</h2>

<p class="mt-4">Μπορείτε πλέον να φέρετε στο Think4Ever μια εφαρμογή που χτίσατε με το Emergent. Είναι μια web εφαρμογή με δικό της διακομιστή και βάση δεδομένων MongoDB. <strong>Φέρνετε τον κώδικα, δίνετε τη διεύθυνση μιας δικής σας βάσης δεδομένων και πατάτε Publish.</strong> Περίπου ένα λεπτό αργότερα η εφαρμογή είναι online στη δική της διεύθυνση, με τις σελίδες και τον διακομιστή της μαζί, και από εκεί και πέρα την αλλάζετε εδώ.</p>

<p class="mt-4">Αυτός ο οδηγός ακολουθεί ένα παράδειγμα: έναν πίνακα εργασιών για μια ομάδα.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Τι χρειάζεστε:</strong> τον κώδικα της εφαρμογής σας σε αποθετήριο GitHub (το Emergent τον αποθηκεύει εκεί) και μια δική σας βάση δεδομένων MongoDB. Μια δωρεάν στο MongoDB Atlas αρκεί.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Τι κάνει μόνο του το Think4Ever</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Αναγνωρίζει ότι η εφαρμογή φτιάχτηκε με το Emergent, με το web μέρος και το μέρος διακομιστή της.</li>
<li>Βρίσκει ποια πακέτα χρησιμοποιεί πραγματικά το μέρος του διακομιστή και εγκαθιστά αυτά.</li>
<li>Εκτελεί το μέρος του διακομιστή στην ίδια διεύθυνση με τις σελίδες, όπως έτρεχε στο Emergent.</li>
<li>Επιλέγει το όνομα της βάσης δεδομένων και δημιουργεί το μυστικό με το οποίο η εφαρμογή υπογράφει τη σύνδεσή της.</li>
<li>Ελέγχει τη διεύθυνση της βάσης δεδομένων σας προτού χτιστεί οτιδήποτε.</li>
<li>Χτίζει την εφαρμογή, της δίνει διεύθυνση με HTTPS και την ανεβάζει online.</li>
<li>Ρωτά τη δημοσιευμένη εφαρμογή αν ξεκίνησε το μέρος του διακομιστή της και αν η βάση δεδομένων απαντά, και σας ενημερώνει.</li>
</ul>

<p class="mt-4">Εγγραφείτε στο Think4Ever στο <a href="/el/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> προτού ξεκινήσετε.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Τι μεταφέρεται και τι μένει</h2>

<p class="mt-4">Ορισμένα μέρη της εφαρμογής σας μεταφέρονται μαζί με τον κώδικα. Άλλα μένουν στο Emergent και τα αντικαθιστάτε με κάτι δικό σας.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Μέρος της εφαρμογής σας</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Μετά τη μεταφορά</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ο κώδικας της εφαρμογής, web μέρος και μέρος διακομιστή</td>
<td class="py-3 px-4 text-gray-800">Στο έργο σας στο Think4Ever. Από τώρα τον αλλάζετε εδώ.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Η βάση δεδομένων</td>
<td class="py-3 px-4 text-gray-800">Μια δική σας βάση δεδομένων MongoDB. Η εφαρμογή στήνει εκεί μόνη της ό,τι χρειάζεται.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Εγγραφές και αρχεία που έχουν ανέβει και βρίσκονται στο Emergent</td>
<td class="py-3 px-4 text-gray-800">Μένουν εκεί: το Emergent δεν επιτρέπει πρόσβαση στη βάση δεδομένων του από έξω. Η νέα βάση δεδομένων ξεκινά άδεια.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Το κλειδί AI του Emergent</td>
<td class="py-3 px-4 text-gray-800">Λειτουργεί μόνο μέσα στο Emergent. Εισάγετε ένα δικό σας κλειδί από την υπηρεσία AI που χρησιμοποιεί η εφαρμογή σας· το παράθυρο λέει ποια.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Σύνδεση μέσω της δικής σελίδας του Emergent</td>
<td class="py-3 px-4 text-gray-800">Αυτή η σελίδα ανήκει στο Emergent και δεν μεταφέρεται. Ζητήστε από τον πράκτορα εδώ να προσθέσει δική σας σύνδεση.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Βήμα 1: Βγάλτε τον κώδικα από το Emergent</h2>

<p class="mt-4">Το Emergent παραδίδει ολόκληρο το έργο μέσω GitHub. Το κάνετε μία φορά.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Στο Emergent ανοίξτε το έργο σας. Πατήστε το κουμπί <strong>+</strong> κάτω αριστερά στο πλαίσιο μηνυμάτων και επιλέξτε <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Το μενού + στο Emergent με το Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Επιτρέψτε στο Emergent να χρησιμοποιήσει τον λογαριασμό σας στο GitHub, επιλέξτε ή δημιουργήστε ένα αποθετήριο και πατήστε <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Το αποθετήριο βρίσκεται πλέον στον λογαριασμό σας στο GitHub. Χρειάζεστε τη διεύθυνσή του στο βήμα 3. Αν προτιμάτε αρχείο, ανοίξτε το αποθετήριο στο GitHub και επιλέξτε <strong>Code</strong> και μετά <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p>Το <strong>Save to GitHub</strong> ανήκει στα επί πληρωμή πλάνα του Emergent. Στο δωρεάν πλάνο το Emergent δείχνει τα αρχεία αλλά δεν τα παραδίδει.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Βήμα 2: Αποκτήστε μια βάση δεδομένων</h2>

<p class="mt-4">Μέσα στο Emergent, η βάση δεδομένων της εφαρμογής σας τηρείται από το Emergent. Εδώ η εφαρμογή χρησιμοποιεί μια βάση MongoDB που είναι δική σας. Αν έχετε ήδη μία, πάρτε τη συμβολοσειρά σύνδεσής της και πηγαίνετε στο βήμα 3. Αν όχι, μια δωρεάν παίρνει λίγα λεπτά:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Στο <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> δημιουργήστε λογαριασμό και ένα cluster και επιλέξτε <strong>Free</strong>. Το MongoDB Atlas δημιουργεί έναν χρήστη βάσης δεδομένων για εσάς και δείχνει τον κωδικό του μία φορά: κρατήστε τον.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Ανοίξτε το <strong>Network Access</strong>, πατήστε <strong>Add IP Address</strong>, εισαγάγετε <code>0.0.0.0/0</code> και πατήστε <strong>Confirm</strong>. Η εφαρμογή σας τρέχει σε host που δεν έχει σταθερές διευθύνσεις, οπότε η βάση δεδομένων πρέπει να δέχεται συνδέσεις από παντού· το όνομα χρήστη και ο κωδικός είναι αυτά που την προστατεύουν.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry στο MongoDB Atlas με 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Ανοίξτε το cluster σας, πατήστε <strong>Connect</strong>, επιλέξτε <strong>Drivers</strong> και αντιγράψτε τη συμβολοσειρά σύνδεσης. Βάλτε τον κωδικό του χρήστη της βάσης στη θέση του <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Σύνδεση με το cluster μέσω της συμβολοσειράς σύνδεσης Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Βήμα 3: Φέρτε τον κώδικα στο Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Στο Think4Ever πατήστε <strong>Create New Project</strong>. Στην πρώτη οθόνη επιλέξτε <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Επιλέξτε Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Επιλέξτε από πού προέρχεται ο κώδικας: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> για ιδιωτικό ή <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Επιλέξτε από πού προέρχεται ο κώδικας" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Επικολλήστε τη διεύθυνση του αποθετηρίου ή επιλέξτε το ZIP και πατήστε <strong>Import</strong>. Η εισαγωγή παίρνει λίγα δευτερόλεπτα.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Ανεβάστε το έργο σας ως ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Βήμα 4: Δημοσιεύστε</h2>

<p class="mt-4">Όταν μπει ο κώδικας, το παράθυρο <strong>Publish App</strong> ανοίγει μόνο του. Η πρώτη γραμμή λέει τι βρήκε: μια εφαρμογή React με διακομιστή Python, φτιαγμένη με το Emergent, με MongoDB. Από κάτω το παράθυρο λέει τι δεν έρχεται μαζί. Ζητά ένα πράγμα.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Το παράθυρο Publish App πριν εισαχθεί η συμβολοσειρά σύνδεσης" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Επιλέξτε τη διεύθυνση. Ένα όνομα είναι ήδη συμπληρωμένο· αλλάξτε το αν θέλετε. Η γραμμή κάτω από το πεδίο λέει αμέσως αν η διεύθυνση είναι ελεύθερη.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Επικολλήστε τη συμβολοσειρά σύνδεσης του βήματος 2 στο <strong>MongoDB connection string</strong>. Πηγαίνει κατευθείαν στο μέρος όπου τρέχει η εφαρμογή σας· το Think4Ever δεν την κρατά.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Πατήστε <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Το παράθυρο Publish App με εισαγμένη τη συμβολοσειρά σύνδεσης" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Η συμβολοσειρά σύνδεσης ελέγχεται προτού χτιστεί οτιδήποτε. Αν υπάρχει ακόμη μέσα της το placeholder του κωδικού ή είναι η διεύθυνση που χρησιμοποιούσε το Emergent μέσα στο δικό του μηχάνημα, το παράθυρο το λέει αμέσως και δεν δημοσιεύεται τίποτα.</p>

<p class="mt-4">Το παράθυρο δείχνει κάθε βήμα. Παίρνει περίπου ένα λεπτό. Μπορείτε να κλείσετε το παράθυρο· η δημοσίευση συνεχίζεται.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Πρόοδος δημοσίευσης: προετοιμασία, ανάγνωση, αποστολή, χτίσιμο, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Βήμα 5: Η εφαρμογή σας είναι online</h2>

<p class="mt-4">Το παράθυρο δείχνει τη διεύθυνση. Από κάτω το Think4Ever λέει τι βρήκε όταν ρώτησε τη δημοσιευμένη εφαρμογή: το μέρος του διακομιστή απαντά και η βάση δεδομένων του επίσης.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Η εφαρμογή είναι online και ο διακομιστής και η βάση δεδομένων της απαντούν" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Αν η βάση δεδομένων δεν απαντά, το ίδιο σημείο λέει γιατί και τι να αλλάξετε, συνήθως τον κανόνα του βήματος 2 στο <strong>Network Access</strong> ή τον κωδικό στη συμβολοσειρά σύνδεσης.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Ο πίνακας εργασιών στη νέα του διεύθυνση" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Η εφαρμογή στη νέα της διεύθυνση.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Βήμα 6: Αλλάξτε την εφαρμογή</h2>

<p class="mt-4">Πατήστε το κουμπί <strong>Dev Mode</strong>. Τα αρχεία της εφαρμογής σας είναι δεξιά, η συνομιλία με τον πράκτορα developer αριστερά και στο πάνω μέρος της σελίδας φαίνεται πού είναι online η εφαρμογή.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode με τη συνομιλία του πράκτορα developer και τα αρχεία της εφαρμογής" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ζητήστε μια αλλαγή με δικά σας λόγια, όπως στο Emergent. Πείτε την αλλαγή και ότι τη θέλετε online, σε ένα μήνυμα:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a priority to tasks: Low, Normal or High. Choose it when adding a task (Normal by default), save it with the task and show it next to the owner in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">Ο πράκτορας δείχνει πρώτα τι θα κάνει. <strong>Τίποτα δεν αλλάζει μέχρι να πατήσετε Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Το σχέδιο του πράκτορα, με Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Έπειτα αλλάζει τον κώδικα και ενημερώνει τη ζωντανή εφαρμογή. Αυτή η αλλαγή άγγιξε και τα δύο μέρη της εφαρμογής: το μέρος του διακομιστή κρατά πλέον την προτεραιότητα με κάθε εργασία και το web μέρος τη ζητά και τη δείχνει. Σε αυτό το παράδειγμα πήρε περίπου δύο λεπτά.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Ο πράκτορας αναφέρει τις αλλαγές στο μέρος του διακομιστή και στο web μέρος" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Ο πίνακας εργασιών με το νέο πεδίο προτεραιότητας" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Η εφαρμογή στη διεύθυνσή της, με την αλλαγή.</figcaption>
</figure>

<p class="mt-4">Αν ζητήσετε μια αλλαγή χωρίς να ζητήσετε να τεθεί online, ο πράκτορας αλλάζει μόνο τον κώδικα. Βάλτε την online αργότερα με το <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Βήμα 7: Δοκιμάστε την εφαρμογή</h2>

<p class="mt-4">Ρωτήστε στην ίδια συνομιλία:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with the title "Call the supplier", owner "Anna", any due date and priority High. Check that it appears in the list with its priority, then mark it done and check that it is counted under Done.</p>
</blockquote>

<p class="mt-4">Ο πράκτορας δοκιμών ανοίγει τη δημοσιευμένη εφαρμογή σας σε δικό του πρόγραμμα περιήγησης, την περνά με κλικ όπως θα έκανε ένας άνθρωπος και αναφέρει τι λειτουργεί και τι όχι. Ένα πρόβλημα που βρίσκει αποθηκεύεται ως ζήτημα που μπορείτε να δώσετε στον πράκτορα developer.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Ο πράκτορας δοκιμών περνά με κλικ τη ζωντανή εφαρμογή και αναφέρει το αποτέλεσμα" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ο ελεγκτής δουλεύει στην εφαρμογή που είναι online, οπότε δημοσιεύστε μια αλλαγή προτού ζητήσετε τη δοκιμή της.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Βήμα 8: Εκκίνηση, διακοπή και ενημέρωση</h2>

<p class="mt-4">Όλα βρίσκονται σε ένα παράθυρο, το <strong>Publish App</strong>. Στο Dev Mode βρίσκεται στο μενού <strong>Run</strong>· στο Design Mode βρίσκεται στο <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Θέλετε να</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Κάντε αυτό</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ξεκινήσετε την εφαρμογή (να τη βάλετε online)</td>
<td class="py-3 px-4 text-gray-800">Πατήστε <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Βάλετε online μια αλλαγή του κώδικα</td>
<td class="py-3 px-4 text-gray-800">Πατήστε <strong>Update the app</strong> ή ζητήστε από τον πράκτορα: «update the live app»</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Σταματήσετε την εφαρμογή</td>
<td class="py-3 px-4 text-gray-800">Πατήστε <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Την ξεκινήσετε ξανά μετά από διακοπή</td>
<td class="py-3 px-4 text-gray-800">Επικολλήστε ξανά τη συμβολοσειρά σύνδεσης και πατήστε <strong>Publish</strong>. Η διεύθυνση και το όνομα της βάσης δεδομένων απομνημονεύονται, οπότε οι εγγραφές σας είναι εκεί</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Γυρίσετε σε προηγούμενη κατάσταση των αρχείων</td>
<td class="py-3 px-4 text-gray-800">Πατήστε <strong>Versions</strong> και επιλέξτε αυτήν που θέλετε</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Δείτε γιατί δεν ολοκληρώθηκε μια ενημέρωση</td>
<td class="py-3 px-4 text-gray-800">Το παράθυρο δείχνει τον λόγο. Το <strong>Show the build log</strong> ανοίγει ολόκληρο το αρχείο καταγραφής</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Χρησιμοποιήσετε δικό σας domain</td>
<td class="py-3 px-4 text-gray-800">Πληκτρολογήστε το στο <strong>Your own domain</strong> και πατήστε <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Αλλάξετε τη βάση δεδομένων ή ένα κλειδί άλλης υπηρεσίας</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, έπειτα <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Το <strong>Take offline</strong> ρωτά πρώτα. Η διεύθυνση σταματά να απαντά μέσα σε περίπου μισό λεπτό. Το έργο σας, ο κώδικάς σας και οι εγγραφές στη βάση σας δεν θίγονται.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Η επιβεβαίωση Take the app offline;" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Για να ξεκινήσετε ξανά την εφαρμογή, επικολλήστε τη συμβολοσειρά σύνδεσης και πατήστε <strong>Publish</strong>. Το Think4Ever δεν κρατά τη συμβολοσειρά σύνδεσης, οπότε τη ζητά άλλη μία φορά· η διεύθυνση απομνημονεύεται.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App αφού η εφαρμογή τέθηκε εκτός σύνδεσης" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Βήμα 9: Τι λειτουργεί διαφορετικά εδώ</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Το μέρος του διακομιστή της εφαρμογής σας λειτουργεί όσο απαντά σε ένα αίτημα. Μια εργασία που έτρεχε με δικό της χρονόμετρο ή μια ζωντανή σύνδεση που κρατούσε ανοιχτή δεν εκτελείται εδώ· το παράθυρο το λέει πριν δημοσιεύσετε όταν η εφαρμογή σας έχει κάτι τέτοιο.</li>
<li>Τα αρχεία που αποθηκεύει η εφαρμογή σας στον δίσκο του διακομιστή της είναι προσωρινά εδώ. Οι μεταφορτώσεις που πρέπει να μείνουν χρειάζονται υπηρεσία αποθήκευσης· ο πράκτορας μπορεί να προσθέσει μία.</li>
<li>Ένα κλειδί που διαβάζει το μέρος του διακομιστή κατά την εκκίνηση εμφανίζεται στο παράθυρο ως ξεχωριστό πεδίο. Εισαγάγετέ το πριν δημοσιεύσετε: χωρίς αυτό το μέρος του διακομιστή μπορεί να μην ξεκινήσει και το παράθυρο τότε κατονομάζει το κλειδί.</li>
</ul>

<p class="mt-4">Ένα μέρος διακομιστή με πολύ βαριές βιβλιοθήκες (μηχανική μάθηση, πρόγραμμα περιήγησης) μπορεί να είναι υπερβολικά μεγάλο για να τρέξει εδώ. Το παράθυρο το λέει, με το μέγεθος.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Βήμα 10: Ενισχύστε την εφαρμογή σας για παραγωγή</h2>

<p class="mt-4">Η εφαρμογή σας είναι online και την έχετε δοκιμάσει. Προτού δώσετε τη διεύθυνση σε πραγματικούς χρήστες, ελέγξτε αν ο κώδικας είναι έτοιμος γι' αυτούς. Το Emergent σας έδωσε γρήγορα μια λειτουργική εφαρμογή· το Production Hardening σας λέει τι χρειάζεται για να τρέχει με ασφάλεια και αξιοπιστία.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Τι κάνει το Production Hardening</h3>

<p class="mt-4">Εξετάζει τον κώδικά σας σε σχέση με μια λίστα ελέγχου ετοιμότητας για παραγωγή που καλύπτει εννέα πυλώνες: Security· Configuration &amp; Environment· Reliability &amp; Error Handling· Data &amp; Database· Observability· Performance &amp; Scalability· Build, Deploy &amp; Operations· Testing &amp; Quality· και Privacy &amp; Compliance. Παίρνετε πίσω τρία πράγματα:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>μια Production Readiness Score και έναν βαθμό,</li>
<li>ένα συμπέρασμα για κάθε έλεγχο, με τα τεκμήρια που βρέθηκαν στον κώδικά σας,</li>
<li>αιτήματα διόρθωσης που μπορείτε να δώσετε στον πράκτορα developer του Think4Ever ή στον δικό σας πράκτορα κώδικα.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Η αναφορά Production Hardening: βαθμολογία ετοιμότητας, εντοπισμένη τεχνολογία και οι πρώτοι έλεγχοι του πυλώνα Security" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Διαβάστε περισσότερα για την αναφορά, τους πυλώνες και τους ελέγχους της στην <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">τεκμηρίωση του Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Ξεκινήστε μια αξιολόγηση</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Στην οθόνη ένταξης του Think4Ever, επιλέξτε <strong>Production Hardening</strong>.</li>
<li>Εισαγάγετε τον ίδιο κώδικα που μεταφέρατε νωρίτερα: επικολλήστε το δημόσιο URL GitHub (μπορείτε να επιλέξετε κλάδο) ή ανεβάστε ένα ZIP. Αν το αποθετήριο που δημιούργησε για εσάς το Emergent είναι ιδιωτικό, κατεβάστε το ως ZIP από το GitHub (<strong>Code → Download ZIP</strong>) και ανεβάστε αυτό. Τα ιδιωτικά αποθετήρια πρέπει να εισάγονται ως ZIP.</li>
<li>Το Think4Ever εντοπίζει την τεχνολογική στοίβα (για αυτή την εφαρμογή, web μέρος React με διακομιστή Python και MongoDB) και αναλύει τον κώδικα για να χαρτογραφήσει τις επιχειρησιακές ροές, τους ρόλους και τα δικαιώματα και τα αντικείμενα δεδομένων. Η αξιολόγηση ξεκινά μόλις είναι έτοιμος αυτός ο χάρτης.</li>
<li>Ένας πράκτορας αξιολόγησης ανά πυλώνα περνά από τους ελέγχους του και μπορείτε να παρακολουθείτε την πρόοδο πυλώνα προς πυλώνα. Μπορείτε να κλείσετε το παράθυρο· η αξιολόγηση συνεχίζει να τρέχει.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Τι εξετάζουν οι αξιολογητές</h3>

<p class="mt-4">Κάθε αξιολογητής λαμβάνει την περίληψη της ιδέας, το τεχνολογικό προφίλ, το δέντρο αρχείων του workspace και βασικά αρχεία όπως manifests εξαρτήσεων, το Dockerfile, τις ρυθμίσεις CI, το README και τα σημεία εισόδου. Μπορεί να ζητήσει περισσότερα αρχεία, έως τρεις γύρους των οκτώ. Οι τιμές στα αρχεία <code>.env</code> αντικαθίστανται μόνο με τα ονόματα των μεταβλητών, αρχεία άνω των 400 KB δεν διαβάζονται ποτέ και ολόκληρο το αποθετήριο δεν στέλνεται ποτέ στο μοντέλο.</p>

<p class="mt-4">Η αξιολόγηση δουλεύει μόνο στο αντίγραφο του κώδικα στο workspace σας στο Think4Ever. Δεν συνδέεται ποτέ με τον υπολογιστή σας ή το αρχικό αποθετήριο. Η σύνοψη της εκτέλεσης και κάθε συμπέρασμα, με τα τεκμήρια και τη σύστασή του, αποθηκεύονται μαζί με το έργο σας.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Τα μυστικά σας μένουν εκτός της αξιολόγησης.</strong> Η συμβολοσειρά σύνδεσης MongoDB δεν αποθηκεύεται ποτέ από το Think4Ever και τυχόν κλειδιά στα αρχεία <code>.env</code> περιορίζονται στα ονόματά τους προτού σταλεί οτιδήποτε στο μοντέλο.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Διαβάστε την αναφορά</h3>

<p class="mt-4">Κάθε έλεγχος καταλήγει σε μία από τέσσερις καταστάσεις:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Κατάσταση</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Τι σημαίνει</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Ο αξιολογητής βρήκε τεκμήρια ότι ο έλεγχος πληρούται.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Πληρούται εν μέρει. Φέρει σοβαρότητα που δείχνει πόσο σύντομα πρέπει να το χειριστείτε.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Δεν πληρούται. Φέρει σοβαρότητα (προεπιλογή για τον έλεγχο, που ο αξιολογητής μπορεί να προσαρμόσει για το συγκεκριμένο εύρημα).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Ο έλεγχος δεν μπορεί να ισχύσει για τη στοίβα που εντοπίστηκε, οπότε παραλείπεται προτού τρέξει οποιοσδήποτε αξιολογητής. Ένας έλεγχος που τελειώνει χωρίς συμπέρασμα καταγράφεται ως σφάλμα και παρατίθεται επίσης εδώ.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Κάθε αποτέλεσμα εξηγεί τον συλλογισμό και παραθέτει τα ακριβή αρχεία και εύρη γραμμών στα οποία βασίζεται, ώστε να ανοίξετε τον κώδικα και να δείτε μόνοι σας το πρόβλημα. Χρησιμοποιήστε τα φίλτρα πάνω από τη λίστα ελέγχου για να δείτε μόνο ελέγχους failed, warning, passed ή not-applicable. Ξεκινήστε με τα <strong>Failed</strong>.</p>

<p class="mt-4">Η κεφαλίδα της αναφοράς συνοψίζει την εκτέλεση: βαθμολογία και βαθμό, μετρητές ανά κατάσταση, μια περίληψη σε απλή γλώσσα των πιο επειγόντων ζητημάτων, πότε ξεκίνησε η εκτέλεση και πόσο διήρκεσε, την εντοπισμένη στοίβα, τον αριθμό των αρχείων που σαρώθηκαν και το μοντέλο και τον αριθμό των κλήσεων μοντέλου που χρησιμοποιήθηκαν.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Πώς υπολογίζεται η βαθμολογία</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Το αποτέλεσμα στρογγυλοποιείται σε ακέραιο. Οι έλεγχοι not-applicable και οι έλεγχοι χωρίς συμπέρασμα αφήνονται εκτός, ώστε μια μικρή εφαρμογή να μην τιμωρείται για λειτουργίες που δεν έχει. Η σοβαρότητα δεν αλλάζει τη βαθμολογία· καθορίζει μόνο τη σειρά με την οποία διορθώνετε τα πράγματα. Για παράδειγμα, 25 passed, 6 warnings και 4 failed δίνουν 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Διορθώστε τα ευρήματα</h3>

<p class="mt-4">Μπορείτε να τα διορθώσετε όλα μαζί ή ένα εύρημα τη φορά:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Το <strong>Fix findings</strong> αναθέτει όλους τους αποτυχημένους ελέγχους συν τις προειδοποιήσεις κρίσιμης και υψηλής σοβαρότητας, έως 12 τη φορά.</li>
<li>Το <strong>Fix this check</strong>, δίπλα σε κάθε αποτέλεσμα, αναθέτει μόνο αυτό το εύρημα.</li>
</ul>

<p class="mt-4">Και στις δύο περιπτώσεις επιλέγετε στη συνέχεια ποιος κάνει τη διόρθωση.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Επιλογή 1: Ο πράκτορας developer του Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Ο πράκτορας διαβάζει τα αρχεία που παρατίθενται ως τεκμήρια.</li>
<li>Πριν αλλάξει οτιδήποτε, εμφανίζει ένα σχέδιο: κάθε αρχείο που θα δημιουργήσει, ενημερώσει ή διαγράψει, τι κάνει κάθε αλλαγή και ποιους ελέγχους αφορά.</li>
<li>Πατήστε <strong>Confirm &amp; Apply</strong> για να προχωρήσετε ή <strong>Reject</strong> για να απορρίψετε το σχέδιο. Τίποτα δεν αλλάζει μέχρι να επιβεβαιώσετε.</li>
</ol>

<p class="mt-4">Αυτή η επιλογή χρησιμοποιεί credits πλατφόρμας. Ο πράκτορας γράφει απευθείας στα αρχεία του workspace σας στο Think4Ever και εκτελεί στη συνέχεια τις υπάρχουσες δοκιμές ή το lint του έργου, αν υπάρχουν. Δεν ανοίγει pull request ούτε κάνει commit για εσάς· κάντε commit και push από το παράθυρο Version Control (GitHub, GitLab ή Bitbucket). Έπειτα πατήστε <strong>Update the app</strong> στο παράθυρο <strong>Publish App</strong> (ή ζητήστε από τον πράκτορα να βάλει την αλλαγή online) ώστε οι διορθώσεις να φτάσουν στη ζωντανή διεύθυνσή σας.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Επιλογή 2: Ο δικός σας πράκτορας κώδικα (MCP)</h3>

<p class="mt-4">Αντιγράψτε το αίτημα διόρθωσης στο Claude Code, το Cursor ή το Codex. Περιέχει τα ευρήματα, τα τεκμήρια, τις προτεινόμενες διορθώσεις και τις κλήσεις thinkMCP που μπορεί να χρησιμοποιήσει το εργαλείο σας για να ανακτήσει τα πλήρη αποτελέσματα και τους κανόνες βαθμολόγησης. Το εργαλείο σας επεξεργάζεται το τοπικό σας αντίγραφο του κώδικα με τη δική του συνδρομή, οπότε δεν χρησιμοποιούνται credits του Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Σημαντικό:</strong> η αξιολόγηση ελέγχει πάντα το αντίγραφο του κώδικα στο workspace σας στο Think4Ever. Αν διορθώσετε πράγματα τοπικά, εισαγάγετε ξανά τον κώδικα ή γράψτε τον πίσω μέσω του API αρχείων προτού εκτελέσετε ξανά την αξιολόγηση. Διαφορετικά η επόμενη εκτέλεση θα βαθμολογήσει τον παλιό κώδικα.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Επαληθεύστε και διατηρήστε την ενίσχυση</h3>

<p class="mt-4">Δεν υπάρχει ξεχωριστό βήμα επαλήθευσης: η επόμενη αξιολόγηση είναι η επαλήθευση. Πατήστε <strong>Run again</strong> μετά από κάθε γύρο διορθώσεων και πριν από κάθε έκδοση. Αυτό εντοπίζει οπισθοδρομήσεις, όπως ένα μυστικό που επανήλθε στον κώδικα ή έναν έλεγχο εξουσιοδότησης που αφαιρέθηκε. Οι προηγούμενες εκτελέσεις παραμένουν στο ιστορικό αξιολογήσεων ώστε να συγκρίνετε βαθμολογίες με τον χρόνο και το <strong>PDF</strong> εξάγει οποιαδήποτε αναφορά για να τη μοιραστείτε με την ομάδα ή έναν πελάτη σας.</p>

<p class="mt-4">Το Production Hardening διαβάζει τον κώδικα αλλά δεν χτίζει, δεν εκτελεί και δεν δοκιμάζει την εφαρμογή. Δύο πράγματα το συμπληρώνουν:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ο πράκτορας δοκιμών (δείτε το Δοκιμάστε την εφαρμογή) ελέγχει τη ζωντανή εφαρμογή αφού δημοσιευτούν οι διορθώσεις.</li>
<li>Μια δοκιμή διείσδυσης πριν από μια μεγάλη έκδοση, επειδή μια δοκιμή διείσδυσης επιτίθεται στην εφαρμογή που τρέχει, κάτι που μια στατική αξιολόγηση δεν μπορεί να κάνει.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Τι να προσέξετε ιδιαίτερα σε μια εφαρμογή Emergent</h3>

<p class="mt-4">Ορισμένα μέρη αυτής της μεταφοράς αξίζουν επιπλέον προσοχή όταν διαβάζετε την αναφορά:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Η βάση δεδομένων.</strong> Ο κανόνας δικτύου του MongoDB σας είναι ανοιχτός στο <code>0.0.0.0/0</code>, οπότε το όνομα χρήστη και ο κωδικός της βάσης είναι αυτά που την προστατεύουν. Αντιμετωπίστε κάθε εύρημα σχετικά με το πώς χειρίζονται η συμβολοσειρά σύνδεσης ή τα διαπιστευτήρια ως επείγον.</li>
<li><strong>Σύνδεση.</strong> Η σελίδα σύνδεσης του Emergent δεν μεταφέρθηκε με την εφαρμογή σας. Αν ζητήσατε από τον πράκτορα developer να προσθέσει δική σας, τα ευρήματα Security θα δείξουν αν οι διαδρομές και τα δεδομένα προστατεύονται πραγματικά από αυτήν.</li>
<li><strong>Μεταφορτώσεις και εργασίες παρασκηνίου.</strong> Τα αρχεία που αποθηκεύονται στον δίσκο του διακομιστή είναι προσωρινά και οι εργασίες με χρονόμετρο δεν εκτελούνται (Βήμα 9). Τα ευρήματα Reliability και Data σε αυτούς τους τομείς συνήθως σημαίνουν προσθήκη υπηρεσίας αποθήκευσης ή μετακίνηση της δουλειάς.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Καλό είναι να γνωρίζετε</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Δεν αντικαθιστά τη δική σας σάρωση ασφάλειας της πλατφόρμας. Συνεχίστε να τη χρησιμοποιείτε· το Production Hardening προσθέτει τους άλλους οκτώ πυλώνες και λειτουργεί σε κώδικα από οποιαδήποτε πηγή.</li>
<li>Η αναφορά δεν είναι πιστοποίηση SOC 2. Είναι τεκμήριο του τι ελέγχθηκε και τι βρέθηκε. Το SOC 2 είναι πιστοποίηση από ανεξάρτητο ελεγκτή. Οι έλεγχοι SEC-03, SEC-09, PRIV-01 και PRIV-02 καλύπτουν ελέγχους που εξετάζουν οι αξιολογήσεις SOC 2 και GDPR.</li>
<li>Αυτοματοποιήστε το. Ξεκινήστε μια εκτέλεση με <code>POST /v1/projects/{id}/hardening/run</code> χρησιμοποιώντας ένα access token με το scope <code>agents:submit</code> (η ανάγνωση μιας αξιολόγησης χρειάζεται <code>projects:read</code>). Τα tokens μπορούν να περιοριστούν σε συγκεκριμένα έργα. Το <code>get_hardening_checklist</code> με <code>include_instructions</code> επιστρέφει τη λίστα ελέγχου και τους κανόνες βαθμολόγησης μέσω του API ή του MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Συμβουλές και συχνές ερωτήσεις</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Μπορώ να μεταφέρω την εφαρμογή μου από το Emergent στο δωρεάν πλάνο;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Το <strong>Save to GitHub</strong> του Emergent ανήκει στα επί πληρωμή πλάνα του. Στο δωρεάν πλάνο το Emergent δείχνει τα αρχεία αλλά δεν τα παραδίδει, οπότε δεν μπορείτε να βγάλετε τον κώδικα μέσω GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Θα έρθουν μαζί οι εγγραφές και τα αρχεία που ανέβηκαν;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Όχι. Το Emergent δεν επιτρέπει πρόσβαση στη βάση δεδομένων του από έξω, οπότε οι εγγραφές και τα αρχεία που ανέβηκαν μένουν εκεί. Η νέα βάση MongoDB ξεκινά άδεια και η εφαρμογή στήνει μόνη της μέσα της ό,τι χρειάζεται.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Γιατί η βάση δεδομένων δέχεται συνδέσεις από το 0.0.0.0/0;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Η εφαρμογή σας τρέχει σε host που δεν έχει σταθερές διευθύνσεις, οπότε η βάση δεδομένων πρέπει να δέχεται συνδέσεις από παντού. Το όνομα χρήστη και ο κωδικός της βάσης είναι αυτά που την προστατεύουν.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Κρατά το Think4Ever τη συμβολοσειρά σύνδεσής μου;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Όχι. Πηγαίνει κατευθείαν στο μέρος όπου τρέχει η εφαρμογή σας. Γι' αυτό το Think4Ever τη ζητά ξανά όταν ξεκινάτε την εφαρμογή μετά από διακοπή.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Η σύνδεσή μου προερχόταν από το Emergent. Τι κάνω τώρα;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Η σελίδα σύνδεσης του Emergent ανήκει στο Emergent και δεν μεταφέρεται. Ζητήστε από τον πράκτορα developer στο Think4Ever να προσθέσει δική σας σύνδεση.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Έτοιμοι να φέρετε την εφαρμογή σας;</strong> Ξεκινήστε δωρεάν στο <a href="/el/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, επιλέξτε <strong>Analyze existing code</strong> και φέρτε το έργο σας από το Emergent.</p>
<p class="mt-6"><a href="/compare/ai-app-builders/" class="text-blue-600 hover:underline">Συγκρίνετε το Think4Ever με άλλα εργαλεία δημιουργίας εφαρμογών με AI</a></p>
</section>
