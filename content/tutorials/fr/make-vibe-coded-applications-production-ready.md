---
title: "Comment : rendre des applications vibe-coded prêtes pour la production"
date: '2026-10-15'
seoTitle: "Rendre une app vibe-coded prête pour la production (guide)"
description: "Auditez une application générée par IA sur la sécurité, la configuration, la fiabilité, les données et le déploiement avant sa mise en ligne."
category: "Développement"
readTime: "6 min de lecture"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Vous connaissez déjà l'enjeu ? Passez directement aux instructions étape par étape &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Pourquoi les applications « vibe-coded » ne sont pas prêtes pour l'entreprise</h2>

<p>Les créateurs d'applications IA comme Lovable et Emergent peuvent transformer une idée en application fonctionnelle en quelques heures. Cette rapidité vient du fait qu'ils construisent le <strong>parcours nominal</strong> : le scénario où chaque utilisateur se comporte comme prévu, chaque service répond et le trafic reste faible. Les applications d'entreprise doivent résister aux usages abusifs, aux pannes de dépendances et aux pics de trafic, tout en restant maintenables par les ingénieurs qui en héritent.</p>

<p class="mt-4">Pour obtenir une démonstration fonctionnelle rapidement, les applications vibe-coded prennent souvent des raccourcis incompatibles avec un système d'entreprise :</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Le front-end communique directement avec la base de données.</strong> Le navigateur lit et écrit les données directement, protégé uniquement par les règles au niveau des lignes de la base de données. Il n'y a pas de couche serveur pour appliquer la logique métier, vérifier les permissions ou valider les entrées.</li>
<li><strong>La confiance réside dans le navigateur.</strong> L'identité, les rôles ou les prix sont fournis par le client, si bien qu'un utilisateur peut les modifier.</li>
<li><strong>Les secrets et paramètres sont codés en dur.</strong> Des clés API figurent dans le code et la configuration n'est pas séparée par environnement.</li>
<li><strong>Les pannes ne sont pas gérées.</strong> Pas de nouvelles tentatives, de solutions de repli ni de messages d'erreur clairs, et des traces d'appels fuient vers les utilisateurs.</li>
<li><strong>Personne ne voit ce qui se passe.</strong> Aucun journal structuré, suivi d'erreurs ni métrique.</li>
<li><strong>L'application est conçue pour un seul utilisateur.</strong> L'état en mémoire casse lorsque l'application tourne sur plus d'un serveur, et les listes ne sont pas paginées.</li>
<li><strong>Il n'y a aucun chemin vers la production.</strong> Pas de migrations de base de données versionnées, ni pipeline CI, sauvegardes, tests ou manuel d'exploitation.</li>
</ul>

<p class="mt-4">Les analyses préalables à la publication intégrées aux créateurs aident, mais elles ne vérifient que les réglages de sécurité d'une seule plateforme. Elles ne couvrent pas les exigences plus larges de l'entreprise : configuration, fiabilité, données, observabilité, performance, déploiement, tests et confidentialité.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> comble cette lacune. Il audite n'importe quelle base de code, qu'elle provienne de Lovable, d'Emergent, d'un agent de codage ou d'une équipe traditionnelle, par rapport à une liste de contrôle de préparation à la production. Vous obtenez un score, des preuves citées pour chaque constat et des correctifs que vous approuvez avant toute modification.</p>

<p class="mt-4">Pour aller plus loin : <a href="/fr/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Du prototype à la production</a> et la <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">documentation Production Hardening</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ce que vérifie Production Hardening</h2>

<p>L'audit couvre neuf piliers. Chacun dispose de son propre agent évaluateur et d'un ensemble de vérifications.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Pilier</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Vérifications</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Lacunes typiques des apps vibe-coded</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Sécurité</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Sécurité au niveau des lignes trop permissive, aucune autorisation côté serveur, sessions faibles, secrets exposés, pas de limitation de débit ni d'en-têtes de sécurité</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Données et base de données</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Aucune migration versionnée, connexions non bornées, contraintes et index manquants, aucune sauvegarde</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Observabilité</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Aucune journalisation structurée, ni identifiants de corrélation, suivi des erreurs ou métriques</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Fiabilité et gestion des erreurs</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Exceptions non interceptées, traces d'appels divulguées, aucune solution de repli en cas de panne d'une dépendance</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Performance et passage à l'échelle</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">État en mémoire qui casse entre instances, listes non paginées, requêtes N+1, traitements lents dans la requête</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Build, déploiement et exploitation</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Exécutions non figées, aucun pipeline CI, conteneurs lancés en root avec des secrets intégrés, aucun manuel d'exploitation</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Configuration et environnement</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Paramètres codés en dur, variables d'environnement non validées, dérive de configuration</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Tests et qualité</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Couverture de tests automatisés faible ou inexistante</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Confidentialité et conformité</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Données personnelles non minimisées ni chiffrées, aucun mécanisme de suppression, aucune piste d'audit pour les actions sensibles</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Chaque pilier possède sa propre liste de contrôle avec un identifiant, ce qu'exige la vérification et une sévérité par défaut. Le pilier Sécurité est le plus vaste :</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Liste de contrôle du pilier Sécurité (SEC-01 à SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Les listes de contrôle des neuf piliers se trouvent dans l'onglet <strong>Full checklist</strong>.</p>

<p class="mt-4">Chaque vérification reçoit l'un des quatre statuts suivants, avec son raisonnement ainsi que les fichiers et plages de lignes sur lesquels elle s'appuie :</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed :</strong> la vérification est satisfaite.</li>
<li><strong>Warning :</strong> lacune partielle, accompagnée d'une sévérité.</li>
<li><strong>Failed :</strong> lacune manifeste, accompagnée d'une sévérité.</li>
<li><strong>Not applicable :</strong> la vérification ne s'applique pas à votre pile technique, par exemple la sécurité au niveau des lignes lorsqu'il n'y a aucune base de données exposée au client.</li>
</ul>

<p class="mt-6">Le <strong>score de préparation à la production</strong> correspond à la part des vérifications applicables réussies, les avertissements comptant pour moitié, noté de A à E :</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">La sévérité ne modifie pas le score. Elle détermine l'ordre dans lequel corriger les problèmes.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Échelle de notation de préparation à la production (A à E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Exemple tiré du blog :</strong> une application de messagerie React construite avec Lovable, <strong>Natter</strong> (86 fichiers), a été analysée en moins de six minutes et a obtenu le score de <strong>57, note D</strong>. Le constat le plus urgent était que l'identité utilisateur était entièrement fournie par le navigateur, si bien que n'importe quel utilisateur pouvait se faire passer pour un autre. Comme l'application n'avait pas de base de données, une analyse centrée sur la sécurité au niveau des lignes n'aurait rien détecté.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Rapport Production Hardening de Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Étape par étape</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Étape 1 : Démarrer un projet de durcissement</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sur l'écran d'accueil de Think4Ever (<em>« What do you need to understand or change? »</em>), choisissez <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Choisir Production hardening sur l'écran d'accueil" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Importez la base de code de trois façons possibles :</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP :</strong> utilisez un projet local sans connecter de compte de contrôle de version</li>
<li><strong>Public GitHub URL :</strong> collez le lien d'un dépôt public et sélectionnez la branche</li>
<li><strong>Connect a repository :</strong> autorisez un dépôt GitHub, GitLab, Bitbucket, Git ou SVN avec vos identifiants</li>
</ul>
<p class="mt-2">Pour une application Lovable ou Emergent, connectez le dépôt GitHub auquel elle est synchronisée ou exportez le code au format ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Importer la base de code à durcir" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Étape 2 : Laisser Think4Ever cartographier le système</h3>

<p>Think4Ever détecte la pile technique et construit le concept du projet : flux métier (avec le rôle, l'écran et les données de chaque étape), rôles et permissions, ainsi que les objets de données. Les vérifications sont évaluées par rapport à cette carte, afin que l'audit comprenne ce que l'application est censée faire, et pas seulement l'apparence du code. L'audit attend que cette carte soit terminée.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Construction de votre concept à partir de la base de code" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Étape 3 : Exécuter l'audit</h3>

<p>Un agent évaluateur par pilier parcourt ses vérifications. Chaque agent lit le résumé du concept, l'arborescence des fichiers et les fichiers clés tels que les manifestes de dépendances, le Dockerfile, la configuration CI, le README et les points d'entrée, et peut demander d'autres fichiers sources. La progression s'affiche en direct et vous pouvez fermer la fenêtre pendant l'exécution.</p>

<p class="mt-4">L'audit est une <strong>lecture statique du code source</strong>. Il ne compile pas, n'exécute pas et ne teste pas votre application. Les valeurs des fichiers <code>.env</code> sont masquées pour les évaluateurs, qui ne voient que les noms des variables.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Audit de votre base de code pour la production" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Étape 4 : Lire le rapport</h3>

<p>L'en-tête du rapport indique le score et la note, le nombre de vérifications par statut, un résumé en langage clair des problèmes les plus urgents, la pile détectée, le nombre de fichiers analysés et le modèle utilisé. Utilisez <strong>Report Filters</strong> pour afficher les vérifications en échec, en avertissement, réussies ou non applicables. Chaque résultat cite les fichiers et lignes sur lesquels il repose.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Score de préparation à la production et résumé des constats" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Utilisez <strong>PDF</strong> pour exporter le rapport à destination de votre équipe ou de vos auditeurs. Les exécutions passées restent dans l'historique des audits.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Rapport complet d'audit et bouton Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Étape 5 : Corriger les constats</h3>

<p>Cliquez sur <strong>Fix findings</strong> pour corriger toutes les vérifications en échec ainsi que les avertissements de sévérité critique et élevée, jusqu'à 12 à la fois, ou sur <strong>Fix this check</strong> pour un constat unique. Choisissez ensuite qui réalise le travail :</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Cliquer sur Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Choisir comment corriger les constats" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Agent développeur Think4Ever</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Votre propre agent de codage</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Comment</td>
<td class="p-3 border border-gray-200">S'exécute en mode DEV dans Think4Ever</td>
<td class="p-3 border border-gray-200">Copiez la demande de correction dans Claude Code, Cursor ou Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Contrôle</td>
<td class="p-3 border border-gray-200">Affiche un plan listant chaque fichier qu'il va créer, modifier ou supprimer et quelles vérifications chaque changement corrige. Rien ne change tant que vous ne cliquez pas sur <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Votre outil modifie votre copie locale selon ses propres règles d'approbation</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Coût</td>
<td class="p-3 border border-gray-200">Utilise des crédits Think4Ever</td>
<td class="p-3 border border-gray-200">Utilise votre propre abonnement, sans crédits Think4Ever</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Enregistrement</td>
<td class="p-3 border border-gray-200">Écrit dans les fichiers de l'espace de travail. Commitez et poussez depuis <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">Réimportez le code corrigé dans Think4Ever avant de relancer l'audit</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Examiner les changements prévus et Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La demande de correction pour les outils externes inclut les constats, les preuves, les recommandations et les appels Think MCP qui récupèrent les résultats complets et les règles de notation.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Étape 6 : Relancer avant chaque mise en production</h3>

<p>Cliquez sur <strong>Run again</strong> après chaque série de corrections et avant chaque livraison. La nouvelle analyse vérifie vos correctifs et détecte les régressions, comme un secret revenu dans le code ou une vérification d'autorisation supprimée. Vous pouvez aussi lancer des analyses depuis l'API REST (<code>POST /v1/projects/{id}/hardening/run</code>) ou via MCP, par exemple depuis un pipeline CI.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Parcours recommandé vers la production</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Exécutez l'analyse de sécurité propre à votre créateur, par exemple les vérifications avant publication de Lovable.</li>
<li>Durcissez l'application avec Think4Ever sur l'ensemble des neuf piliers.</li>
<li>Relancez l'audit Think4Ever avant chaque mise en production.</li>
<li>Réalisez un test d'intrusion avant les versions majeures.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Est-ce que cela remplace l'analyse intégrée de mon créateur d'applications ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Continuez à l'utiliser. Production Hardening couvre les neuf piliers, pas seulement la sécurité, et fonctionne sur du code de n'importe quelle provenance.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Le rapport constitue-t-il une certification SOC 2 ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Il constitue une preuve de ce qui a été vérifié et constaté, ce qui aide lors des audits SOC 2 et RGPD, mais il ne remplace pas l'attestation d'un auditeur indépendant.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Est-ce que cela remplace un test d'intrusion ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Il lit le code source sans exécuter l'application. Réalisez un test d'intrusion avant les versions majeures.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Qu'advient-il de mon code ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>L'audit lit uniquement la copie importée dans votre espace de travail Think4Ever. Il ne se connecte jamais à votre ordinateur ni à votre dépôt d'origine. Les évaluateurs voient un résumé, l'arborescence des fichiers et un ensemble limité de fichiers, avec les valeurs <code>.env</code> masquées. Les fichiers de plus de 400 Ko ne sont jamais lus.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Dois-je tout corriger à l'intérieur de Think4Ever ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Vous pouvez envoyer les constats vers Claude Code, Cursor ou Codex et les corriger dans votre propre environnement sans consommer de crédits Think4Ever. Consultez <a href="/fr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Comment : concevoir dans Think, coder dans Claude</a> pour connecter votre outil.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Le score va-t-il augmenter après mes corrections ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Relancez l'audit. Chaque exécution est conservée avec son propre score et ses verdicts, afin de suivre vos progrès et repérer les régressions.</p>
</div>
</details>
</div>
</section>

</div>
