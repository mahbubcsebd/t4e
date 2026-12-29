---
title: 'Transférez votre application Emergent vers Think4Ever et obtenez un rapport Production Hardening'
seoTitle: 'De Emergent à Think4Ever : Production Hardening'
date: '2026-12-17'
description: 'Exportez le code de votre application Emergent, importez-le dans Think4Ever et obtenez un rapport Production Hardening : score, constats sourcés et correctifs.'
author: "Sunil"
category: "Migration"
readTime: "6 min de lecture"
hideThumbnail: true
---

<section>
<p class="mt-4">Exportez votre code une fois, importez-le une fois et laissez neuf agents relecteurs le vérifier. Vous obtenez un score de préparation, un verdict pour chaque contrôle et les fichiers à l'origine de chaque constat.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Synthèse de préparation à la production d&#x27;un rapport d&#x27;exemple : score 33, note E, avec 14 échecs, 20 avertissements, 2 réussites et 3 non applicables" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Avant de commencer</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Un projet Emergent avec une offre payante. Avec l'offre gratuite, Emergent affiche les fichiers mais ne vous les remet pas.</li>
<li>Un compte GitHub</li>
<li>Un compte Think4Ever. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Inscrivez-vous sur think4ever.com</a>. L'offre gratuite, Think Free, n'a pas de frais de plateforme et comprend 500 crédits et un projet, utilisé avec votre propre clé d'IA.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce qui est transféré</h2>

<p class="mt-4">Uniquement votre code : la partie web en React et le serveur en Python. Il n'est pas nécessaire de configurer une base MongoDB pour obtenir le rapport.</p>
<p class="mt-4">Les enregistrements, les fichiers téléversés, la clé d'IA d'Emergent et la page de connexion d'Emergent restent chez Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 1 : sortir le code de Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Dans Emergent, ouvrez votre projet.</li>
<li>Cliquez sur <strong>+</strong> en bas à gauche de la zone de message et choisissez <strong>Save to GitHub</strong>.</li>
<li>Autorisez Emergent à utiliser votre compte GitHub, choisissez ou créez un dépôt, puis cliquez sur <strong>Save</strong>. Notez la branche si elle vous est demandée.</li>
<li>Ouvrez le dépôt sur GitHub. S'il est <strong>public</strong>, copiez son adresse. S'il est <strong>privé</strong>, choisissez <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Le menu + de la zone de message d&#x27;Emergent avec Save to GitHub repéré" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub se trouve dans le menu + de la zone de message.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 2 : importer le code dans Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Dans Think4Ever, créez un nouveau projet. Sur le premier écran, repérez <strong>Production hardening</strong> et choisissez <strong>Harden a project</strong>.</li>
<li>Choisissez la provenance du code :
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> pour un dépôt public. Collez son adresse et choisissez la branche où vous avez enregistré.</li>
<li><strong>Upload a ZIP</strong> pour un dépôt privé. Choisissez le ZIP de l'étape 1.</li>
</ul>
</li>
<li>Cliquez sur <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Premier écran de Think4Ever avec la carte Production hardening repérée" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Choisissez Production hardening, et non Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Choix de la base de code à durcir, avec Upload a ZIP et Public GitHub URL repérés" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Choisissez le ZIP ou l'adresse GitHub publique.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Téléversement du projet en ZIP, avec un fichier choisi et le bouton Import repéré" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Avec un ZIP : choisissez le fichier, puis Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 3 : laisser la revue se dérouler</h2>

<p class="mt-4">La revue démarre automatiquement après l'import. Think4Ever cartographie d'abord votre application : sa technologie (React, Python et MongoDB), flux métier, rôles, permissions et objets de données.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Message : le concept est construit à partir de votre base de code, la revue Production Hardening démarre juste après" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Neuf agents relecteurs parcourent ensuite la liste de contrôles, un par domaine : sécurité, configuration et environnement, fiabilité et gestion des erreurs, données et base de données, observabilité, performance et évolutivité, build, déploiement et exploitation, tests et qualité, et confidentialité et conformité.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Revue en cours à 44 %, avec les domaines terminés cochés et les résultats qui apparaissent dans la liste" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Les contrôles apparaissent à mesure que chaque domaine se termine. Vous pouvez fermer la fenêtre, la revue continue.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Les valeurs de votre .env restent hors de la revue.</strong> Les relecteurs ne voient que les noms des variables. Le dépôt entier n'est jamais envoyé au modèle.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 4 : lire votre rapport</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Commencez par la synthèse en haut. Elle affiche votre score et votre note, le nombre de contrôles par statut et les problèmes les plus urgents.</li>
<li>Utilisez les filtres au-dessus de la liste. Ouvrez d'abord <strong>Failed</strong>, puis <strong>Warnings</strong>.</li>
<li>Ouvrez un contrôle pour voir le constat, les fichiers et les lignes concernés, et le correctif recommandé.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Liste du rapport avec les filtres échecs, avertissements, réussites et non applicables, affichant les contrôles de sécurité" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">La liste de contrôles d'un rapport d'exemple issu d'une autre application, avec les filtres en haut.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Signification de chaque statut</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (réussi)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Le code montre que le contrôle est satisfait.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (avertissement)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Partiellement satisfait, avec une gravité.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (échec)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Non satisfait, avec une gravité.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (non applicable)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Ne concerne pas votre application. Exclu du score.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Signification de chaque note</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Note</th><th class="py-3 px-4 font-semibold text-gray-900">Score</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 et plus</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 à 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 à 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 à 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Moins de 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Calcul du score</h3>

<p class="mt-4">Un contrôle réussi compte pour un, un avertissement pour un demi et un échec pour zéro. Le score est ce total en pourcentage de tous les contrôles notés.</p>

<p class="mt-4">Le rapport d'exemple compte 2 réussites, 20 avertissements et 14 échecs : (2 + 10) ÷ 36 = <strong>33</strong>. La gravité ne change pas le score. Servez-vous-en pour décider quoi corriger en premier.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Points à examiner de près dans une application Emergent</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Accès à la base de données :</strong> traitez en urgence les constats sur la manière dont le code gère la chaîne de connexion ou le mot de passe MongoDB.</li>
<li><strong>Connexion :</strong> si votre application utilise la page de connexion d'Emergent, prévoyez la vôtre. Les constats de sécurité montrent si les pages et les données sont protégées.</li>
<li><strong>Téléversements et tâches planifiées :</strong> ici, les constats de fiabilité et de données impliquent souvent d'ajouter un stockage de fichiers ou de déplacer le traitement ailleurs.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 5 : corriger les constats</h2>

<p class="mt-4">Corrigez un constat avec <strong>Fix this check</strong>, dans le contrôle ouvert. Ou cliquez sur <strong>Fix findings</strong> en bas du rapport pour envoyer tous les échecs ainsi que les avertissements critiques et élevés, jusqu'à 12 à la fois.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Un contrôle ouvert avec le constat, la preuve, la recommandation et le bouton Fix this check repéré" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Un contrôle ouvert : constat, preuve, recommandation et Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Barre en bas du rapport indiquant le nombre de constats prêts à corriger, avec le bouton Fix findings repéré" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings envoie ensemble les plus importants.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Choisir qui corrige</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Agents Think4Ever (mode DEV)</th><th class="py-3 px-4 font-semibold text-gray-900">Votre propre outil de codage via MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Votre rôle</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Lisez les changements prévus, puis cliquez sur <strong>Confirm &amp; Apply</strong> ou <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Copiez la demande de correctif dans Claude Code, Cursor, Codex ou un autre outil MCP.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Où le code change</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Dans votre espace de travail Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Dans votre copie locale</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Coût</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Crédits Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Votre propre abonnement, sans crédits</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Avant la revue suivante</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Rien à faire</td>
<td class="py-3 px-4 text-gray-800 align-top">Réimportez le code modifié, sinon la revue note l'ancien code.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Comment voulez-vous corriger : Claude Code, Cursor, Codex ou les agents Think4Ever en mode DEV" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Choisissez votre outil ou les agents Think4Ever.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Changements prévus listés fichier par fichier, avec les boutons Reject et Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Le plan liste chaque fichier. Rien ne change sans votre confirmation.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Les correctifs n'apparaissent pas tout seuls dans Emergent.</strong> Les agents ne font pas de commit à votre place. Pour les enregistrer, faites un commit et un push depuis la fenêtre <strong>Version Control</strong>. Si vous continuez à développer dans Emergent, récupérez-y la dernière version depuis GitHub avant d'utiliser à nouveau Save to GitHub, afin d'éviter les conflits entre les deux copies.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 6 : relancer et exporter le rapport</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Cliquez sur <strong>Run again</strong>. La nouvelle revue montre si vos correctifs ont fonctionné.</li>
<li>Comparez le nouveau score aux exécutions précédentes dans l'historique.</li>
<li>Répétez les étapes 5 et 6 jusqu'à obtenir un résultat satisfaisant.</li>
<li>Cliquez sur <strong>PDF</strong> pour exporter le rapport et le partager.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Haut du rapport avec une flèche vers Run again et le bouton PDF repéré" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again et PDF se trouvent en haut à droite du rapport.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 7 : Publiez l'application</h2>

<p class="mt-4">Votre application n'est pas encore en ligne. Ouvrez <strong>Publish App</strong> (dans Dev Mode, il est dans le menu <strong>Run</strong> ; dans Design Mode, sous <strong>MCP &amp; Tools</strong>), choisissez une adresse et cliquez sur <strong>Publish</strong>. Cela prend une à deux minutes et l'application fonctionne en HTTPS. Si elle utilise Supabase, connectez-le dans la même fenêtre. Chaque projet conservé utilise 90 crédits par mois ; Think Free inclut un projet sans frais.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bon à savoir</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>La revue lit uniquement le code.</strong> Elle ne compile, n'exécute ni ne teste votre application et ne voit pas les réglages de votre base de données. Les fichiers de plus de 400 KB ne sont pas lus.</li>
<li><strong>Ce n'est pas une certification SOC 2.</strong> C'est une preuve de ce qui a été vérifié. SEC-03, SEC-09, PRIV-01 et PRIV-02 couvrent des contrôles examinés lors des audits SOC 2 et RGPD.</li>
<li><strong>Elle ne remplace ni un scan de sécurité ni un test d'intrusion.</strong> Utilisez-les en complément du rapport.</li>
<li><strong>Vous pouvez l'automatiser.</strong> Appelez <code>POST /v1/projects/{id}/hardening/run</code> avec un jeton disposant de la portée <code>agents:submit</code>. La lecture des résultats exige <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Questions</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Combien de temps dure une revue ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Cela dépend de votre code. Le rapport d'exemple a pris 3 minutes 45 secondes pour 86 fichiers.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>À quelle fréquence la lancer ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Après chaque série de correctifs et avant chaque mise en production.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Est-ce possible avec l'offre gratuite d'Emergent ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Save to GitHub exige une offre Emergent payante.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mes enregistrements et fichiers téléversés sont-ils transférés ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Seul le code est importé.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever est-il affilié à Emergent ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">À lire ensuite</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Documentation Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Ajouter des co-développeurs et des collaborateurs à votre projet</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Créer une application à partir de l'intention dans Think4Ever</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Comparer Think4Ever aux autres créateurs d'applications IA</a></li>
</ul>

</section>
