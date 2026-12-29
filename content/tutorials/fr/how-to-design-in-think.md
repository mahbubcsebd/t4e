---
title: "Comment : concevoir dans Think, coder dans Claude"
date: "2026-10-07"
description: "Apprenez à connecter Claude Code à Think4Ever via MCP, à choisir votre mode de construction et à développer votre projet."
author: "Sunil"
category: "Développement"
readTime: "5 min de lecture"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vue d'ensemble</h2>
<p>Think4Ever conserve la conception de votre projet : concepts, exigences, flux, écrans UI et tâches. Claude Code écrit le code. Le serveur Think MCP relie les deux, afin que Claude Code lise votre conception Think et construise l'application en s'y conformant.</p>

<p class="mt-4">Ce guide vous montre comment :</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Connecter un projet Claude Code à Think4Ever en environ deux minutes</li>
<li>Choisir comment et où le code est construit</li>
<li>Construire, tester et exécuter l'application sur une URL publique Think4Ever</li>
<li>Garder Think4Ever et votre code synchronisés</li>
</ul>

<p class="mt-4">Les mêmes étapes fonctionnent avec tout agent de codage prenant en charge MCP, comme Cursor ou OpenAI Codex.</p>

<p class="mt-4"><strong>À qui s'adresse ce guide.</strong> Si vous travaillez seul sur un petit projet, Claude Code seul peut suffire. Utilisez Think4Ever avec Claude Code lorsque plusieurs développeurs partagent un projet, ou lorsque vous avez besoin de visualiser et de maîtriser les flux métier sous-jacents. Think4Ever conserve le « cerveau » partagé du projet, afin que les membres de l'équipe puissent travailler en parallèle depuis leurs propres sessions Claude Code.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Comment les composants se connectent" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Comment les composants se connectent</figcaption>
</figure>

<p>Claude Code lit la conception depuis votre projet Think4Ever et écrit le code dans l'espace de travail Think4Ever, où l'application s'exécute.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Avant de commencer</h2>
<p>Vous avez besoin de :</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Un compte Think4Ever et un projet dont le concept est en place (exigences, flux et, idéalement, écrans UI)</li>
<li>Claude Code installé sur Windows ou macOS</li>
<li>Un dossier vide sur votre ordinateur pour ce projet</li>
<li>Optionnel : Git ou un autre système de contrôle de version, si vous souhaitez conserver le code dans votre propre dépôt</li>
</ul>

<p class="mt-4"><strong>Astuce :</strong> concevez les écrans UI dans Think4Ever avant de commencer à coder. L'application de démonstration a sauté cette étape, donc Claude Code a conçu les écrans lui-même. Lorsque les écrans sont d'abord planifiés dans Think4Ever, l'application est construite écran par écran en s'appuyant dessus et le résultat est nettement meilleur.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Étape 1 : Connecter Claude Code à Think4Ever</h2>
<p>Vous vous connectez une fois par projet. Cela prend environ deux minutes.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Créez un dossier pour le projet sur votre ordinateur, ouvrez un terminal, exécutez <code>cd</code> vers ce dossier et lancez Claude Code.</li>
<li>Dans Think4Ever, ouvrez votre projet et choisissez <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Menu MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Cliquez sur <strong>Create token</strong> et copiez immédiatement le jeton. Il n'est affiché qu'une seule fois. Vous pouvez gérer ou révoquer vos jetons plus tard sous <strong>API → Access Tokens</strong>.</li>
<li>Copiez la commande <strong>Add the server</strong> depuis la même page. Elle ressemble à ceci :</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Page MCP Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Collez la commande dans votre terminal, ou directement dans Claude Code et laissez-le l'exécuter. Claude Code confirme que le serveur MCP Think4Ever est ajouté et connecté.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Configuration de Claude Code dans le terminal" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Redémarrez Claude Code dans le même dossier. Les outils d'un nouveau serveur MCP ne se chargent que dans une nouvelle session. Vous pouvez aussi exécuter <code>/mcp</code> pour confirmer qu'ils sont chargés.</li>
<li>Vérifiez la connexion. Demandez à Claude Code quelque chose comme <em>« Est-ce que tu vois mon projet Think4Ever ? »</em> Il doit nommer votre projet.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Vérification de la connexion avec Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pour partager la configuration avec votre équipe, la même page propose également <code>--scope user</code> (disponible dans tous les projets) ainsi qu'un fichier <code>.mcp.json</code> que vous pouvez commiter dans le dépôt. Ne mettez jamais votre jeton dans un fichier que vous validez. Faites lire le jeton par le fichier partagé depuis une variable d'environnement, et que chaque personne crée son propre jeton.</p>

<p class="mt-4">Une fois connecté, Claude Code peut utiliser les outils Think MCP pour lire et modifier votre projet :</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Domaine</th><th class="px-6 py-3 border border-gray-200">Ce que l'agent peut faire</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projets</td><td class="px-6 py-4 border border-gray-200">Lister, consulter, créer et mettre à jour des projets</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept</td><td class="px-6 py-4 border border-gray-200">Récupérer le concept actif, lister les options technologiques</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Tâches</td><td class="px-6 py-4 border border-gray-200">Lister les tâches, consulter une tâche</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Fichiers</td><td class="px-6 py-4 border border-gray-200">Obtenir l'arborescence, rechercher des fichiers, rechercher dans les fichiers, rechercher et remplacer, supprimer des fichiers</td></tr>
</tbody>
</table>
</div>

<p>Pour voir tous les outils, ouvrez <strong>MCP & Tools → Tools & Test</strong> dans votre projet Think4Ever et cliquez sur <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Liste des outils MCP" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Étape 2 : Choisir comment construire</h2>
<p>Demandez à Claude Code comment vous pouvez développer ce projet, par exemple : <em>« Quelles options de développement avons-nous ? »</em> Vous n'avez pas besoin de préciser local ou cloud. Le serveur Think MCP informe déjà Claude Code des options disponibles et les liste pour vous.</p>

<p class="mt-4">Dans chaque scénario, vous concevez dans Think4Ever. Ce qui change, c'est qui écrit le code et où il s'exécute.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Scénario</th>
<th class="px-6 py-3 border border-gray-200">Qui construit</th>
<th class="px-6 py-3 border border-gray-200">Où cela s'exécute</th>
<th class="px-6 py-3 border border-gray-200">Consommation IA</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Concevoir dans Think4Ever, construire dans Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Les agents Think4Ever (Developer, Database, Security, Test Cases et d'autres) écrivent le code à partir de votre conception</td>
<td class="px-6 py-4 border border-gray-200">Cloud Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Crédits IA Think4Ever</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Concevoir dans Think4Ever, construire localement avec Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Claude Code lit la conception via MCP et construit l'application dans votre dossier local</td>
<td class="px-6 py-4 border border-gray-200">Votre machine. Vous exécutez le serveur applicatif, la base de données et les services localement (par exemple Node et MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Votre abonnement Claude Code</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Concevoir dans Think4Ever, construire dans le cloud Think4Ever via Claude Code (recommandé)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code lit la conception et écrit le code directement dans votre espace de travail Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Outils cloud Think4Ever : serveur applicatif, base de données, services et URL publique</td>
<td class="px-6 py-4 border border-gray-200">Votre abonnement Claude Code</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code peut utiliser ses propres noms pour ces options. Dans la démonstration, il les a appelées « Develop inside Think4Ever » (scénario 1), « Develop locally with me » (scénario 2) et « Hybrid » (scénario 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Options de développement dans Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Recommandé : scénario 3.</strong> Claude Code réalise le développement sur votre propre abonnement, et Think4Ever conserve la conception, l'application hébergée et sa base de données au même endroit partagé par votre équipe.</p>

<p class="mt-4">Pour le scénario 3, Claude Code vous demande ensuite <strong>comment le code doit être construit dans Think4Ever</strong>. Choisissez <strong>I write it into Think4Ever</strong>. Claude Code écrit alors chaque fichier directement dans votre espace de travail Think4Ever. Les autres options confient le codage aux agents Think4Ever, ce qui correspond au scénario 1 et consomme des crédits IA Think4Ever.</p>

<p class="mt-4">Si Claude Code commence malgré tout à écrire des fichiers localement, dites-lui <em>« pas localement »</em>. Il vous demande s'il doit supprimer le squelette local et passe à l'écriture dans Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Choisir comment le code est construit" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Étape 3 : Construire, tester et exécuter l'application</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Lancer le développement.</strong> Demandez à Claude Code de commencer la construction. Il écrit les fichiers dans votre projet Think4Ever, et vous pouvez les voir apparaître dans l'explorateur de fichiers du projet au fur et à mesure.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Voir les fichiers apparaître dans Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Démarrer le service.</strong> Demandez à Claude Code de démarrer le service. Think4Ever héberge l'application et vous fournit une URL publique que tout le monde peut ouvrir. Partagez cette URL avec Claude Code.</li>
<li><strong>Laisser Claude Code la tester.</strong> Claude Code ouvre l'URL publique dans un navigateur, vérifie les pages et corrige les bugs qu'il trouve. Tout le débogage s'effectue dans Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code testant l'application" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Ajouter des données de démonstration.</strong> Une nouvelle application est vide. Demandez à Claude Code d'<em>« ajouter aussi des données de démonstration »</em>. Dans la démo, il a ajouté un script d'amorçage avec des artistes et des morceaux de démonstration accompagnés de pochettes.</li>
<li><strong>Laisser Think4Ever corriger aussi les problèmes.</strong> L'agent Think4Ever peut détecter des problèmes dans le code soumis par Claude Code. Soumettez-les pour correction depuis Think4Ever. Ici, deux agents travaillent sur le même projet.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever et Claude Code travaillant ensemble" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Passer en revue et itérer.</strong> Ouvrez l'URL publique, vérifiez l'application et demandez à Claude Code toute modification de conception ou de fonctionnalité.</li>
</ol>

<p class="mt-4"><strong>Contrôler l'intensité de réflexion de Claude Code.</strong> Dans Claude Code, vous pouvez définir le niveau d'effort (par exemple high, medium ou max). Un effort plus élevé implique un raisonnement plus long à chaque étape et une consommation de jetons plus importante.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Astuces et dépannage</h2>

<p class="mt-4"><strong>Claude Code construit en local alors que j'ai demandé de construire dans Think4Ever.</strong> Claude Code ne suit pas toujours les instructions. Il peut d'abord construire et tester sur votre machine, puis pousser vers Think4Ever. Si vous ne voulez pas cela, dites clairement dès le début : <em>« N'exécute rien localement. Construis et exécute uniquement dans Think4Ever. »</em> Rappelez-le-lui s'il dérive.</p>

<p class="mt-4"><strong>Deux agents écrasent mutuellement leur code.</strong> Ne laissez pas Claude Code et l'agent Think4Ever modifier les mêmes fichiers en même temps. Attendez que l'un ait terminé, ou arrêtez-le, avant que l'autre ne commence.</p>

<p class="mt-4"><strong>L'application dans Think4Ever n'affiche pas mes dernières modifications.</strong> Claude Code est peut-être encore en cours de déploiement, ou il a construit en local sans avoir encore poussé. Attendez la fin du déploiement, puis relancez l'application dans Think4Ever.</p>

<p class="mt-4"><strong>Les liens pointent vers une base de données locale après le déplacement du code.</strong> Le code écrit initialement pour votre machine (liens vers la base de données, chaînes de connexion) doit être mis à jour avant de s'exécuter dans Think4Ever. Demandez à Claude Code de les adapter à l'environnement Think4Ever.</p>

<p class="mt-4"><strong>Le concept de Think4Ever n'est plus à jour après le codage.</strong> Demandez à Think4Ever de lancer une nouvelle analyse du code. Il met à jour la structure du projet et les concepts pour refléter le code réel.</p>

<p class="mt-4"><strong>Contrôle de version.</strong> Vous avez deux choix : garder le code en local et connecter Git ou SVN depuis votre machine, ou utiliser le contrôle de version de Think4Ever. Choisissez ce qui convient à votre équipe.</p>

<p class="mt-4"><strong>Travailler en équipe.</strong> Donnez accès au projet Think4Ever à vos coéquipiers. Chacun connecte sa propre session Claude Code (Étape 1) et travaille en parallèle sans perturber le travail des autres.</p>

<p class="mt-4"><strong>Autres agents de codage.</strong> Cursor, OpenAI Codex et les autres agents qui prennent en charge MCP se connectent de la même manière et disposent des mêmes outils Think MCP.</p>
</section>

</div>