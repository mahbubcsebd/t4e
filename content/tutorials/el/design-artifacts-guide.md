---
title: "Βάζοντας το σχέδιο σε δουλειά"
description: "Πώς να χρησιμοποιείτε τα τεκμήρια σχεδίασης που παράγει το Think4Ever, ανά φάση SDLC και ρόλο: απαιτήσεις, ροές, κανόνες, δεδομένα, αρχιτεκτονική, σχέδια UI και αναφορές ετοιμότητας."
seoDescription: 'Χρησιμοποιήστε τα τεκμήρια σχεδίασης του Think4Ever ανά φάση SDLC και ρόλο: απαιτήσεις, ροές, κανόνες, δεδομένα, αρχιτεκτονική, UI και αναφορές ετοιμότητας.'
category: "Σχεδιασμός και κατασκευή"
readTime: "8 λεπτά ανάγνωσης"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Επισκόπηση</h2>
<p>Κάθε έργο Think4Ever παράγει ένα ζωντανό σχέδιο: απαιτήσεις, ροές, κανόνες, δεδομένα, αρχιτεκτονική και οθόνες, όλα συνδεδεμένα και όλα αξιολογήσιμα. <strong>Αυτός ο οδηγός αφορά το τι κάνετε με αυτά τα τεκμήρια όταν τα αποκτήσετε</strong>: ποια έχουν σημασία σε κάθε φάση της παράδοσης, ποιος πρέπει να ανοίγει ποιο και τι εξοικονομεί για την ομάδα.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Διαδρομή παράδοσης:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Επιχειρησιακή πρόθεση</span>
<span class="text-gray-400">ή</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Υπάρχων κώδικας</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Ζωντανό σχέδιο</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Χτίστε με οποιονδήποτε πράκτορα</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Επαλήθευση και ενίσχυση</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Αλλάξτε με ασφάλεια</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Το AI έκανε τον κώδικα φθηνό. Το σχέδιο τον κρατά σωστό.</h2>

<p>Οι πράκτορες κώδικα δουλεύουν με ό,τι υπάρχει στη συνεδρία τους. Οι άνθρωποι βλέπουν ο καθένας το δικό του κομμάτι του συστήματος. Τα τεκμήρια σχεδίασης του Think4Ever είναι το κοινό αρχείο από το οποίο διαβάζουν και οι δύο, ώστε η απόφαση που ελήφθη σε μια αξιολόγηση απαιτήσεων να είναι η ίδια με αυτή πάνω στην οποία χτίζει ένας πράκτορας τρεις εβδομάδες αργότερα.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Σαφήνεια</h3>
<p class="text-sm text-gray-600">Όλοι βλέπουν το ίδιο σύστημα, στην προβολή που ταιριάζει στον ρόλο τους: μια ροή για τον αναλυτή, ένα ERD για τον μηχανικό, μια βαθμολογία ετοιμότητας για τον ηγέτη.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Συνοχή</h3>
<p class="text-sm text-gray-600">Κάθε πράκτορας και κάθε προγραμματιστής χτίζει από την ίδια αξιολογημένη προδιαγραφή, που ανακτάται μέσω MCP στο Claude Code, το Cursor, το Codex ή στους δικούς πράκτορες του Think4Ever.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Έλεγχος</h3>
<p class="text-sm text-gray-600">Οι αλλαγές ελέγχονται πρώτα σε σχέση με εγκεκριμένους κανόνες και ροές, ώστε μια σύγκρουση να εμφανίζεται στην αξιολόγηση και όχι στην παραγωγή.</p>
</div>
</div>

<p class="mt-4">Τα ίδια τεκμήρια παράγονται είτε ξεκινάτε από μια πρόταση επιχειρησιακής πρόθεσης (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) είτε από ένα αποθετήριο (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Αυτό τα κάνει χρήσιμα σε ολόκληρο τον κύκλο ζωής: τα νέα έργα και τα κληρονομημένα συστήματα καταλήγουν να περιγράφονται με τον ίδιο τρόπο.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Τι περιέχει το σχέδιο και ποιο ερώτημα απαντά κάθε τεκμήριο</h2>

<p>Δεκατρία τεκμήρια σε πέντε οικογένειες. Κάθε κάρτα κατονομάζει το ερώτημα που λύνει, πώς να το χρησιμοποιήσετε και ποιος ωφελείται περισσότερο.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Πρόθεση <span class="text-sm font-normal text-gray-500 ml-2">Τι χτίζουμε και για ποιον;</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Απαιτήσεις</h4>
<span class="text-xs text-gray-500">καρτέλα &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Συμφωνήσαμε στον στόχο προτού γράψει κανείς κώδικα;»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Στόχους, ρόλους χρηστών, epics, λειτουργίες και user stories, που παράγονται από το ThinkBrain με βάση τον στόχο και τις απαντήσεις σας και εγκρίνονται από εσάς.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να αποεπιλέξετε εύρος που δεν θέλετε, να κλειδώσετε το MVP και να δώσετε σε κάθε επόμενο τεκμήριο μία μόνη πηγή από την οποία παράγεται.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Επιχειρησιακός υπεύθυνος</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ηγέτης</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Χάρτης ιδεών</h4>
<span class="text-xs text-gray-500">καρτέλα &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Ποια είναι τα μεγάλα κομμάτια και πώς συνδέονται;»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Blocks ιδεών για κάθε οθόνη και δομικό στοιχείο, ομαδοποιημένα ανά module, το καθένα με περίληψη σε απλή γλώσσα, πεδία, ενέργειες, συνδέσεις και φάση οδικού χάρτη.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να ελέγξετε ότι ο σχεδιασμός είναι λειτουργικά πλήρης, να χαρτογραφήσετε εξαρτήσεις και να εντάξετε κάποιον χωρίς να διαβάσει κώδικα.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Αρχιτέκτονας</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Προγραμματιστής</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Επιχειρησιακός υπεύθυνος</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Λειτουργική αρχιτεκτονική</h4>
<span class="text-xs text-gray-500">καρτέλα &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Τι κάνει πραγματικά αυτή η εφαρμογή, από άκρη σε άκρη;»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Όλες τις οθόνες και ροές χαρτογραφημένες από άκρη σε άκρη ως μία ιδέα εφαρμογής.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να ξεναγήσετε τους ενδιαφερόμενους σε ολόκληρο το προϊόν σε μία προβολή ή να κατανοήσετε μια κληρονομημένη εφαρμογή χωρίς να ανοίξετε τον κώδικα.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Επιχειρησιακός υπεύθυνος</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Αρχιτέκτονας</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Συνεργάτης</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Συμπεριφορά <span class="text-sm font-normal text-gray-500 ml-2">Πώς πρέπει να λειτουργεί και τι πρέπει να ισχύει πάντα;</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Επιχειρησιακές ροές</h4>
<span class="text-xs text-gray-500">καρτέλα &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Τι συμβαίνει, βήμα προς βήμα, όταν ένας χρήστης το κάνει αυτό;»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Κάθε διαδικασία από το έναυσμα μέχρι το αποτέλεσμα: συμμετέχοντες, αριθμημένα βήματα, αποφάσεις, διαδρομές επιτυχίας και αποτυχίας και δεδομένα που αγγίζονται.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να βρείτε κενά UX πριν από την κατασκευή και να παράγετε σενάρια δοκιμών απευθείας από τις διαδρομές επιτυχίας και αποτυχίας.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Επιχειρησιακός υπεύθυνος</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Προγραμματιστής</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Επιχειρησιακοί κανόνες</h4>
<span class="text-xs text-gray-500">καρτέλα &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Ποια λογική διέπει την επιχείρηση, ανεξάρτητα από τον κώδικα;»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Απλή γλώσσα και σύντομη έκφραση, τύπο κανόνα, σοβαρότητα, φάση οδικού χάρτη, συνδεδεμένα αντικείμενα/ροές και συμπεριφορά σε παραβίαση.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να τα εξετάσετε με τον επιχειρησιακό υπεύθυνο, να εντοπίσετε λογική που κανείς δεν κατέγραψε και να ελέγξετε τις προτεινόμενες αλλαγές σε σχέση με την εγκεκριμένη πρόθεση.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Επιχειρησιακός υπεύθυνος</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ασφάλεια</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Προγραμματιστής</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Ρόλοι &amp; δικαιώματα</h4>
<span class="text-xs text-gray-500">καρτέλα &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Ποιος μπορεί να βλέπει και να κάνει τι;»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Τύπους χρηστών και επιτρεπόμενες ενέργειες, που σχηματίζουν τη λίστα ελέγχου πρόσβασης για το frontend και τα APIs.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να ρυθμίσετε την πρόσβαση προτού υπάρξει κώδικας και μετά να δοκιμάσετε και να ελέγξετε σε σχέση με αυτήν.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ασφάλεια</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Αρχιτέκτονας</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Δομή <span class="text-sm font-normal text-gray-500 ml-2">Από τι αποτελείται και πού πηγαίνουν τα δεδομένα;</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Αντικείμενα δεδομένων</h4>
<span class="text-xs text-gray-500">καρτέλα &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Ποια είναι τα ουσιαστικά αυτού του συστήματος;»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Οντότητες με πεδία, τύπους και κλειδιά και σχέσεις (π.χ. ένα κατοικίδιο ανήκει σε μια κατηγορία· παραγγελίες ανά κατοικίδιο).</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να δώσετε σε κάθε πράκτορα το πραγματικό σχήμα ώστε κανείς να μην επινοεί δικό του.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Προγραμματιστής</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Αρχιτέκτονας</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Χάρτες ενσωμάτωσης &amp; APIs</h4>
<span class="text-xs text-gray-500">καρτέλα &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Με τι επικοινωνούμε εκτός του συστήματος;»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Εξωτερικά συστήματα (πληρωμές, μοντέλα AI, ταυτότητα), σημεία ανταλλαγής δεδομένων, endpoints API, γεγονότα κύκλου ζωής και ρυθμίσεις.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να εντοπίσετε νωρίς τον κίνδυνο τρίτων και τις αλλαγές συμβολαίων και να σχεδιάσετε περιβάλλοντα.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Αρχιτέκτονας</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ασφάλεια</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Προγραμματιστής</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Τεχνική αρχιτεκτονική &amp; διαγράμματα</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">«Πώς είναι χτισμένο και πώς κινούνται τα δεδομένα;»</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Στοιχεία ανά επίπεδο συνδεδεμένα με αρχεία πηγαίου κώδικα, συν διαγράμματα (ERD, DFD, ασφάλειας, υποδομής, ακολουθίας, στοίβας).</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να εξετάσετε σχεδιαστικές αποφάσεις, να ενημερώσετε ελεγκτές και να κρατάτε τα διαγράμματα μόνιμα συγχρονισμένα με τον κώδικα.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Αρχιτέκτονας</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ασφάλεια</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ηγέτης</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Εμπειρία <span class="text-sm font-normal text-gray-500 ml-2">Τι θα βλέπουν οι άνθρωποι;</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Σχέδια UI</h4>
<span class="text-xs text-gray-500">καρτέλα &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Είναι αυτό το προϊόν που εγκρίναμε, προτού πληρώσουμε για να το χτίσουμε;&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Μία οθόνη ανά block ιδέας, διαδραστική προεπισκόπηση όλων των οθονών, προβολές για επιτραπέζιο, tablet και κινητό, αλλαγές με δείξιμο και ερώτηση.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να πάρετε έγκριση νωρίς για την εμφάνιση και τη ροή· οι πράκτορες κώδικα χτίζουν οθόνη προς οθόνη πάνω στο σχεδιασμένο UI.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Επιχειρησιακός υπεύθυνος</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Προγραμματιστής</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ηγέτης</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Παράδοση &amp; διασφάλιση <span class="text-sm font-normal text-gray-500 ml-2">Τι παραδίδουμε, με ποια σειρά και είναι έτοιμο;</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Έγγραφα απαιτήσεων</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Τι στέλνω σε όποιον ενδιαφερόμενο δεν θα συνδεθεί;&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Concept Summary, Functional Spec, Technical Spec και Database Design, που παράγονται ξανά από το ζωντανό σχέδιο.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να παραδώσετε επίσημες προδιαγραφές σε χορηγούς, πελάτες και ελεγκτές, που να ταιριάζουν με ό,τι χτίστηκε πραγματικά.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ηγέτης</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Συνεργάτης</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Επιχειρησιακός υπεύθυνος</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Φάσεις οδικού χάρτη &amp; πλάνο κατασκευής</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Τι χτίζουμε πρώτο και ποιος το χτίζει;&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> Φάσεις που προκύπτουν από τον σχεδιασμό και ένα πλάνο προς αξιολόγηση, όπου κάθε βήμα κατονομάζει σελίδες, APIs, πράκτορα και οθόνη-στόχο.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να κυκλοφορείτε ανά τμήματα, να εγκρίνετε το πλάνο προτού τρέξει οτιδήποτε και να παρακολουθείτε την πρόοδο βήμα προς βήμα.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Επιχειρησιακός υπεύθυνος</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Αρχιτέκτονας</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ηγέτης</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Αναφορά ετοιμότητας για παραγωγή</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Είναι ασφαλές να μπει μπροστά σε πραγματικούς χρήστες;&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Περιέχει</strong> 39 ελέγχους σε 9 πυλώνες με ευρήματα, βαθμολογία ετοιμότητας και βαθμό A&ndash;E, με παράδοση των ευρημάτων προς διόρθωση μέσω MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Χρησιμοποιήστε το για</strong> Να ελέγξετε μια κυκλοφορία, να ιεραρχήσετε τις διορθώσεις κατά σοβαρότητα και να διατηρείτε αποδείξεις για ό,τι ελέγχθηκε.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Κοινό:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Ασφάλεια</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ηγέτης</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Αρχιτέκτονας</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ποιο τεκμήριο αποδίδει σε ποια φάση</h2>

<p>Το σχέδιο δεν είναι παραδοτέο της φάσης σχεδιασμού που καταλήγει στο συρτάρι. Τα περισσότερα τεκμήρια εξακολουθούν να δουλεύουν κατά την κατασκευή, τον έλεγχο και την αλλαγή.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Υπόμνημα:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Κύριο:</strong> το τεκμήριο καθοδηγεί τις αποφάσεις εδώ
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Υποστηρικτικό:</strong> συμβουλευόμαστε ή ελέγχουμε σε σχέση με αυτό
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Τεκμήριο</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Ανακάλυψη &amp; ορισμός</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Σχεδιασμός</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Κατασκευή</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Δοκιμή &amp; επαλήθευση</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Κυκλοφορία &amp; ενίσχυση</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Λειτουργία &amp; αλλαγή</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Απαιτήσεις</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Χάρτης ιδεών</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Λειτουργική αρχιτεκτονική</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Επιχειρησιακές ροές</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Επιχειρησιακοί κανόνες</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Ρόλοι &amp; δικαιώματα</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Αντικείμενα δεδομένων</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Χάρτες ενσωμάτωσης &amp; APIs</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Τεχνική αρχιτεκτονική &amp; διαγράμματα</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Σχέδια UI</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Έγγραφα απαιτήσεων</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Οδικός χάρτης &amp; πλάνο κατασκευής</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Αναφορά ετοιμότητας για παραγωγή</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Υποστηρικτικό"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Κύριο"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Έξι στιγμές όπου το σχέδιο αποδίδει</h2>

<p>Για κάθε φάση: η στιγμή στην οποία βρίσκεστε, τα τεκμήρια που ανοίγετε, τι κάνετε με αυτά και τι κερδίζει η ομάδα. Οι οθόνες προέρχονται από πραγματικά έργα Think4Ever· κάντε κλικ σε οποιαδήποτε για μεγέθυνση.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Φάση 1 &middot; Ανακάλυψη &amp; ορισμός</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Μετατρέψτε έναν επιχειρησιακό στόχο σε εύρος που υπογράφουν όλοι</h3>
<p class="text-sm italic text-gray-600 mb-4">Έχετε μια ιδέα, ένα brief ή ένα backlog του Jira, και ένα δωμάτιο γεμάτο ανθρώπους που ο καθένας φαντάζεται κάτι διαφορετικό.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Γράψτε τον στόχο ως αποτέλεσμα.</strong> &ldquo;Οι πελάτες μπορούν να ζητούν επιστροφές χρημάτων, οι διευθυντές εξετάζουν τις εξαιρέσεις, κάθε απόφαση παραμένει ορατή στον πελάτη.&rdquo; Επισυνάψτε προδιαγραφές ή κάντε εισαγωγή από το Jira, αν τις έχετε.</li>
<li><strong>Απαντήστε στις ερωτήσεις του ThinkBrain</strong> στην Ανάλυση απαιτήσεων. Χρησιμοποιήστε το <em>Let AI decide</em> όπου διστάζετε και αξιολογήστε την επιλογή του αργότερα.</li>
<li><strong>Αξιολογήστε μαζί τις παραγόμενες Απαιτήσεις</strong>: στόχους, ρόλους, epics, user stories. Αποεπιλέξτε ό,τι είναι εκτός εύρους και μετά πατήστε Approve &amp; Build.</li>
<li><strong>Διαβάστε φωναχτά τους επιχειρησιακούς κανόνες</strong> μαζί με τον επιχειρησιακό υπεύθυνο. Είναι οι αποφάσεις που συχνότερα μένουν άρρητες.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Τι κερδίζετε</span>
Έναν εγκεκριμένο ορισμό του προϊόντος σε απλή γλώσσα, από τον οποίο παράγονται όλα τα επόμενα τεκμήρια και όλοι οι πράκτορες. Οι διαφωνίες βγαίνουν στην αξιολόγηση και όχι στη demo του sprint.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Οθόνη Design an application που ρωτά τι πρέπει να επιτυγχάνει η εφαρμογή, με πλαίσιο επιχειρησιακού στόχου και έτοιμα σχέδια λύσεων" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Ξεκινήστε από το αποτέλεσμα.</strong> Το πλαίσιο στόχου, συν 299 έτοιμα σχέδια λύσεων για αφετηρία.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Αξιολόγηση απαιτήσεων με λίστα παραγόμενων user stories με πλαίσια επιλογής και κουμπί Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Εγκρίνετε προτού χτιστεί οτιδήποτε.</strong> Ρόλοι, epics και user stories, το καθένα με δυνατότητα επιλογής.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Φάση 2 &middot; Σχεδιασμός</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Δείτε ολόκληρο το σύστημα προτού πληρώσετε για να το χτίσετε</h3>
<p class="text-sm italic text-gray-600 mb-4">Οι απαιτήσεις έχουν εγκριθεί. Τώρα το ερώτημα είναι αν ο σχεδιασμός είναι πλήρης, συνεπής και υλοποιήσιμος.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Ανοίξτε τη σύνοψη Concept Ready.</strong> Μετρά ό,τι δημιουργήθηκε: blocks ιδεών, αντικείμενα δεδομένων, ροές, κανόνες, ενσωματώσεις και ρόλους.</li>
<li><strong>Διατρέξτε τις επιχειρησιακές ροές</strong> για τις βασικές διαδρομές. Ελέγξτε ότι κάθε απόφαση έχει διαδρομή επιτυχίας και αποτυχίας και ότι κάθε βήμα αγγίζει τα σωστά δεδομένα.</li>
<li><strong>Δημιουργήστε οθόνες UI</strong>, μία ανά block ιδέας, και πατήστε Preview Designs για να περιηγηθείτε στο προϊόν ως μακέτα.</li>
<li><strong>Αξιολογήστε την αρχιτεκτονική και τα αντικείμενα δεδομένων</strong> με τον τεχνικό υπεύθυνο. Διορθώστε ό,τι χρειάζεται εδώ, με συνομιλία ή άμεση επεξεργασία, όσο είναι ακόμη φθηνό.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Τι κερδίζετε</span>
Μια εικόνα 360 μοιρών της εφαρμογής πριν από την ανάπτυξη: επιχειρησιακή πρόθεση, τεχνική προδιαγραφή, εμφάνιση και αίσθηση και λειτουργικές ροές, συνδεδεμένα ώστε μια αλλαγή στο ένα να φαίνεται στα υπόλοιπα.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Παράθυρο Concept Ready πάνω από τον χάρτη ιδεών, με μετρήσεις blocks ιδεών, αντικειμένων δεδομένων, ροών, κανόνων, ενσωματώσεων και ρόλων" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Στο παράδειγμα του προγραμματισμού συνταξιοδότησης, 75 στοιχεία σχεδίου από μία παράγραφο πρόθεσης.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Καμβάς επιχειρησιακών ροών με βήματα διαδικασίας και διακλαδώσεις" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Επιχειρησιακές ροές</strong> με αποφάσεις και δεδομένα ανά βήμα.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Καρτέλα UI Designs με πλέγμα παραγόμενων οθονών" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Σχέδια UI,</strong> μία οθόνη ανά block ιδέας.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Φάση 3 &middot; Κατασκευή</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Δώστε σε κάθε πράκτορα κώδικα την ίδια αξιολογημένη προδιαγραφή</h3>
<p class="text-sm italic text-gray-600 mb-4">Ο κώδικας πρόκειται να γραφτεί, ίσως από πολλούς ανθρώπους και πολλούς πράκτορες ταυτόχρονα.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Διαλέξτε ποιος χτίζει.</strong> Πράκτορες του Think4Ever στην πλατφόρμα ή Claude Code, Cursor, Codex και άλλα εργαλεία MCP με τη δική σας συνδρομή. Το σχέδιο είναι μηχανικά αναγνώσιμη προδιαγραφή και στις δύο περιπτώσεις.</li>
<li><strong>Συνδέστε τον πράκτορά σας μία φορά</strong> μέσω MCP &amp; Tools. Από εκεί και πέρα διαβάζει ιδέες, ροές, κανόνες, αντικείμενα δεδομένων και οθόνες αντί να τα μαντεύει.</li>
<li><strong>Σχεδιάστε ανά φάση οδικού χάρτη.</strong> Επιλέξτε μόνο τις φάσεις που χτίζονται τώρα, πατήστε Draft plan και αξιολογήστε τις σελίδες, τα APIs, τα δεδομένα, τον πράκτορα και την οθόνη-στόχο κάθε βήματος πριν από το Confirm and run.</li>
<li><strong>Χτίστε οθόνη προς οθόνη</strong> πάνω στο σχεδιασμένο UI. Οι ομάδες που παραλείπουν τον σχεδιασμό UI αφήνουν το εργαλείο κώδικα να επινοεί τις οθόνες, και φαίνεται.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Τι κερδίζετε</span>
Οι πράκτορες υλοποιούν ένα προδιαγεγραμμένο σύστημα αντί να παράγουν ένα. Σε μία συνεδρία Claude Code ο πράκτορας άντλησε από το Think4Ever ένα ERD 23 οντοτήτων και ονομασμένους κανόνες και έγραψε κώδικα πάνω σε αυτά, χωρίς καμία επανεξήγηση.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Παράθυρο Review plan με λίστα βημάτων κατασκευής, σελίδων, APIs και πρακτόρων" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Αξιολογήστε το πλάνο.</strong> Κάθε βήμα κατονομάζει τι χτίζει και ποιος πράκτορας το κάνει. Τίποτα δεν τρέχει μέχρι να επιβεβαιώσετε.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Παράθυρο How do you want to build it με Claude Code, Cursor, Codex και Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Ο πράκτοράς σας, το δικό μας σχέδιο.</strong> Τα εξωτερικά εργαλεία δεν καταναλώνουν credits του Think4Ever.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server που συνδέεται με Claude Code, Codex, Cursor, VS Code, Gemini CLI και Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> σερβίρει το σχέδιο σε οποιονδήποτε πελάτη MCP.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Φάση 4 &middot; Δοκιμή &amp; επαλήθευση</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Δοκιμάστε σε σχέση με ό,τι εγκρίθηκε, όχι με ό,τι γράφτηκε</h3>
<p class="text-sm italic text-gray-600 mb-4">Η εφαρμογή τρέχει. Μια εφαρμογή που τρέχει είναι το αποτέλεσμα της κατασκευής, όχι απόδειξη ότι καλύπτεται κάθε απαίτηση.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Μετατρέψτε τις ροές σε σενάρια δοκιμών.</strong> Το έναυσμα, οι συμμετέχοντες, τα βήματα και οι διαδρομές αποτυχίας κάθε ροής αποτελούν έτοιμο περίγραμμα δοκιμών.</li>
<li><strong>Δοκιμάστε τη διαδρομή παραβίασης κάθε κανόνα.</strong> Οι κανόνες δηλώνουν ακριβώς τι πρέπει να συμβεί όταν παραβιαστούν (απόρριψη με 400, νέα ταυτοποίηση, αναμορφοποίηση), άρα το αναμενόμενο αποτέλεσμα είναι ήδη γραμμένο.</li>
<li><strong>Ελέγξτε την πρόσβαση σε σχέση με τους Ρόλους &amp; δικαιώματα,</strong> έναν ρόλο τη φορά.</li>
<li><strong>Συγκρίνετε τις χτισμένες οθόνες με τα σχέδια UI</strong> και καταγράψτε τις αποκλίσεις ως εργασίες με συνημμένο το πλαίσιο του σχεδίου.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Τι κερδίζετε</span>
Μια ιχνηλάσιμη γραμμή από τον εγκεκριμένο κανόνα μέχρι το αποτέλεσμα της δοκιμής. Το παράδειγμα του ίδιου του site του Think4Ever: ένα περιθώριο επιστροφής χρημάτων που εγκρίθηκε στις 24 ώρες αλλά υλοποιήθηκε στις 48 επισημαίνεται πριν από την κυκλοφορία και όχι μετά το παράπονο ενός πελάτη.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Λίστα επιχειρησιακών κανόνων με τύπο κανόνα, σοβαρότητα, φάση, έκφραση, συνδεδεμένα αντικείμενα και ροές και συμπεριφορά σε παραβίαση" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Επιχειρησιακοί κανόνες, Petstore.</strong> &ldquo;Το όνομα χρήστη είναι το μοναδικό επιχειρησιακό κλειδί&rdquo;: έκφραση <code>!exists(user, user.username)</code>, συνδεδεμένη με την εγγραφή και το προφίλ, απορρίπτεται με 400 σε παραβίαση.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Πάνελ λεπτομερειών επιχειρησιακής ροής με έναυσμα, συμμετέχοντες και αριθμημένα βήματα" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Λεπτομέρεια ροής.</strong> Pet Search &amp; Discovery: έλεγχος κατάστασης, ερώτημα, επιστροφή της λίστας ή 400. Αυτό είναι μια περίπτωση δοκιμής.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Φάση 5 &middot; Κυκλοφορία &amp; ενίσχυση</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Αποφασίστε προχωράμε ή όχι με βάση αποδείξεις</h3>
<p class="text-sm italic text-gray-600 mb-4">Κάποιος πρέπει να υπογράψει. Σήμερα αυτό είναι συχνά διαίσθηση πάνω σε κώδικα που κανείς δεν αξιολόγησε πλήρως.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Τρέξτε το Production Hardening.</strong> Ένας πράκτορας-αξιολογητής ανά πυλώνα διαβάζει την ιδέα, το δέντρο αρχείων και τον κώδικα και μετά βαθμολογεί 39 ελέγχους.</li>
<li><strong>Διαβάστε πρώτα τη σύνοψη.</strong> Κατονομάζει σε απλή γλώσσα την πιο επείγουσα διόρθωση, πριν από τη λίστα ελέγχου.</li>
<li><strong>Πατήστε Fix findings</strong> για να παραδώσετε τους αποτυχημένους ελέγχους σε πράκτορες του Think4Ever ή στον δικό σας πράκτορα μέσω MCP και μετά τρέξτε ξανά.</li>
<li><strong>Ξαναχτίστε τα έγγραφα απαιτήσεων</strong> ώστε οι προδιαγραφές που παραδίδετε στον χορηγό, τον πελάτη ή τον ελεγκτή να ταιριάζουν με την κυκλοφορία.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Τι κερδίζετε</span>
Μια βαθμολογία ετοιμότητας, έναν βαθμό και μια λίστα ευρημάτων που μπορείτε να εξαγάγετε και να κρατήσετε, αντί για μια διαβεβαίωση σε μια σύσκεψη.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Αναφορά ετοιμότητας για παραγωγή του Natter με βαθμολογία 57, βαθμό D, 2 αποτυχίες, 15 προειδοποιήσεις, 5 επιτυχίες και λίστα ελέγχου ασφάλειας" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Αναφορά ετοιμότητας Natter.</strong> 86 αρχεία αξιολογήθηκαν σε λιγότερο από έξι λεπτά: βαθμολογία 57, βαθμός D. Το κορυφαίο εύρημα, SEC-03, είναι η απουσία εξουσιοδότησης από την πλευρά του server: οποιοσδήποτε συνδεδεμένος χρήστης μπορούσε να υποδυθεί οποιονδήποτε άλλο.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Σελίδα Requirements Documents με κάρτες Concept Summary, Functional Specification, Technical Specification και Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Έγγραφα απαιτήσεων</strong>, το καθένα με Open και Rebuild, που παράγονται ξανά από το τρέχον σχέδιο.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Φάση 6 &middot; Λειτουργία &amp; αλλαγή</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Αλλάξτε ένα υπάρχον σύστημα χωρίς να το χαλάσετε</h3>
<p class="text-sm italic text-gray-600 mb-4">Η εφαρμογή είναι ζωντανή ή κληρονομημένη και όσοι την έγραψαν μπορεί να έχουν φύγει. Κάθε αλλαγή είναι ρίσκο.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Χαρτογραφήστε τον κώδικα.</strong> Επιλέξτε Analyze existing code, υποδείξτε το αποθετήριο και το branch. Το αποθετήριο πηγής δεν αλλάζει.</li>
<li><strong>Εντάξτε τους νέους με περιλήψεις.</strong> Τα νέα μέλη της ομάδας διαβάζουν πρώτα τις περιλήψεις οθονών και τις επιχειρησιακές ροές και μετά την αρχιτεκτονική. Είναι πολύ πιο γρήγορο από την ανάγνωση κώδικα.</li>
<li><strong>Σχεδιάστε την αλλαγή στο σχέδιο.</strong> Επεξεργαστείτε το block, τα στοιχεία, τις συνδέσεις ή τη φάση του και μετά ελέγξτε ποιες ροές, κανόνες και αντικείμενα αγγίζει.</li>
<li><strong>Σαρώστε ξανά μετά από εξωτερικές αλλαγές.</strong> Αν ο κώδικας άλλαξε εκτός Think4Ever, μια νέα σάρωση φέρνει το σχέδιο ξανά σε συγχρονισμό.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Τι κερδίζετε</span>
Ανακτημένη τεκμηρίωση για συστήματα που δεν είχαν καμία, ταχύτερη ένταξη και αλλαγές που ελέγχονται ως προς τον αντίκτυπο προτού εφαρμοστούν.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Οθόνη OpenAPI Petstore και αρχιτεκτονική blocks ομαδοποιημένη σε ενότητες με τη διαδρομή του πελάτη" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Το Petstore, χαρτογραφημένο από κώδικα.</strong> Τέσσερις ενότητες και η διαδρομή του πελάτη: ταυτοποίηση, περιήγηση, προβολή κατοικιδίου, υποβολή και διαχείριση παραγγελίας.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Τεχνική αρχιτεκτονική εφαρμογής με στοιχεία ομαδοποιημένα ανά επίπεδο" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Τεχνική αρχιτεκτονική</strong> ανά επίπεδο, με κάθε block συνδεδεμένο με τα αρχεία του.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Παράθυρο Edit Block με φάση, στοιχεία και συνδέσεις" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Επεξεργασία block</strong>: φάση, στοιχεία και συνδέσεις.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Το ίδιο σχέδιο, διαφορετικό πρώτο κλικ</h2>

<p>Οι περσόνες ακολουθούν το προσχέδιο Αξίας και Διαφοροποίησης του έργου. Κάθε πάνελ λέει τι ρωτά πραγματικά ο άνθρωπος, ποια τεκμήρια να ανοίξει πρώτα, μια σύντομη ρουτίνα και τι μπορεί να υποστηρίξει στη συνέχεια.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Ηγέτης επιχείρησης &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Έχουμε έλεγχο και απόδοση από όσα ξοδεύουμε στην ανάπτυξη με AI;&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Ανοίξτε πρώτα:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Αναφορά ετοιμότητας για παραγωγή</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Έγγραφα απαιτήσεων</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Φάσεις οδικού χάρτη</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Ελέγχετε τη βαθμολογία και τον βαθμό ετοιμότητας σε κάθε υποψήφια κυκλοφορία.</li>
<li>Διαβάζετε το Concept Summary για τα προγράμματα που χορηγείτε.</li>
<li>Ζητάτε φάσεις οδικού χάρτη πριν από τον προϋπολογισμό και όχι μετά.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Αποτέλεσμα:</strong> Ένα ελεγχόμενο αρχείο σε ομάδες, προμηθευτές και πράκτορες· γνώση που μένει στην εταιρεία· αποδείξεις έτοιμες όταν τις ζητήσουν ελεγκτές ή πελάτες.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Κλιμακώστε την ανάπτυξη με AI χωρίς να χάσετε τον έλεγχο του τι χτίζεται.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Επιχειρησιακός υπεύθυνος &middot; Product owner, BA, υπεύθυνος παράδοσης</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Θα ταιριάζει ό,τι παραδίδεται με ό,τι εγκρίναμε;&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Ανοίξτε πρώτα:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Απαιτήσεις</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Επιχειρησιακές ροές</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Επιχειρησιακοί κανόνες</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Σχέδια UI</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Εγκρίνετε τις απαιτήσεις και αποεπιλέγετε ό,τι είναι εκτός εύρους.</li>
<li>Διατρέχετε τις κύριες ροές και περιηγείστε στην προεπισκόπηση UI μαζί με τους ενδιαφερόμενους.</li>
<li>Εξετάζετε τη σοβαρότητα και τη συμπεριφορά σε παραβίαση κάθε κανόνα και μετά εγκρίνετε το πλάνο κατασκευής ανά φάση.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Αποτέλεσμα:</strong> Ό,τι παραδίδεται ταιριάζει με ό,τι εγκρίθηκε, με λιγότερες όψιμες εκπλήξεις και ιχνηλάσιμη γραμμή από τον κανόνα στον κώδικα.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Εγκρίνετε την πρόθεση. Ξέρετε ότι χτίστηκε.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Αρχιτέκτονας &middot; Τεχνικός υπεύθυνος</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Πώς κρατάω άθικτο τον σχεδιασμό όταν δέκα πράκτορες γράφουν κώδικα;&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Ανοίξτε πρώτα:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Τεχνική αρχιτεκτονική</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Αντικείμενα δεδομένων</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Χάρτες ενσωμάτωσης</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Χάρτης ιδεών</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Αξιολογείτε την αρχιτεκτονική ανά επίπεδο και το ERD πριν ξεκινήσει η κατασκευή.</li>
<li>Συνδέετε τους πράκτορες της ομάδας μέσω MCP ώστε να διαβάζουν τα ίδια συμβόλαια.</li>
<li>Ελέγχετε τον αντίκτυπο στο σχέδιο προτού εγκρίνετε μια αλλαγή· τρέχετε ενίσχυση πριν από κάθε κυκλοφορία.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Αποτέλεσμα:</strong> Αρχιτεκτονική που επιβάλλεται και όχι απλώς τεκμηριώνεται, και ασφαλής αναδιάρθρωση και εκσυγχρονισμός παλαιών συστημάτων.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Η αρχιτεκτονική σας, εφαρμοσμένη σε κάθε πράκτορα.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Προγραμματιστής</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Γιατί ξαναεξηγώ αυτό το προϊόν σε κάθε πράκτορα;&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Ανοίξτε πρώτα:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Χάρτης ιδεών &amp; περιλήψεις</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Αντικείμενα δεδομένων</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Επιχειρησιακοί κανόνες</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Σχέδια UI</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Συνδέετε το Claude Code, το Cursor ή το Codex με το έργο μία φορά.</li>
<li>Ζητάτε από τον πράκτορα να φέρει την ιδέα, το σχήμα και τους κανόνες πριν γράψει κώδικα.</li>
<li>Σε κληρονομημένο αποθετήριο, διαβάζετε πρώτα τις περιλήψεις των blocks και τις ροές.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Αποτέλεσμα:</strong> Λιγότερα επαναλαμβανόμενα prompts και επαναλήψεις εργασίας, πράκτορες που σταματούν να επινοούν σχήματα και ένταξη σε άγνωστο κώδικα χωρίς ανάγνωση γραμμή προς γραμμή.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Σταματήστε να ξαναεξηγείτε το προϊόν σας σε κάθε πράκτορα.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Ασφάλεια &middot; Κίνδυνος &amp; συμμόρφωση</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Τι έπρεπε να κάνει αυτό και μπορώ να αποδείξω ότι το κάνει;&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Ανοίξτε πρώτα:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Επιχειρησιακές ροές</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Επιχειρησιακοί κανόνες</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ρόλοι &amp; δικαιώματα</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Αναφορά ετοιμότητας</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Εξάγετε περιπτώσεις δοκιμών από τις διαδρομές αποτυχίας των ροών και τις παραβιάσεις κανόνων.</li>
<li>Δοκιμάζετε την πρόσβαση έναν ρόλο τη φορά σε σχέση με τον πίνακα δικαιωμάτων.</li>
<li>Χρησιμοποιείτε DFDs, διαγράμματα ασφάλειας και την αναφορά ενίσχυσης ως αποδείξεις αξιολόγησης.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Αποτέλεσμα:</strong> Τεκμηρίωση, ροές δεδομένων και συνδεδεμένοι κανόνες για κώδικα που δεν έγραψαν οι ίδιοι, και ευρήματα ιεραρχημένα κατά σοβαρότητα.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Αξιολογήστε το σύστημα, όχι μόνο το diff.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Σύμβουλος &amp; συνεργάτης παράδοσης</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Πώς παραδίδω ένα ελεγχόμενο αποτέλεσμα και το μεταβιβάζω καθαρά;&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Ανοίξτε πρώτα:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Λειτουργική αρχιτεκτονική</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Έγγραφα απαιτήσεων</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Πλάνο κατασκευής</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Χαρτογραφείτε το υπάρχον σύστημα του πελάτη την πρώτη εβδομάδα.</li>
<li>Συμφωνείτε εύρος και φάσεις πάνω στο σχέδιο και όχι σε διαφάνειες.</li>
<li>Παραδίδετε το σχέδιο και τις ανακατασκευασμένες προδιαγραφές μαζί με τον κώδικα.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Αποτέλεσμα:</strong> Μια επαναλήψιμη μέθοδος παράδοσης που μπορούν να πουλήσουν ως αποτέλεσμα, με καθαρή μεταφορά γνώσης στον πελάτη.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Κατανοήστε, κωδικοποιήστε, χτίστε, ελέγξτε.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Τρία έργα, από την αρχή ως το τέλος</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Από πρόθεση</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Σύμβουλος συνταξιοδότησης με AI</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Μία παράγραφος: μια εφαρμογή προγραμματισμού συνταξιοδότησης που συμβουλεύει σαν επαγγελματίας επενδυτικός τραπεζίτης. Μετά από πλήρη ανακάλυψη και μία έγκριση, το ThinkBrain παρήγαγε το παρακάτω σχέδιο.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">blocks</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">αντικείμενα δεδομένων</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ροές</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">κανόνες</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ενσωματώσεις</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ρόλοι</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 οθόνες, από το Login μέχρι το Scenario Modeling και την Admin Console, σε τρεις φάσεις οδικού χάρτη. Οι πράκτορες ολοκλήρωσαν ένα πλάνο 22 βημάτων μέχρι την κυκλοφορία.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Από υπάρχων κώδικα</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Ένα δημόσιο API Spring Boot για κατοικίδια, παραγγελίες και χρήστες, που εισήχθη από το GitHub (26 αρχεία). Κανείς δεν έγραψε έγγραφο σχεδιασμού· το Think4Ever ανέκτησε ένα.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">οθόνες</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ροές</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">κανόνες</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">αντικείμενα</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ρόλοι</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ενότητες</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Κανόνες όπως &ldquo;Το όνομα χρήστη είναι μοναδικό&rdquo; και &ldquo;Το token συνεδρίας λήγει σε 1 ώρα&rdquo; ανακτήθηκαν απευθείας σε απλή γλώσσα για επιβεβαίωση.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Ενίσχυση για παραγωγή</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Εφαρμογή μηνυμάτων Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Ένα frontend μηνυμάτων σε React, χτισμένο με το Lovable. Έδειχνε τελειωμένο. Η αξιολόγηση ετοιμότητας έδειξε το αντίθετο.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ετοιμότητα</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">βαθμός</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">αρχεία</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">απέτυχαν</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">προειδοποιήσεις</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">πέρασαν</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Η ταυτότητα παρεχόταν εξ ολοκλήρου από τον client, οπότε οποιοσδήποτε μπορούσε να υποδυθεί οποιονδήποτε. Παραδόθηκε κατευθείαν σε πράκτορα μέσω Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Project Structure Map που γεμίζει ανά τομέα κατά την ανάλυση κώδικα" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Χάρτης δομής</strong> που γεμίζει ανά τομέα ενώ αναλύεται το Petstore.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Σύνοψη οθόνης σε απλή γλώσσα: πού εντάσσεται και ποιος τη χρησιμοποιεί" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Σύνοψη block</strong>: τι μπορείτε να κάνετε εδώ, ποιος το χρησιμοποιεί, τι πρέπει να γνωρίζετε.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Αντικείμενα δεδομένων Pet, User, Order, Category και Tag με σχέσεις" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Αντικείμενα δεδομένων</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Γκαλερί Technical Diagrams με κάρτες διαγραμμάτων στοίβας, ασφάλειας, υποδομής, ERD, DFD και άλλων" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Γκαλερί τεχνικών διαγραμμάτων</strong> (λειτουργία Dev).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Τι αλλάζει όταν τα τεκμήρια σχεδίασης είναι ζωντανά</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Στιγμή</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Χωρίς ζωντανό σχέδιο</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Με τα τεκμήρια του Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Εκκίνηση</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Απαιτήσεις σε διαφάνειες και tickets, που κάθε ομάδα ερμηνεύει διαφορετικά</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Εγκεκριμένοι στόχοι, ρόλοι, epics και stories από τα οποία παράγεται κάθε επόμενο τεκμήριο</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Αξιολόγηση σχεδιασμού</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Ένα διάγραμμα που σχεδιάστηκε μία φορά και ξεπερνιέται μέχρι το επόμενο sprint</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Ιδέα, ροές, δεδομένα και οθόνες που παράγονται μαζί και παραμένουν συνδεδεμένα</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Συνεδρία πράκτορα</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Το πρώτο μέρος κάθε συνεδρίας ξοδεύεται στην εκ νέου περιγραφή του μοντέλου δεδομένων και των κανόνων</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Ο πράκτορας φέρνει σχήμα, κανόνες και οθόνες μέσω MCP και χτίζει πάνω σε αυτά</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Δοκιμές</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Περιπτώσεις δοκιμών που ανασυντίθενται από τον κώδικα που γράφτηκε</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Περιπτώσεις δοκιμών που προκύπτουν από εγκεκριμένες ροές και διαδρομές παραβίασης κανόνων</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Κυκλοφορία</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Προχωράμε ή όχι με βάση την αυτοπεποίθηση</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Βαθμολογία ετοιμότητας, βαθμός και ιεραρχημένα ευρήματα, με τις διορθώσεις να παραδίδονται σε πράκτορες</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Αλλαγή &amp; ένταξη</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Διαβάστε τον κώδικα, ρωτήστε όποιον έχει απομείνει</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Διαβάστε περιλήψεις και ροές, ελέγξτε τον αντίκτυπο στο σχέδιο, σαρώστε ξανά για να μένετε συγχρονισμένοι</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Πηγές και σημειώσεις</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Περιγραφές τεκμηρίων:</strong> τα docs του think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), το Εγχειρίδιο χρήσης του Think4Ever v1.1 και οι οδηγοί <a href="/el/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Build an Application from Intent</a>, <a href="/el/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Turn Existing Code into a Living Blueprint</a> και <a href="/el/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Design in Think, Code in Claude</a>.</li>
<li><strong>Παραδείγματα και αριθμοί:</strong> Προέρχονται από αυτούς τους οδηγούς, το white paper Production Hardening (Natter) και το white paper <em>One Spec, Every Agent</em> (συνεδρία Claude Code). Το παράδειγμα επιστροφής χρημάτων 24 έναντι 48 ωρών προέρχεται από τη σελίδα How it works του think4ever.com.</li>
<li><strong>Περσόνες, αποτελέσματα και μηνύματα:</strong> Προέρχονται από το προσχέδιο Αξίας και Διαφοροποίησης του έργου. Οι ρουτίνες των περσονών και ο χάρτης φάσεων είναι συστάσεις που γράφτηκαν για αυτόν τον οδηγό και δεν αποτελούν αυτοματοποιημένη συμπεριφορά του προϊόντος.</li>
<li><strong>Στιγμιότυπα:</strong> Τα στιγμιότυπα των τεχνικών διαγραμμάτων και των εγγράφων απαιτήσεων προέρχονται από το εγχειρίδιο χρήσης και δείχνουν την παλαιότερη διεπαφή λειτουργίας Dev.</li>
</ul>
</section>

</div>
