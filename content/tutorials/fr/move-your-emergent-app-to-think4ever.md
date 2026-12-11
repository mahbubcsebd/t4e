---
unlisted: true
title: "Comment : transférer votre app Emergent vers Think4Ever et générer un rapport Production Hardening"
seoTitle: "Transférer votre app Emergent et l'auditer (Think4Ever)"
date: "2026-12-09"
description: "Transférez votre application Emergent vers Think4Ever, connectez MongoDB, publiez en HTTPS et lancez un audit Production Hardening."
author: "Sunil"
category: "Migration"
readTime: "11 min de lecture"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vue d'ensemble</h2>

<p class="mt-4">Vous pouvez désormais transférer une application construite avec Emergent vers Think4Ever. Il s'agit d'une application web dotée de son propre serveur et d'une base de données MongoDB. <strong>Vous apportez le code, indiquez l'adresse de votre propre base de données et cliquez sur Publish.</strong> Environ une minute plus tard, l'application est en ligne à sa propre adresse, avec ses pages et son serveur réunis, et vous la faites évoluer ici par la suite.</p>

<p class="mt-4">Ce guide suit un exemple concret, un tableau de tâches pour une équipe.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Ce dont vous avez besoin :</strong> le code de votre application dans un dépôt GitHub (Emergent l'y enregistre) et votre propre base de données MongoDB. Une offre gratuite sur MongoDB Atlas suffit.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce que Think4Ever fait automatiquement</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconnaît que l'application a été créée avec Emergent, avec sa partie web et sa partie serveur.</li>
<li>Identifie les paquets réellement utilisés par la partie serveur et installe ceux-ci.</li>
<li>Exécute la partie serveur à la même adresse que les pages, comme elle fonctionnait dans Emergent.</li>
<li>Choisit le nom de la base de données et génère le secret avec lequel l'application signe ses sessions de connexion.</li>
<li>Vérifie l'adresse de votre base de données avant de lancer la moindre compilation.</li>
<li>Compile l'application, lui attribue une adresse en HTTPS et la met en ligne.</li>
<li>Interroge l'application publiée pour vérifier que sa partie serveur a démarré et que la base de données répond, puis vous informe du résultat.</li>
</ul>

<p class="mt-4">Créez un compte Think4Ever sur <a href="/fr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> avant de commencer.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce qui est transféré et ce qui reste sur place</h2>

<p class="mt-4">Certaines parties de votre application suivent le code. D'autres restent dans Emergent, et vous les remplacez par vos propres services.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Élément de votre app</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Après la migration</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Le code de l'application, partie web et partie serveur</td>
<td class="py-3 px-4 text-gray-800">Dans votre projet Think4Ever. Vous le modifiez ici désormais.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">La base de données</td>
<td class="py-3 px-4 text-gray-800">Votre propre base de données MongoDB. L'application y configure d'elle-même ce dont elle a besoin.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Les données et fichiers importés dans Emergent</td>
<td class="py-3 px-4 text-gray-800">Ils restent sur place : Emergent ne permet pas d'accéder à sa base de données depuis l'extérieur. La nouvelle base démarre vide.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">La clé IA d'Emergent</td>
<td class="py-3 px-4 text-gray-800">Elle ne fonctionne qu'à l'intérieur d'Emergent. Vous saisissez votre propre clé du service d'IA utilisé par votre application ; la fenêtre indique lequel.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Connexion via la page propre d'Emergent</td>
<td class="py-3 px-4 text-gray-800">Cette page appartient à Emergent et n'est pas transférée. Demandez à l'agent ici d'ajouter votre propre système de connexion.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 1 : Sortir le code d'Emergent</h2>

<p class="mt-4">Emergent transmet l'ensemble du projet via GitHub. Vous n'avez à le faire qu'une seule fois.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dans Emergent, ouvrez votre projet. Cliquez sur le bouton <strong>+</strong> en bas à gauche de la zone de message et choisissez <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Le menu + dans Emergent avec Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Autorisez Emergent à accéder à votre compte GitHub, choisissez ou créez un dépôt et cliquez sur <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Le dépôt est maintenant dans votre compte GitHub. Vous aurez besoin de son adresse à l'étape 3. Si vous préférez un fichier, ouvrez le dépôt sur GitHub et choisissez <strong>Code</strong>, puis <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> fait partie des offres payantes d'Emergent. Sur l'offre gratuite, Emergent affiche les fichiers mais ne permet pas de les exporter.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 2 : Créer une base de données</h2>

<p class="mt-4">Dans Emergent, la base de données de votre application est hébergée par Emergent. Ici, l'application utilise une base MongoDB qui vous appartient. Si vous en avez déjà une, récupérez sa chaîne de connexion et passez directement à l'étape 3. Sinon, en créer une gratuitement prend quelques minutes :</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sur <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>, créez un compte et un cluster, et choisissez <strong>Free</strong>. MongoDB Atlas crée un utilisateur de base de données pour vous et n'affiche son mot de passe qu'une seule fois : conservez-le.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Ouvrez <strong>Network Access</strong>, cliquez sur <strong>Add IP Address</strong>, saisissez <code>0.0.0.0/0</code> et cliquez sur <strong>Confirm</strong>. Votre application s'exécute sur un hébergeur sans adresses IP fixes ; la base doit donc accepter les connexions de partout, protégée par le nom d'utilisateur et le mot de passe.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry dans MongoDB Atlas avec 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Ouvrez votre cluster, cliquez sur <strong>Connect</strong>, choisissez <strong>Drivers</strong> et copiez la chaîne de connexion. Remplacez <code>&lt;db_password&gt;</code> par le mot de passe de l'utilisateur de la base de données.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Connexion au cluster avec la chaîne Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 3 : Importer le code dans Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dans Think4Ever, cliquez sur <strong>Create New Project</strong>. Sur le premier écran, choisissez <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Choisir Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Choisissez d'où provient le code : <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> pour un dépôt privé, ou <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Choisir la provenance du code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Collez l'adresse du dépôt ou sélectionnez le ZIP, puis cliquez sur <strong>Import</strong>. L'importation prend quelques secondes.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Importer votre projet sous forme de ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 4 : Publier</h2>

<p class="mt-4">Une fois le code importé, la fenêtre <strong>Publish App</strong> s'ouvre automatiquement. La première ligne indique ce qu'elle a détecté : une application React avec un serveur Python, créée avec Emergent, avec MongoDB. En dessous, la fenêtre précise ce qui n'est pas repris. Elle ne demande qu'une chose.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Fenêtre Publish App avant la saisie de la chaîne de connexion" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Choisissez l'adresse. Un nom est déjà prérempli ; modifiez-le si vous le souhaitez. La ligne sous le champ indique immédiatement si l'adresse est disponible.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Collez la chaîne de connexion de l'étape 2 dans <strong>MongoDB connection string</strong>. Elle est transmise directement à l'environnement où s'exécute votre application ; Think4Ever ne la conserve pas.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Cliquez sur <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Fenêtre Publish App avec la chaîne de connexion saisie" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La chaîne de connexion est contrôlée avant toute compilation. Si le texte générique du mot de passe est encore présent, ou s'il s'agit de l'adresse interne qu'Emergent utilisait sur sa propre machine, la fenêtre le signale aussitôt et rien n'est publié.</p>

<p class="mt-4">La fenêtre affiche chaque étape. Cela prend environ une minute. Vous pouvez fermer la fenêtre ; la publication continue.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Progression de la publication : préparation, lecture, envoi, compilation, mise en ligne" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 5 : Votre application est en ligne</h2>

<p class="mt-4">La fenêtre affiche l'adresse. Dessous, Think4Ever indique ce qu'il a constaté en interrogeant l'application publiée : la partie serveur répond, tout comme sa base de données.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="L'application est en ligne et son serveur ainsi que sa base répondent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Si la base de données ne répond pas, ce même emplacement indique pourquoi et ce qu'il faut modifier, le plus souvent la règle de l'étape 2 sous <strong>Network Access</strong> ou le mot de passe dans la chaîne de connexion.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Le tableau de tâches à sa nouvelle adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">L'application à sa nouvelle adresse.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 6 : Modifier l'application</h2>

<p class="mt-4">Cliquez sur le bouton <strong>Dev Mode</strong>. Les fichiers de votre application s'affichent à droite, la discussion avec l'agent développeur à gauche, et le haut de la page indique où l'application est en ligne.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode avec la discussion de l'agent développeur et les fichiers de l'application" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Demandez une modification avec vos propres mots, comme vous le faisiez dans Emergent. Indiquez la modification et le souhait de la mettre en ligne dans un seul message :</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Ajoute une priorité aux tâches : Low, Normal ou High. Permets de la choisir lors de l'ajout d'une tâche (Normal par défaut), enregistre-la avec la tâche et affiche-la à côté du responsable dans la liste. Mets ensuite à jour l'application en ligne.</p>
</blockquote>

<p class="mt-4">L'agent montre d'abord ce qu'il va faire. <strong>Rien ne change tant que vous ne cliquez pas sur Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Le plan de l'agent avec Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ensuite, il modifie le code et met à jour l'application en ligne. Cette modification a touché les deux parties de l'application : la partie serveur enregistre désormais la priorité avec chaque tâche, et la partie web la demande et l'affiche. Dans cet exemple, cela a pris environ deux minutes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="L'agent rapporte les modifications sur la partie serveur et la partie web" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Le tableau de tâches avec le nouveau champ de priorité" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">L'application à son adresse, avec la modification.</figcaption>
</figure>

<p class="mt-4">Si vous demandez une modification sans demander sa mise en ligne, l'agent modifie uniquement le code. Mettez-la en ligne plus tard avec <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 7 : Tester l'application</h2>

<p class="mt-4">Demandez dans la même discussion :</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste l'application en ligne : ajoute une tâche intitulée « Appeler le fournisseur », responsable « Anna », n'importe quelle échéance et priorité High. Vérifie qu'elle apparaît dans la liste avec sa priorité, puis marque-la comme terminée et vérifie qu'elle est comptabilisée sous Done.</p>
</blockquote>

<p class="mt-4">L'agent testeur ouvre votre application publiée dans son propre navigateur, clique à travers les écrans comme le ferait un utilisateur et rapporte ce qui fonctionne et ce qui ne fonctionne pas. Chaque anomalie détectée est enregistrée comme un ticket que vous pouvez confier à l'agent développeur.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="L'agent testeur parcourt l'application en ligne et présente son rapport" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Le testeur travaille sur l'application qui est en ligne : publiez donc toute modification avant de demander un test.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 8 : Démarrer, arrêter et mettre à jour</h2>

<p class="mt-4">Tout se trouve dans une seule fenêtre, <strong>Publish App</strong>. En Dev Mode, elle est dans le menu <strong>Run</strong> ; en Design Mode, sous <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Vous voulez</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Faites ceci</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Démarrer l'application (la mettre en ligne)</td>
<td class="py-3 px-4 text-gray-800">Cliquez sur <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mettre en ligne une modification du code</td>
<td class="py-3 px-4 text-gray-800">Cliquez sur <strong>Update the app</strong>, ou demandez à l'agent : « mets à jour l'application en ligne »</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Arrêter l'application</td>
<td class="py-3 px-4 text-gray-800">Cliquez sur <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">La redémarrer après un arrêt</td>
<td class="py-3 px-4 text-gray-800">Collez à nouveau la chaîne de connexion et cliquez sur <strong>Publish</strong>. L'adresse et le nom de la base sont mémorisés, vos données restent donc en place</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Revenir à un état antérieur des fichiers</td>
<td class="py-3 px-4 text-gray-800">Cliquez sur <strong>Versions</strong> et choisissez celle voulue</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Voir pourquoi une mise à jour n'a pas abouti</td>
<td class="py-3 px-4 text-gray-800">La fenêtre affiche la raison. <strong>Show the build log</strong> ouvre le journal complet</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Utiliser votre propre domaine</td>
<td class="py-3 px-4 text-gray-800">Saisissez-le sous <strong>Your own domain</strong> et cliquez sur <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Changer la base de données ou la clé d'un autre service</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, puis <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> demande confirmation au préalable. L'adresse cesse de répondre au bout d'environ trente secondes. Votre projet, votre code et les données de votre base ne sont pas affectés.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Confirmation Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pour redémarrer l'application, collez la chaîne de connexion et cliquez sur <strong>Publish</strong>. Think4Ever ne conserve pas la chaîne de connexion et la redemande donc une fois ; l'adresse est mémorisée.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App après mise hors ligne de l'application" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 9 : Ce qui fonctionne différemment ici</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>La partie serveur de votre application s'exécute lorsqu'elle répond à une requête. Une tâche planifiée qu'elle exécutait sur sa propre minuterie ou une connexion persistante maintenue ouverte ne s'exécute pas ici ; la fenêtre vous le signale avant la publication si votre application en contient.</li>
<li>Les fichiers que votre application enregistre sur le disque de son serveur sont temporaires ici. Les fichiers importés devant être conservés nécessitent un service de stockage ; l'agent peut en ajouter un.</li>
<li>Toute clé lue par la partie serveur au démarrage apparaît dans la fenêtre sous forme d'un champ dédié. Saisissez-la avant de publier : sans elle, la partie serveur risque de ne pas démarrer, et la fenêtre nomme alors cette clé.</li>
</ul>

<p class="mt-4">Une partie serveur embarquant des bibliothèques très lourdes (apprentissage automatique, navigateur embarqué) peut être trop volumineuse pour s'exécuter ici. La fenêtre vous l'indique en précisant la taille.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 10 : Durcir votre application pour la production</h2>

<p class="mt-4">Votre application est en ligne et vous l'avez testée. Avant de communiquer l'adresse à de vrais utilisateurs, vérifiez que le code est prêt pour eux. Emergent vous a permis d'obtenir rapidement une application fonctionnelle ; Production Hardening vous indique ce qu'il faut pour l'exploiter de manière sûre et fiable.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Ce que fait Production Hardening</h3>

<p class="mt-4">Il analyse votre code par rapport à une liste de contrôle de préparation à la production couvrant neuf piliers : Security ; Configuration &amp; Environment ; Reliability &amp; Error Handling ; Data &amp; Database ; Observability ; Performance &amp; Scalability ; Build, Deploy &amp; Operations ; Testing &amp; Quality ; et Privacy &amp; Compliance. Vous obtenez trois éléments en retour :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>un score et une note de préparation à la production,</li>
<li>un verdict pour chaque vérification, accompagné des preuves trouvées dans votre code,</li>
<li>des demandes de correction à confier à l'agent développeur de Think4Ever ou à votre propre agent de codage.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Rapport Production Hardening : score de préparation, technologies détectées et premières vérifications du pilier Security" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pour en savoir plus sur le rapport, ses piliers et ses vérifications, consultez la <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentation Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Lancer un audit</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sur l'écran d'accueil de Think4Ever, choisissez <strong>Production Hardening</strong>.</li>
<li>Importez le même code que vous avez transféré précédemment : collez l'URL GitHub publique (vous pouvez sélectionner une branche) ou importez un ZIP. Si le dépôt créé pour vous par Emergent est privé, téléchargez-le depuis GitHub en ZIP (<strong>Code → Download ZIP</strong>) et importez ce fichier. Les dépôts privés doivent être importés au format ZIP.</li>
<li>Think4Ever détecte la pile technique (pour cette application, une partie web React avec un serveur Python et MongoDB) et analyse le code pour cartographier ses flux métier, ses rôles et permissions et ses objets de données. L'audit démarre dès que cette carte est prête.</li>
<li>Un agent évaluateur par pilier parcourt ses vérifications, et vous pouvez suivre la progression pilier par pilier. Vous pouvez fermer la fenêtre ; l'audit continue en arrière-plan.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ce que consultent les évaluateurs</h3>

<p class="mt-4">Chaque évaluateur reçoit le résumé du concept, le profil technologique, l'arborescence des fichiers de l'espace de travail et des fichiers clés tels que les manifestes de dépendances, le Dockerfile, la configuration CI, le README et les points d'entrée. Il peut demander des fichiers supplémentaires, jusqu'à trois séries de huit. Les valeurs des fichiers <code>.env</code> sont remplacées uniquement par les noms de variables, les fichiers de plus de 400 Ko ne sont jamais lus et l'ensemble du dépôt n'est jamais envoyé au modèle.</p>

<p class="mt-4">L'audit travaille uniquement sur la copie du code présente dans votre espace de travail Think4Ever. Il ne se connecte jamais à votre ordinateur ni au dépôt d'origine. Le résumé de l'exécution et chaque verdict, avec sa preuve et sa recommandation, sont enregistrés avec votre projet.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Vos secrets restent en dehors de l'audit.</strong> Votre chaîne de connexion MongoDB n'est jamais stockée par Think4Ever, et toutes les clés des fichiers <code>.env</code> sont réduites à leur seul nom avant que quoi que ce soit soit envoyé au modèle.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Lire le rapport</h3>

<p class="mt-4">Chaque vérification aboutit à l'un des quatre statuts suivants :</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Statut</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Signification</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">L'évaluateur a trouvé la preuve que la vérification est satisfaite.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Partiellement satisfaite. Indique une sévérité qui vous aide à prioriser la correction.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Non satisfaite. Indique une sévérité (une valeur par défaut pour la vérification, que l'évaluateur peut ajuster selon le constat précis).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">La vérification ne s'applique pas à la pile détectée ; elle est donc ignorée avant qu'aucun évaluateur ne s'exécute. Une vérification qui se termine sans verdict est enregistrée comme erreur et apparaît également ici.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Chaque résultat explique le raisonnement et cite exactement les fichiers et plages de lignes sur lesquels il repose, afin que vous puissiez ouvrir le code et constater le problème par vous-même. Utilisez les filtres au-dessus de la liste de contrôle pour n'afficher que les vérifications en échec, en avertissement, réussies ou non applicables. Commencez par <strong>Failed</strong>.</p>

<p class="mt-4">L'en-tête du rapport résume l'exécution : score et note, décompte par statut, résumé en langage clair des problèmes les plus urgents, heure de début et durée de l'audit, pile détectée, nombre de fichiers analysés, ainsi que le modèle et le nombre d'appels au modèle utilisés.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Comment le score est calculé</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Le résultat est arrondi à l'entier le plus proche. Les vérifications non applicables et celles sans verdict sont exclues, afin qu'une petite application ne soit pas pénalisée pour des fonctionnalités qu'elle ne possède pas. La sévérité ne modifie pas le score ; elle détermine seulement l'ordre dans lequel vous corrigez les points relevés. Par exemple, 25 vérifications réussies, 6 avertissements et 4 échecs donnent 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Corriger les constats</h3>

<p class="mt-4">Vous pouvez tout corriger d'un coup ou un constat à la fois :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> transmet toutes les vérifications en échec ainsi que les avertissements de sévérité critique et élevée, jusqu'à 12 à la fois.</li>
<li><strong>Fix this check</strong>, à côté de n'importe quel résultat, ne transmet que ce constat précis.</li>
</ul>

<p class="mt-4">Dans les deux cas, vous choisissez ensuite qui effectue la correction.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Option 1 : L'agent développeur de Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>L'agent lit les fichiers cités comme preuves.</li>
<li>Avant de modifier quoi que ce soit, il présente un plan : chaque fichier qu'il va créer, modifier ou supprimer, ce que fait chaque changement et quelles vérifications il résout.</li>
<li>Cliquez sur <strong>Confirm &amp; Apply</strong> pour continuer, ou sur <strong>Reject</strong> pour abandonner le plan. Rien ne change tant que vous ne confirmez pas.</li>
</ol>

<p class="mt-4">Cette option consomme des crédits de la plateforme. L'agent écrit directement dans les fichiers de votre espace de travail Think4Ever et exécute ensuite les tests ou vérifications lint existants du projet, s'il y en a. Il n'ouvre pas de pull request ni de commit à votre place ; commitez et poussez depuis la fenêtre Version Control (GitHub, GitLab ou Bitbucket). Cliquez ensuite sur <strong>Update the app</strong> dans la fenêtre <strong>Publish App</strong> (ou demandez à l'agent de mettre la modification en ligne) pour que les correctifs atteignent votre adresse publique.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Option 2 : Votre propre agent de codage (MCP)</h3>

<p class="mt-4">Copiez la demande de correction dans Claude Code, Cursor ou Codex. Elle contient les constats, les preuves, les correctifs recommandés et les appels thinkMCP que votre outil peut utiliser pour récupérer l'intégralité des résultats et des règles de notation. Votre outil modifie votre copie locale du code avec votre propre abonnement, sans consommer de crédits Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Important :</strong> l'audit analyse toujours la copie du code présente dans votre espace de travail Think4Ever. Si vous corrigez des points localement, réimportez le code ou réécrivez-le via l'API fichiers avant de relancer l'audit. Sinon, la prochaine exécution évaluera l'ancien code.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Vérifier et maintenir le durcissement</h3>

<p class="mt-4">Il n'y a pas d'étape de vérification distincte : c'est l'audit suivant qui fait office de vérification. Cliquez sur <strong>Run again</strong> après chaque série de corrections et avant chaque mise en production. Cela permet de détecter les régressions, comme un secret revenu dans le code ou une vérification d'autorisation supprimée. Les exécutions précédentes restent dans l'historique des audits pour comparer vos scores dans le temps, et <strong>PDF</strong> exporte n'importe quel rapport pour le partager avec votre équipe ou un client.</p>

<p class="mt-4">Production Hardening lit le code, mais ne compile pas, n'exécute pas et ne teste pas l'application. Deux éléments le complètent :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>L'agent testeur (voir Tester l'application) parcourt l'application en ligne une fois les correctifs publiés.</li>
<li>Un test d'intrusion avant une version majeure, car un test d'intrusion attaque l'application en cours d'exécution, ce qu'une analyse statique ne peut pas faire.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ce qu'il faut examiner attentivement dans une application Emergent</h3>

<p class="mt-4">Certains aspects de cette migration méritent une attention particulière lors de la lecture du rapport :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>La base de données.</strong> Votre règle réseau MongoDB est ouverte à <code>0.0.0.0/0</code> ; le nom d'utilisateur et le mot de passe de la base sont donc ce qui la protège. Traitez comme urgent tout constat portant sur la gestion de la chaîne de connexion ou des identifiants.</li>
<li><strong>La connexion.</strong> La page de connexion d'Emergent n'a pas été transférée avec votre application. Si vous avez demandé à l'agent développeur d'ajouter votre propre authentification, les constats Security indiqueront si les routes et les données sont effectivement protégées.</li>
<li><strong>Fichiers importés et tâches de fond.</strong> Les fichiers enregistrés sur le disque du serveur sont temporaires et les tâches planifiées par minuterie ne s'exécutent pas (Étape 9). Les constats Reliability et Data dans ces domaines impliquent généralement d'ajouter un service de stockage ou de déplacer ces traitements.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bon à savoir</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Il ne remplace pas l'analyse de sécurité propre à votre plateforme. Continuez à l'utiliser ; Production Hardening ajoute les huit autres piliers et fonctionne sur du code de n'importe quelle provenance.</li>
<li>Le rapport ne constitue pas une certification SOC 2. C'est une preuve de ce qui a été vérifié et constaté. SOC 2 est une attestation délivrée par un auditeur indépendant. Les vérifications SEC-03, SEC-09, PRIV-01 et PRIV-02 couvrent des contrôles examinés lors des audits SOC 2 et RGPD.</li>
<li>Automatisez-le. Démarrez une analyse avec <code>POST /v1/projects/{id}/hardening/run</code> en utilisant un jeton d'accès doté du scope <code>agents:submit</code> (la lecture d'un audit nécessite <code>projects:read</code>). Les jetons peuvent être limités à des projets spécifiques. <code>get_hardening_checklist</code> avec <code>include_instructions</code> renvoie la liste de contrôle et les règles de notation via l'API ou MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Conseils et FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Puis-je transférer mon application Emergent avec l'offre gratuite ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>La fonctionnalité <strong>Save to GitHub</strong> d'Emergent fait partie de ses offres payantes. Sur l'offre gratuite, Emergent affiche les fichiers mais ne permet pas de les récupérer ; vous ne pouvez donc pas sortir le code via GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mes données et fichiers importés suivront-ils ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Emergent ne permet pas d'accéder à sa base de données depuis l'extérieur ; les enregistrements et fichiers importés restent donc sur place. La nouvelle base MongoDB démarre vide et l'application y crée d'elle-même ce dont elle a besoin.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Pourquoi la base de données accepte-t-elle les connexions depuis 0.0.0.0/0 ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Votre application s'exécute sur un hébergeur sans adresses IP fixes ; la base de données doit donc accepter les connexions de partout. Ce sont le nom d'utilisateur et le mot de passe de la base qui la protègent.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever conserve-t-il ma chaîne de connexion ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Elle est transmise directement à l'environnement où s'exécute votre application. C'est pourquoi Think4Ever vous la redemande lorsque vous redémarrez l'application après un arrêt.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mon système de connexion venait d'Emergent. Que faire maintenant ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>La page de connexion d'Emergent appartient à Emergent et n'est pas transférée. Demandez à l'agent développeur dans Think4Ever d'ajouter votre propre système de connexion.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Prêt à transférer votre application ?</strong> Démarrez gratuitement sur <a href="/fr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, choisissez <strong>Analyze existing code</strong> et importez votre projet Emergent.</p>
</section>
