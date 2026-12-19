---
title: "Comment : concevoir dans Think, coder dans Codex"
date: '2026-10-15'
description: "Apprenez à connecter OpenAI Codex à Think4Ever via MCP, à concevoir votre application et à générer votre projet en local."
category: "Développement"
readTime: "5 min de lecture"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vue d'ensemble</h2>
<p>Vous concevez l'application dans Think4Ever, depuis l'intention métier jusqu'au plan approuvé et aux écrans UI. Ensuite, OpenAI Codex la construit sur votre ordinateur en lisant la conception depuis Think4Ever via MCP. Think4Ever reste la source de vérité de la conception pendant que Codex écrit et teste le code, sur votre propre abonnement OpenAI.</p>

<p class="mt-4">Ce guide suit un exemple réel, <strong>AppointFlow</strong> : un système de prise de rendez-vous qui met en relation clients et prestataires, avec des tableaux de bord distincts pour les clients, les prestataires et les administrateurs. Il couvre :</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>La conception de l'application à partir de l'intention et l'approbation du plan</li>
<li>Le choix d'un thème et la génération des écrans UI</li>
<li>La connexion de Codex à Think4Ever</li>
<li>La transmission d'un brief de construction à Codex et la vérification de ce qu'il produit</li>
</ul>

<p class="mt-4">La même approche fonctionne avec Claude Code. Voir <a href="/fr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Comment : concevoir dans Think, coder dans Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Avant de commencer</h2>
<p>Vous aurez besoin de :</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Un compte Think4Ever</li>
<li>Codex installé et connecté avec votre compte OpenAI</li>
<li>Node.js, afin que Codex puisse exécuter le pont npx qui le relie à Think4Ever</li>
<li>Un dossier vide sur votre ordinateur pour l'application</li>
</ul>

<p class="mt-4">Gardez les jetons d'accès hors des captures d'écran et hors du contrôle de version.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Étape 1 : Concevoir l'application dans Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Choisir Design from intent.</strong> Créez un projet et sélectionnez <strong>Design from intent &rarr; Design a system</strong>. Ce parcours transforme un objectif métier en une conception système vérifiable avant qu'une seule ligne de code soit écrite.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Choisir Design from intent dans Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Décrire l'objectif métier.</strong> Indiquez ce que l'application doit accomplir : les utilisateurs, les flux principaux, les contraintes métier, la pile technique souhaitée, les intégrations et les critères de réussite. Joignez des spécifications ou des maquettes si elles sont utiles. Cliquez ensuite sur <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Décrire l'objectif métier" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Trancher les premières décisions.</strong> Think4Ever signale les conflits et les choix ouverts dans votre description, comme une incompatibilité de pile technique, l'ORM, le modèle de paiement et les canaux de notification. Sélectionnez l'option voulue pour chacun afin que la conception ne repose pas sur des hypothèses implicites, puis cliquez sur <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Trancher les premières décisions" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Parcourir les cycles de Requirements Analysis.</strong> Chaque cycle pose des questions plus précises, par exemple comment les créneaux de réservation sont générés, comment fonctionnent les acomptes ou si les clients peuvent réserver en tant qu'invités. Choisissez l'option correspondante, ajoutez votre propre réponse avec <strong>Add new item</strong>, ou cochez <strong>Let AI decide</strong> uniquement lorsque le choix n'a vraiment pas d'importance. Cliquez sur <strong>Submit Answers</strong> après chaque cycle.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Cycle 1 de Requirements Analysis" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Cycle 2 de Requirements Analysis" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Approuver le plan.</strong> Passez en revue les objectifs, rôles, règles, flux et décisions techniques assemblés. Corrigez tout ce qui est incomplet ou contradictoire, puis cliquez sur <strong>Approve &amp; Build</strong>. C'est le passage de la définition produit à la conception générée.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Approuver le plan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Choisir un thème.</strong> Sélectionnez le thème visuel adapté au produit. Cliquez sur <strong>Full Demo</strong> pour explorer un thème, puis sur <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Choisir un thème" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Générer l'interface utilisateur.</strong> Lancez la construction UI et attendez qu'elle se termine. Les écrans apparaissent au fur et à mesure. AppointFlow a obtenu 21 écrans couvrant les parcours client, prestataire et administrateur.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Générer les écrans UI" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Passer en revue les écrans.</strong> Ouvrez <strong>UI Designs</strong> et vérifiez la galerie ainsi que la maquette interactive <strong>Preview Designs</strong> sur tous les parcours principaux. Corrigez les écrans manquants ou les décisions produit dans Think4Ever avant de commencer à coder.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Passer en revue les écrans UI" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Étape 2 : Connecter Codex à Think4Ever</h2>

<p>Vous vous connectez une seule fois. Ensuite, chaque session Codex sur votre ordinateur peut lire vos conceptions Think4Ever.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dans votre projet Think4Ever, ouvrez <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Cliquez sur <strong>Create token</strong> et copiez-le immédiatement. Il n'est affiché qu'une seule fois. Gérez ou révoquez vos jetons plus tard sous <strong>API &rarr; Access Tokens</strong>.</li>
<li>Copiez le bloc de configuration généré dans votre fichier de configuration Codex, <code>~/.codex/config.toml</code>. Codex accède au serveur HTTP de Think4Ever via le pont mcp-remote. Le bloc ressemble à ceci, avec votre propre adresse de serveur et votre jeton :</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>Enregistrez le fichier et redémarrez Codex. Les outils think4ever se chargent dans la nouvelle session.</li>
<li>Vérifiez la connexion : demandez à Codex de lister ses outils think4ever ou de nommer votre projet actif.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="Panneau MCP and Tools — Codex dans Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ne commitez jamais le jeton dans votre dépôt.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Étape 3 : Donner le brief de construction à Codex</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Choisir Build with Codex.</strong> Dans UI Designs, cliquez sur <strong>Build UI</strong>. Sous <strong>How do you want to build it?</strong>, choisissez <strong>Codex</strong>. Codex construit l'application sur votre ordinateur avec votre abonnement OpenAI, sans consommer de crédits Think4Ever.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Choisir Build with Codex dans UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Copier le brief.</strong> Le panneau Codex récapitule la connexion unique (avec un lien vers <strong>Open the connection guide</strong>) et affiche un brief de construction propre au projet. Cliquez sur <strong>Copy the brief</strong>. Ce brief nomme votre projet et votre concept, et demande à Codex de charger le concept actif, les exigences techniques, chaque bloc de concept et chaque écran UI avant d'écrire du code. Copiez-le à nouveau chaque fois que vous changez de projet ou reconstruisez le concept.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Copier le brief de construction depuis le panneau Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Ouvrir un dossier de projet vide.</strong> Dans Codex, créez ou sélectionnez un dossier vide et ouvrez-le comme racine du projet. Codex y écrit l'application ainsi que ses instructions projet.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Ouvrir un dossier de projet vide dans Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Coller le brief et l'envoyer.</strong> Démarrez une nouvelle tâche, collez l'intégralité du brief et envoyez-le. Laissez Codex charger la conception depuis Think4Ever avant qu'il ne crée le moindre fichier. Le brief demande également à Codex de poser des questions plutôt que de deviner lorsque la spécification est ambiguë, et de vérifier son code par rapport à la liste de contrôle de durcissement de Think4Ever avant de considérer la construction comme terminée.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Coller le brief et l'envoyer à Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Étape 4 : Construire et vérifier l'application</h2>

<p>Codex génère la structure de l'application, installe les dépendances, exécute ses vérifications et compare le résultat avec la conception Think4Ever. N'approuvez chaque commande que lorsqu'elle correspond à votre projet et à votre environnement.</p>

<p class="mt-4">Une fois terminé, vérifiez que :</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>La pile technique correspond aux exigences techniques Think4Ever</li>
<li>Chaque écran important dans Think4Ever dispose d'une route ou d'un état d'application</li>
<li>Les rôles, permissions, validations, états d'erreur et règles métier sont appliqués dans le code</li>
<li>La mise en page, les formulaires, la navigation et le comportement responsive correspondent aux écrans UI</li>
<li>Les tests et le build de production réussissent, et l'application démarre depuis un dépôt propre</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Prompts de suivi utiles</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>« Compare l'application actuelle avec chaque écran UI Think et liste les écarts restants avant de modifier le code. »</em></li>
<li><em>« Exécute les tests et le build de production, corrige les erreurs, puis résume les commandes et les résultats. »</em></li>
<li><em>« Recharge les définitions de rôles Think et vérifie chaque route pour repérer toute vérification de permission manquante. »</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Dépannage</h2>

<p class="mt-4"><strong>Codex ne voit pas les outils think4ever.</strong> Redémarrez Codex après avoir modifié <code>config.toml</code>. Si le pont ne démarre pas, vérifiez que Node.js et npx sont installés.</p>

<p class="mt-4"><strong>Erreurs d'authentification.</strong> Créez un nouveau jeton dans Think4Ever, remplacez l'ancien dans <code>config.toml</code> et redémarrez Codex. Révoquez tout jeton exposé.</p>

<p class="mt-4"><strong>Codex ouvre la mauvaise conception.</strong> Copiez un nouveau brief de construction et vérifiez ses identifiants de projet et de concept.</p>

<p class="mt-4"><strong>L'application dérive de la conception.</strong> Demandez à Codex de recharger les écrans et règles métier Think4Ever concernés avant de modifier davantage le code.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Références</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/fr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Comment : concevoir dans Think, coder dans Claude</a>, le même flux de travail avec Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Documentation MCP OpenAI Codex</a></li>
</ul>
</section>

</div>
