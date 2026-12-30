---
title: "Οδηγός: Μεταφέρετε την εφαρμογή σας από το Rocket.new στο Think4Ever"
seoTitle: 'Το Rocket.new κλείνει: μεταφέρετε εφαρμογή στο Think4Ever'
date: '2026-12-03'
description: "Το Rocket.new κλείνει στις 31 Δεκ 2026. Εξαγάγετε τον κώδικά σας από το Rocket.new, δημοσιεύστε τον στο Think4Ever με HTTPS, κρατήστε τα δεδομένα σας στο Supabase και μετά αλλάξτε, δοκιμάστε και εκτελέστε την εφαρμογή σας."
seoDescription: 'Το Rocket.new κλείνει στις 31 Δεκ 2026. Εξαγάγετε τον κώδικα, δημοσιεύστε στο Think4Ever με HTTPS, κρατήστε τα δεδομένα Supabase και συνεχίστε να δοκιμάζετε.'
author: 'Sunil'
category: "Μετάβαση"
readTime: "10 λεπτά ανάγνωσης"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Επισκόπηση</h2>

<p class="mt-4">Το Rocket.new κλείνει στις 31 Δεκ 2026. Έχει ζητήσει από τους χρήστες του να κατεβάσουν τον κώδικα και τα δεδομένα τους πριν από αυτή την ημερομηνία και δεν πουλά πλέον νέα πλάνα (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Μην βασίζεστε στο ότι η εφαρμογή σας θα μείνει online στο Rocket μετά τις 31 Δεκ. Αν χτίσατε μια εφαρμογή στο Rocket, χρειάζεται νέο σπίτι πριν από τότε.</p>

<p class="mt-4">Το Think4Ever παίρνει τον κώδικα που ήδη έχετε και τον ξαναβάζει online, συνήθως σε ένα με δύο λεπτά. Τίποτα δεν δημιουργείται από την αρχή: <strong>φέρνετε τον κώδικά σας, πατάτε Publish και η εφαρμογή σας τρέχει στη νέα της διεύθυνση με HTTPS</strong>. Αν η εφαρμογή σας κρατά τα δεδομένα της στο Supabase, αυτά μένουν στο δικό σας έργο Supabase και συνεχίζουν να λειτουργούν με τα ίδια δεδομένα.</p>

<p class="mt-4">Μόλις η εφαρμογή σας είναι online, συνεχίζετε να τη χτίζετε ζητώντας αλλαγές με απλά λόγια. Ο πράκτορας developer αλλάζει τον κώδικα και ενημερώνει τη ζωντανή εφαρμογή, ο πράκτορας δοκιμών την ελέγχει όπως θα έκανε ένας επισκέπτης και το Think4Ever μπορεί να μετατρέψει τον κώδικά σας σε <strong>ζωντανό σχέδιο</strong>: έναν χάρτη κάθε οθόνης, επιχειρησιακής ροής, κανόνα και αντικειμένου δεδομένων της εφαρμογής σας.</p>

<p class="mt-4">Αυτός ο οδηγός καλύπτει τρεις διαδρομές. Διαλέξτε αυτή που ταιριάζει στην εφαρμογή σας:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Διαδρομή 1: Η εφαρμογή σας στο Rocket δεν έχει βάση δεδομένων.</strong> Ένας ιστότοπος, ένα κατάστημα ή μια landing page. Φέρνετε τον κώδικα και πατάτε Publish. Δεν υπάρχει λογαριασμός για σύνδεση και τίποτα για να εισαγάγετε.</li>
<li><strong>Διαδρομή 2: Η εφαρμογή σας στο Rocket χρησιμοποιεί βάση δεδομένων Supabase.</strong> Φέρνετε τον κώδικα, συνδέετε τον λογαριασμό σας στο Supabase με ένα κλικ και πατάτε Publish. Τα δεδομένα σας δεν μετακινούνται.</li>
<li><strong>Διαδρομή 3: Δεν έχετε κώδικα να φέρετε ή θέλετε να ξεκινήσετε από την αρχή.</strong> Περιγράψτε την εφαρμογή με δικά σας λόγια. Το Think4Ever τη σχεδιάζει, την χτίζει σε Next.js και Supabase και την ανεβάζει online.</li>
</ul>

<p class="mt-4">Και οι τρεις διαδρομές καταλήγουν στο ίδιο μέρος: μια εφαρμογή που είναι online και που μπορείτε να αλλάζετε, να δοκιμάζετε, να σταματάτε και να ξεκινάτε από ένα παράθυρο. Αυτό το μέρος περιγράφεται μία φορά, μετά τις τρεις διαδρομές.</p>

<p class="mt-4"><strong>Μην περιμένετε την τελευταία εβδομάδα.</strong> Εξαγάγετε τον κώδικά σας από το Rocket τώρα, ακόμη κι αν τον μεταφέρετε αργότερα. Το Think4Ever δεν συνδέεται με το Rocket· γράψαμε αυτόν τον οδηγό για να βοηθήσουμε όσους χτίζουν στο Rocket να κρατήσουν τις εφαρμογές τους σε λειτουργία.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Πριν ξεκινήσετε: βγάλτε τον κώδικά σας από το Rocket</h2>

<p class="mt-4">Το Think4Ever εισάγει τον κώδικα της εφαρμογής σας με δύο μορφές:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Ένα ZIP</strong> που κατεβάζετε από το έργο σας στο Rocket.</li>
<li><strong>Ένα αποθετήριο GitHub</strong>, αν ενεργοποιήσατε τον συγχρονισμό GitHub στο Rocket. Λειτουργεί τόσο δημόσιο όσο και ιδιωτικό αποθετήριο.</li>
</ul>

<p class="mt-4">Χρησιμοποιήστε ένα από τα δύο πριν από τις 31 Δεκ. Αν μπορείτε, χρησιμοποιήστε τον συγχρονισμό GitHub: ένα ZIP από το Rocket μπορεί να παραλείπει μέρος της ρύθμισης της βάσης δεδομένων και το αρχείο που ανεβάζετε πρέπει να είναι .zip. Αν λείπει κάτι, το Think4Ever σας λέει τι και, όταν μπορεί να διορθωθεί, προτείνει πώς. Στο Rocket, η λήψη κώδικα και ο συγχρονισμός GitHub είναι δυνατότητες επί πληρωμή πλάνων. Αν ήσασταν στο δωρεάν πλάνο του Rocket και δεν μπορείτε να εξαγάγετε, ακολουθήστε τη <strong>Διαδρομή 3</strong> και περιγράψτε την εφαρμογή σας.</p>

<p class="mt-4">Αν η εφαρμογή σας χρησιμοποιεί Supabase, δεν εξάγετε τίποτα από τη βάση δεδομένων. Η βάση δεδομένων, οι χρήστες και τα αρχεία σας βρίσκονται ήδη στο δικό σας έργο Supabase και η εφαρμογή συνδέεται ξανά σε αυτό από το Think4Ever.</p>

<p class="mt-4">Έπειτα εγγραφείτε στο Think4Ever στο <a href="/el/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Το δωρεάν πλάνο, Think Free, δεν έχει χρέωση πλατφόρμας και περιλαμβάνει 500 credits. Κάθε έργο που κρατάτε χρησιμοποιεί 90 πιστώσεις τον μήνα. Το Think Free περιλαμβάνει ένα έργο χωρίς χρέωση.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Διαδρομή 1: Εφαρμογή Rocket χωρίς βάση δεδομένων</h2>

<p class="mt-4">Για μια εφαρμογή που δεν κρατά δεδομένα σε διακομιστή: έναν ιστότοπο, ένα κατάστημα, μια landing page. Αυτό το παράδειγμα μεταφέρει τον ιστότοπο ενός ζαχαροπλαστείου. Από την εισαγωγή μέχρι το online παίρνει λίγα λεπτά και δεν υπάρχει λογαριασμός για σύνδεση.</p>

<p class="mt-4"><strong>Τι κάνει μόνο του το Think4Ever:</strong> αναγνωρίζει την εξαγωγή από το Rocket, προτείνει μια διεύθυνση και ελέγχει ότι είναι ελεύθερη, χτίζει την εφαρμογή, της δίνει διεύθυνση με HTTPS και την ανεβάζει online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 1: Φέρτε τον κώδικα</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Επιλέξτε Analyze existing code.</strong> Πατήστε <strong>Create New Project</strong>. Στην πρώτη οθόνη επιλέξτε <strong>Analyze existing code</strong>.</li>
<li><strong>Επιλέξτε από πού προέρχεται ο κώδικας:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> ή <strong>Connect a repository</strong> για ιδιωτικό.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Επιλέξτε από πού προέρχεται ο κώδικας" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Επικολλήστε τη διεύθυνση του αποθετηρίου ή επιλέξτε το ZIP και πατήστε Import.</strong> Η εισαγωγή παίρνει λίγα δευτερόλεπτα.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Εισαγάγετε το αποθετήριο ή το ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 2: Δημοσιεύστε</h3>

<p class="mt-4">Όταν μπει ο κώδικας, το παράθυρο <strong>Publish App</strong> ανοίγει μόνο του. Ήδη ξέρει τι βρήκε: μια εφαρμογή Next.js, από το Rocket. Ένα όνομα για τη διεύθυνση είναι συμπληρωμένο· αλλάξτε το αν θέλετε. Η γραμμή κάτω από το πεδίο λέει αμέσως αν η διεύθυνση είναι ελεύθερη.</p>

<p class="mt-4">Οι <strong>Other settings</strong> προορίζονται για κλειδιά υπηρεσιών που μπορεί να χρησιμοποιεί η εφαρμογή σας, για παράδειγμα analytics. Αφήστε ένα πεδίο κενό αν η εφαρμογή σας δεν το χρησιμοποιεί. Πατήστε <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Παράθυρο Publish App με όνομα για τη διεύθυνση" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Το παράθυρο δείχνει κάθε βήμα. Παίρνει ένα με δύο λεπτά. Μπορείτε να κλείσετε το παράθυρο· η δημοσίευση συνεχίζεται.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Πρόοδος δημοσίευσης, βήμα προς βήμα" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 3: Η εφαρμογή σας είναι online</h3>

<p class="mt-4">Το παράθυρο δείχνει τη διεύθυνση. Το <strong>Open</strong> ανοίγει την εφαρμογή, το <strong>Copy</strong> αντιγράφει τη διεύθυνση.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Η εφαρμογή είναι online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Το ζαχαροπλαστείο στη νέα του διεύθυνση" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Το ζαχαροπλαστείο, μεταφερμένο από το Rocket, στη νέα του διεύθυνση.</figcaption>
</figure>

<p class="mt-4">Η εφαρμογή σας έχει μεταφερθεί. Για να την αλλάξετε, να τη δοκιμάσετε ή να τη σταματήσετε και να την ξεκινήσετε, πηγαίνετε στο <strong>Μετά τη μεταφορά</strong> παρακάτω. Αν η εφαρμογή σας χρειαστεί αργότερα να αποθηκεύει δεδομένα, για παράδειγμα μια φόρμα επικοινωνίας, ζητήστε το από τον πράκτορα developer: θα προσφέρει Supabase και από εκεί και πέρα η εφαρμογή λειτουργεί όπως στη Διαδρομή 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Διαδρομή 2: Εφαρμογή Rocket με βάση δεδομένων Supabase</h2>

<p class="mt-4">Για μια εφαρμογή χτισμένη με το Rocket που κρατά τα δεδομένα της στο Supabase. Συνεχίζει να λειτουργεί με τα ίδια δεδομένα από νέα διεύθυνση. Αυτό το παράδειγμα μεταφέρει έναν διαχειριστή εργασιών.</p>

<p class="mt-4"><strong>Τα δεδομένα σας δεν μετακινούνται.</strong> Η βάση δεδομένων, οι χρήστες και τα αρχεία σας μένουν στο δικό σας έργο Supabase. Τίποτα σε αυτό δεν αλλάζει με τη μεταφορά.</p>

<p class="mt-4"><strong>Τι κάνει μόνο του το Think4Ever:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Αναγνωρίζει την εξαγωγή από το Rocket και τι χρειάζεται η εφαρμογή.</li>
<li>Συμπληρώνει τη διεύθυνση και το κλειδί του έργου σας στο Supabase. Δεν υπάρχει τίποτα για αντιγραφή και καμία SQL για εκτέλεση.</li>
<li>Αφήνει τους πίνακες και τα δεδομένα που υπάρχουν όπως είναι.</li>
<li>Χτίζει την εφαρμογή, της δίνει διεύθυνση με HTTPS και την ανεβάζει online.</li>
<li>Αργότερα, όταν μια αλλαγή χρειάζεται νέο πίνακα ή στήλη, τη προσθέτει στο έργο σας στο Supabase κατά την ενημέρωση.</li>
</ul>

<p class="mt-4"><strong>Τι χρειάζεστε:</strong> τον κώδικα της εφαρμογής σας (το ZIP από το Rocket ή το αποθετήριό της στο GitHub) και τον λογαριασμό Supabase που ήδη χρησιμοποιεί η εφαρμογή σας. Συνδέεστε στο Supabase μία φορά.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 1: Φέρτε τον κώδικα</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Πατήστε <strong>Create New Project</strong>. Στην πρώτη οθόνη επιλέξτε <strong>Analyze existing code</strong>.</li>
<li>Επιλέξτε από πού προέρχεται ο κώδικας: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong> ή <strong>Connect a repository</strong> για ιδιωτικό.</li>
<li>Επιλέξτε το αρχείο και πατήστε <strong>Import</strong>. Η εισαγωγή παίρνει λίγα δευτερόλεπτα.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Εισαγάγετε τον κώδικα της εφαρμογής" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 2: Συνδέστε το Supabase και δημοσιεύστε</h3>

<p class="mt-4">Όταν μπει ο κώδικας, το παράθυρο <strong>Publish App</strong> ανοίγει μόνο του. Η πρώτη γραμμή λέει τι βρήκε: μια εφαρμογή Next.js, από το Rocket, με Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Επιλέξτε τη διεύθυνση.</strong> Ένα όνομα είναι ήδη συμπληρωμένο· αλλάξτε το αν θέλετε. Η γραμμή κάτω από το πεδίο λέει αμέσως αν η διεύθυνση είναι ελεύθερη.</li>
<li><strong>Πατήστε Connect Supabase.</strong> Ανοίγει ένα παράθυρο Supabase. Συνδεθείτε αν ζητηθεί, επιλέξτε τον οργανισμό σας και πατήστε <strong>Authorize</strong>. Το παράθυρο κλείνει μόνο του.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Συνδέστε το Supabase από το παράθυρο Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Επιλέξτε τον οργανισμό που έχει το έργο της εφαρμογής σας. Το Supabase δίνει πρόσβαση για έναν οργανισμό τη φορά. Αν επιλέξατε άλλον, το παράθυρο το λέει και προσφέρει <strong>Connect again</strong>.</p>

<p class="mt-4">Το παράθυρο δείχνει πλέον το έργο σας στο Supabase. Η διεύθυνσή του και το κλειδί του συμπληρώνονται για εσάς και οι πίνακες της εφαρμογής βρίσκονται στη θέση τους. Αν ο οργανισμός έχει πολλά έργα Supabase, επιλέξτε αυτό που χρησιμοποιεί η εφαρμογή.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Το έργο Supabase συνδέθηκε, οι πίνακες βρέθηκαν" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Οι <strong>Other settings</strong> προορίζονται για κλειδιά άλλων υπηρεσιών που μπορεί να χρησιμοποιεί η εφαρμογή σας. Αφήστε ένα πεδίο κενό αν η εφαρμογή σας δεν το χρησιμοποιεί.</li>
<li><strong>Πατήστε Publish.</strong> Το παράθυρο δείχνει κάθε βήμα. Παίρνει ένα με δύο λεπτά. Μπορείτε να κλείσετε το παράθυρο· η δημοσίευση συνεχίζεται.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Δημοσίευση της εφαρμογής με Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 3: Η εφαρμογή σας είναι online</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Ο διαχειριστής εργασιών είναι online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Ο διαχειριστής εργασιών στη νέα του διεύθυνση" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Ο διαχειριστής εργασιών στη νέα του διεύθυνση, με τα δεδομένα που είχε πριν.</figcaption>
</figure>

<p class="mt-4">Συνδέετε το Supabase μία φορά. Η επόμενη εφαρμογή που θα φέρετε ρωτά μόνο ποιο έργο Supabase χρησιμοποιεί.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Διαδρομή 3: Ξεκινήστε από την αρχή με μια περιγραφή</h2>

<p class="mt-4">Για όσους χτίζουν στο Rocket και δεν έχουν κώδικα να εξαγάγουν ή προτιμούν να ξαναχτίσουν καθαρά την εφαρμογή τους. Περιγράφετε την εφαρμογή· το Think4Ever τη σχεδιάζει, τη γράφει σε Next.js και Supabase, στήνει τη βάση δεδομένων της και την ανεβάζει online. Αυτό το παράδειγμα είναι μια σελίδα εγγραφών για μια εταιρική ημέρα εργαστηρίου.</p>

<p class="mt-4"><strong>Τι χρειάζεστε:</strong> έναν λογαριασμό Supabase με ένα έργο μέσα. Ένα δωρεάν αρκεί. Συνδέεστε σε αυτό μία φορά· δεν υπάρχει τίποτα για αντιγραφή από αυτό και καμία SQL για εκτέλεση.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 1: Περιγράψτε την εφαρμογή</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Πατήστε <strong>Create New Project</strong>. Στην πρώτη οθόνη επιλέξτε <strong>Design from intent</strong>.</li>
<li>Γράψτε τι πρέπει να κάνει η εφαρμογή, με δικά σας λόγια. Αν ξαναχτίζετε την εφαρμογή σας από το Rocket, περιγράψτε τι κάνει: τις σελίδες της, τι μπορούν να κάνουν οι επισκέπτες και τι αποθηκεύει.</li>
<li>Στο <strong>Where the app will run</strong> επιλέξτε <strong>Next.js + Supabase</strong> και πατήστε <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Περιγράψτε την εφαρμογή και επιλέξτε πού θα τρέχει" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Η περιγραφή που χρησιμοποιήθηκε σε αυτό το παράδειγμα:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>A sign-up app for a company workshop day. A visitor opens the page, sees the event (its name, date and place) and signs up with a form: name, email, which session they join (morning, afternoon or both) and a short note. Under the form everybody sees the list of sign-ups, newest first. A second page, Summary, shows how many people join each session and the total number of sign-ups. Nobody signs in.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 2: Απαντήστε σε μερικές ερωτήσεις</h3>

<p class="mt-4">Ο βοηθός διαβάζει την περιγραφή και ρωτά για όσα αφήνει ανοιχτά. Επιλέξτε μια απάντηση, προσθέστε τη δική σας ή επιλέξτε <strong>Let AI decide</strong>. Πατήστε <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Ερωτήσεις από τον βοηθό" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Έπειτα εμφανίζει τις απαιτήσεις από τις οποίες θα χτίσει. Αποεπιλέξτε ό,τι δεν θέλετε και πατήστε <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 3: Το σχέδιο και οι σχεδιασμοί οθονών</h3>

<p class="mt-4">Το Think4Ever χτίζει το σχέδιο της εφαρμογής: τις οθόνες, τις επιχειρησιακές ροές, τα δεδομένα, τους ρόλους και τους κανόνες της. Μπορείτε να το παρακολουθείτε καθώς χτίζεται· σε αυτό το παράδειγμα πήρε λιγότερο από τρία λεπτά. Κάθε οθόνη είναι μια κάρτα με τα κείμενα, τα πεδία και τα κουμπιά της.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Το σχέδιο της εφαρμογής" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Ανοίξτε την καρτέλα <strong>UI Designs</strong> και πατήστε <strong>Build UI screens</strong>.</li>
<li>Επιλέξτε θέμα και πατήστε <strong>Create Design</strong>. Οι οθόνες εμφανίζονται στην καρτέλα καθώς ολοκληρώνονται.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Σχεδιασμοί οθονών στην καρτέλα UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Το <strong>Preview Designs</strong> τις ανοίγει ως μία εφαρμογή που μπορείτε να περιηγηθείτε με κλικ, σε επιτραπέζιο υπολογιστή, tablet ή τηλέφωνο.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 4: Χτίστε την εφαρμογή</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Πατήστε το κουμπί <strong>Dev Mode</strong>.</li>
<li>Στο παράθυρο <strong>What's next?</strong> πατήστε <strong>Develop the app</strong> και επιλέξτε <strong>Think4Ever Agents</strong>. Μπορείτε επίσης να δώσετε τον σχεδιασμό στο Claude Code, το Cursor ή το Codex μέσω του Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Επιλέξτε πώς θα χτιστεί η εφαρμογή" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Πατήστε <strong>Draft plan</strong>. Δείτε το σχέδιο και πατήστε <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Οι πράκτορες γράφουν ολόκληρη την εφαρμογή από το σχέδιο και τους σχεδιασμούς, βήμα προς βήμα. Σε αυτό το παράδειγμα πήρε οκτώ λεπτά.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Βήμα 5: Δημοσιεύστε</h3>

<p class="mt-4">Όταν χτιστεί η εφαρμογή, το παράθυρο <strong>Publish App</strong> ανοίγει μόνο του. Χρειάζεται δύο πράγματα από εσάς: τη διεύθυνση της εφαρμογής σας και το έργο σας στο Supabase. Πατήστε <strong>Connect Supabase</strong>, συνδεθείτε, επιλέξτε τον οργανισμό σας και πατήστε <strong>Authorize</strong>, όπως στη Διαδρομή 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Παράθυρο Publish App με Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Πατήστε <strong>Publish</strong>. Το Think4Ever δημιουργεί τους πίνακες της εφαρμογής στο έργο σας στο Supabase, χτίζει την εφαρμογή και την ανεβάζει online. Παίρνει ένα με δύο λεπτά.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Η εφαρμογή εγγραφών εργαστηρίου στη διεύθυνσή της" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Η εφαρμογή εγγραφών εργαστηρίου στη διεύθυνσή της. Ό,τι στέλνεται με τη φόρμα αποθηκεύεται στο έργο σας στο Supabase.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Μετά τη μεταφορά: αλλάξτε, δοκιμάστε και εκτελέστε την εφαρμογή σας</h2>

<p class="mt-4">Από εδώ και πέρα, κάθε εφαρμογή λειτουργεί με τον ίδιο τρόπο, όποια διαδρομή κι αν την έφερε.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Αλλάξτε την εφαρμογή</h3>

<p class="mt-4">Πατήστε το κουμπί <strong>Dev Mode</strong>. Τα αρχεία της εφαρμογής σας είναι δεξιά, η συνομιλία με τον πράκτορα developer αριστερά και στο πάνω μέρος της σελίδας φαίνεται πού είναι online η εφαρμογή.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode με τη συνομιλία του πράκτορα developer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ζητήστε μια αλλαγή με δικά σας λόγια. Πείτε την αλλαγή και ότι τη θέλετε online, σε ένα μήνυμα:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional due date to tasks: a date field labelled "Due date" in the form for a new task, saved with the task, and shown next to the task in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">Ο πράκτορας δείχνει πρώτα τι θα κάνει. <strong>Τίποτα δεν αλλάζει μέχρι να πατήσετε Confirm &amp; Apply.</strong> Έπειτα αλλάζει τον κώδικα και ενημερώνει τη ζωντανή εφαρμογή. Μια μικρή αλλαγή είναι συνήθως online σε περίπου δύο λεπτά.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Ο πράκτορας developer δείχνει την αλλαγή πριν την εφαρμόσει" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Όταν μια αλλαγή χρειάζεται νέα στήλη στη βάση δεδομένων, το Think4Ever την προσθέτει στο έργο σας στο Supabase κατά την ενημέρωση. Δεν εκτελείτε τίποτα με το χέρι. Οι πίνακες και τα δεδομένα που είχε ήδη η εφαρμογή σας δεν αγγίζονται ποτέ από μια ενημέρωση και μια αλλαγή που θα αφαιρούσε δεδομένα σας εμφανίζεται πρώτα και εκτελείται μόνο αφού πείτε ναι.</p>

<p class="mt-4">Αν ζητήσετε μια αλλαγή χωρίς να ζητήσετε να τεθεί online, ο πράκτορας αλλάζει μόνο τον κώδικα. Βάλτε την online αργότερα με το <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Δοκιμάστε την εφαρμογή</h3>

<p class="mt-4">Ρωτήστε στην ίδια συνομιλία:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with a due date, check that it shows in the list with its due date, and check in the database that it was saved.</p>
</blockquote>

<p class="mt-4">Ο πράκτορας δοκιμών ανοίγει τη δημοσιευμένη εφαρμογή σας σε δικό του πρόγραμμα περιήγησης, τη χρησιμοποιεί όπως θα έκανε ένας άνθρωπος, κοιτάζει τη βάση δεδομένων και αναφέρει τι λειτουργεί και τι όχι. Ένα πρόβλημα που βρίσκει αποθηκεύεται ως ζήτημα που μπορείτε να δώσετε στον πράκτορα developer.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Αναφορά από τον πράκτορα δοκιμών" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ο ελεγκτής δουλεύει στην εφαρμογή που είναι online, οπότε δημοσιεύστε μια αλλαγή προτού ζητήσετε τη δοκιμή της. Ανοίγει μόνο την εφαρμογή σας και μπορεί να διαβάζει τη βάση δεδομένων αλλά όχι να την αλλάζει.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Εκκίνηση, διακοπή και ενημέρωση</h3>

<p class="mt-4">Όλα βρίσκονται σε ένα παράθυρο, το <strong>Publish App</strong>. Στο Dev Mode βρίσκεται στο μενού <strong>Run</strong>· στο Design Mode βρίσκεται στο <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App στο μενού Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Πατήστε <strong>Publish</strong>. Η διεύθυνση είναι η ίδια και το Supabase παραμένει συνδεδεμένο· δεν χρειάζεται να εισαγάγετε τίποτα ξανά</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Σταματήσετε μια δημοσίευση που τρέχει</td>
<td class="py-3 px-4 text-gray-800">Πατήστε <strong>Stop</strong> στην προβολή προόδου</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Δείτε αν η εφαρμογή είναι online</td>
<td class="py-3 px-4 text-gray-800">Κοιτάξτε το πάνω μέρος του Dev Mode ή ρωτήστε τον πράκτορα: «is my app online?»</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Αλλάξετε ένα κλειδί άλλης υπηρεσίας</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, έπειτα <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Το <strong>Take offline</strong> ρωτά πρώτα. Η διεύθυνση σταματά να απαντά μέσα σε περίπου μισό λεπτό. Το έργο σας, ο κώδικάς σας και τα δεδομένα σας στο Supabase δεν θίγονται. Για να ξεκινήσετε ξανά την εφαρμογή πατήστε <strong>Publish</strong>· η διεύθυνση και το έργο Supabase απομνημονεύονται.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Επιβεβαίωση Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Κατανοήστε την εφαρμογή σας</h3>

<p class="mt-4">Το Think4Ever μπορεί να διαβάσει τον κώδικα που φέρατε και να χτίσει από αυτόν το <strong>ζωντανό σχέδιο</strong> της εφαρμογής: τις οθόνες, τις επιχειρησιακές ροές, τα δεδομένα, τους ρόλους και τους κανόνες της. Ανοίξτε το έργο και πατήστε <strong>Analyze my codebase</strong>. Από το σχέδιο μπορείτε επίσης να πάρετε τον σχεδιασμό κάθε οθόνης: ανοίξτε το <strong>UI Designs</strong> και πατήστε <strong>Build UI screens</strong>. Δείτε το <a href="/el/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Οδηγός: Μετατρέψτε υπάρχοντα κώδικα σε ζωντανό σχέδιο</a> για πλήρη περιγραφή.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Συμβουλές και συχνές ερωτήσεις</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Εξαγάγετε τώρα.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Το Rocket έχει ζητήσει από τους χρήστες του να κατεβάσουν τον κώδικα και τα δεδομένα τους πριν από τις 31 Δεκ. Βγάλτε τον κώδικά σας τώρα, ακόμη κι αν τον μεταφέρετε αργότερα.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Πείτε «update the live app».</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Βάλτε την αλλαγή και το αίτημα δημοσίευσης σε ένα μήνυμα και ο πράκτορας κάνει και τα δύο.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Δημοσιεύστε πριν δοκιμάσετε.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ο πράκτορας δοκιμών δουλεύει πάντα στην εφαρμογή που είναι online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Συνδέεται το Think4Ever με το Rocket;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Όχι. Το Rocket ανακοίνωσε ότι θα κλείσει στις 31 Δεκ 2026 και γράψαμε αυτόν τον οδηγό για να βοηθήσουμε όσους χτίζουν σε αυτό να μεταφέρουν τις εφαρμογές τους.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Μετακινούνται τα δεδομένα μου;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Όχι. Αν η εφαρμογή σας χρησιμοποιεί Supabase, η βάση δεδομένων, οι χρήστες και τα αρχεία σας μένουν στο δικό σας έργο Supabase. Το Think4Ever συνδέει την εφαρμογή σε αυτό και αφήνει τους υπάρχοντες πίνακες και τα δεδομένα όπως είναι.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Μπορώ να εισαγάγω ιδιωτικό αποθετήριο;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ναι. Επιλέξτε <strong>Connect a repository</strong> ή ανεβάστε το ZIP που κατεβάσατε από το Rocket.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Τι διεύθυνση παίρνει η εφαρμογή μου;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ένα όνομα της επιλογής σας στο thinkapp.ai με HTTPS, για παράδειγμα <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Μπορείτε επίσης να συνδέσετε δικό σας domain στο <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Τι γίνεται αν η εφαρμογή μου στο Rocket δεν είχε βάση δεδομένων και θέλω να προσθέσω μία αργότερα;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ζητήστε από τον πράκτορα developer ό,τι χρειάζεστε, για παράδειγμα μια φόρμα επικοινωνίας που αποθηκεύει τα μηνύματα. Θα προσφέρει Supabase και από εκεί και πέρα η εφαρμογή λειτουργεί όπως στη Διαδρομή 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ήμουν στο δωρεάν πλάνο του Rocket και δεν μπορώ να εξαγάγω τον κώδικά μου. Μπορώ να μεταφερθώ;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ναι. Ακολουθήστε τη Διαδρομή 3: περιγράψτε τι κάνει η εφαρμογή σας και το Think4Ever την σχεδιάζει και την χτίζει ξανά σε Next.js και Supabase.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Πόσο κοστίζει;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Δεν υπάρχει χρέωση πλατφόρμας. Το Think Free κοστίζει $0 και περιλαμβάνει 500 credits, ένα έργο και φέρνετε το δικό σας κλειδί AI. Αν μεταφέρετε περισσότερες από μία εφαρμογές, τα πακέτα credits Think New ξεκινούν από $25 για 500 credits, με έως 10 έργα, και πληρώνετε μόνο για ό,τι χρησιμοποιείτε. Κάθε έργο που κρατάτε χρησιμοποιεί 90 πιστώσεις τον μήνα.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Μπορώ να συνεχίσω να χτίζω με Claude Code ή Cursor;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ναι. Συνδέστε τα στο έργο σας μέσω του Think MCP Server. Τα εξωτερικά εργαλεία τρέχουν με τη δική σας συνδρομή και δεν χρησιμοποιούν credits του Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Έτοιμοι να μεταφέρετε την εφαρμογή σας;</strong> Ξεκινήστε δωρεάν στο <a href="/el/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, επιλέξτε <strong>Analyze existing code</strong> και φέρτε την εφαρμογή σας από το Rocket πριν τις 31 Δεκ.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Συχνές ερωτήσεις</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Πότε κλείνει το Rocket.new και τι μπορώ ακόμη να κάνω;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Το Rocket.new κλείνει στις 31 Δεκ 2026. Έχει ζητήσει από τους χρήστες του να κατεβάσουν τον κώδικα και τα δεδομένα τους πριν από αυτή την ημερομηνία και δεν πουλά πλέον νέα πλάνα. Μέχρι τις 31 Δεκ μπορείτε ακόμη να εξαγάγετε τον κώδικά σας, αλλά μην βασίζεστε στο ότι η εφαρμογή σας θα μείνει online στο Rocket μετά από αυτή την ημερομηνία.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Πώς βγάζω τον κώδικά μου από το Rocket.new;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Κατεβάστε ένα ZIP από το έργο σας στο Rocket ή χρησιμοποιήστε τον συγχρονισμό GitHub και εισαγάγετε το αποθετήριο, δημόσιο ή ιδιωτικό. Ο συγχρονισμός GitHub είναι η ασφαλέστερη επιλογή, επειδή ένα ZIP από το Rocket μπορεί να παραλείπει μέρος της ρύθμισης της βάσης δεδομένων. Στο Rocket, η λήψη κώδικα και ο συγχρονισμός GitHub είναι δυνατότητες επί πληρωμή πλάνων· στο δωρεάν πλάνο, περιγράψτε αντί γι' αυτό την εφαρμογή σας (Διαδρομή 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Χάνω τα δεδομένα μου στο Supabase όταν μεταφέρομαι;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Όχι. Η βάση δεδομένων, οι χρήστες και τα αρχεία σας βρίσκονται ήδη στο δικό σας έργο Supabase. Η εφαρμογή συνδέεται ξανά σε αυτό από το Think4Ever, οπότε τα δεδομένα σας δεν μετακινούνται και συνεχίζουν να λειτουργούν με τα ίδια δεδομένα.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Πόσο διαρκεί η μεταφορά και ξαναχτίζεται η εφαρμογή μου;</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Συνήθως ένα με δύο λεπτά. Τίποτα δεν δημιουργείται από την αρχή: φέρνετε τον κώδικά σας, πατάτε Publish και η εφαρμογή σας τρέχει στη νέα της διεύθυνση με HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Συγκρίνετε το Think4Ever με άλλα εργαλεία δημιουργίας εφαρμογών με AI</a></p>
</section>
