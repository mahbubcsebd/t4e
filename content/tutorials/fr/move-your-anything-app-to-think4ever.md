---
title: "Comment : transférer votre app Anything vers Think4Ever"
seoTitle: "Anything ferme : transférez votre app vers Think4Ever"
date: "2026-12-10"
description: "Anything (ex-Create) ferme. Transférez votre application Anything vers Think4Ever : exportez-la, connectez votre base Neon Postgres, publiez en HTTPS puis modifiez-la ici."
seoDescription: "Anything (ex-Create) ferme. Exportez votre application, connectez votre base Neon Postgres, publiez en HTTPS et continuez dans Think4Ever."
author: "Sunil"
category: "Migration"
readTime: "10 min de lecture"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vue d'ensemble</h2>

<p class="mt-4">Vous pouvez désormais importer dans Think4Ever une application construite avec Anything (anything.com). Il s'agit d'une application web dotée de pages, de ses propres fonctions et d'une base de données Postgres. <strong>Vous apportez l'export de votre application, indiquez l'adresse de votre propre base de données et cliquez sur Publish.</strong> Environ une minute plus tard, l'application est en ligne à sa propre adresse, avec ses pages, ses fonctions et ses données, et vous la faites évoluer ici par la suite.</p>
<p class="mt-4">Ce guide suit un exemple concret, le site d'un fonds communautaire regroupant projets, dons et bénévoles.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Ce dont vous avez besoin :</strong> l'export de votre application depuis Anything (un fichier ZIP) et votre propre base de données Postgres chez Neon. Une offre gratuite suffit. Anything arrête son hébergement le 4 janvier 2027 et supprime ce qui n'a pas été exporté le 4 mars 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce que Think4Ever fait automatiquement</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconnaît que l'application a été créée avec Anything, quel que soit l'endroit où l'export a placé ses fichiers.</li>
<li>Compile les pages et les fonctions de l'application et les exécute ensemble à une même adresse, comme elles fonctionnaient dans Anything.</li>
<li>Vérifie l'adresse de votre base de données avant de lancer la moindre compilation.</li>
<li>Charge les enregistrements de votre application dans votre base de données à partir de l'export de la base Anything.</li>
<li>Crée les tables de connexion lorsque l'application comporte des comptes utilisateurs, ainsi que le secret servant à signer la session.</li>
<li>Attribue à l'application une adresse en HTTPS et la met en ligne.</li>
<li>Interroge l'application publiée pour vérifier qu'elle a démarré et que sa base de données répond, puis vous informe du résultat.</li>
<li>Exécute les modifications de base de données écrites ensuite par l'agent, à chaque mise à jour de l'application.</li>
</ul>
<p class="mt-4">Créez un compte Think4Ever sur <a href="/fr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> avant de commencer.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce qui est transféré et ce qui reste sur place</h2>

<p class="mt-4">Certaines parties de votre application suivent le code. D'autres restent dans Anything, et vous les remplacez par vos propres services.</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Le code de l'application, les pages et les fonctions</td>
<td class="py-3 px-4 text-gray-800">Dans votre projet Think4Ever. Vous le modifiez ici désormais.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">La base de données</td>
<td class="py-3 px-4 text-gray-800">Votre propre base de données Postgres chez Neon. Anything utilisait le même moteur, l'application fonctionne donc telle quelle.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Les données</td>
<td class="py-3 px-4 text-gray-800">Elles sont transférées : le fichier <code>production.sql</code> de l'export est importé dans votre base lors de la première publication.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Comptes de vos utilisateurs</td>
<td class="py-3 px-4 text-gray-800">Ce sont aussi des données qui sont transférées. Vos utilisateurs se connectent avec l'e-mail et le mot de passe qu'ils avaient déjà.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Services intégrés d'Anything (son IA et autres intégrations)</td>
<td class="py-3 px-4 text-gray-800">Ils s'appuient sur les serveurs d'Anything et s'arrêtent lorsqu'Anything les coupe. La fenêtre liste ceux utilisés par votre application ; l'agent ici peut les remplacer par un service de votre choix.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Fichiers importés par vos utilisateurs</td>
<td class="py-3 px-4 text-gray-800">Les fichiers déjà importés restent accessibles là où pointent leurs liens. Les nouveaux imports nécessitent votre propre espace de stockage ; l'agent peut en ajouter un.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Paiements</td>
<td class="py-3 px-4 text-gray-800">Saisissez la clé secrète de votre propre compte Stripe dans les réglages. Ne dissociez le compte Stripe d'Anything qu'une fois l'application en ligne ici.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">L'application mobile</td>
<td class="py-3 px-4 text-gray-800">Publish App met en ligne l'application web. L'application mobile n'est pas compilée par cet outil.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 1 : Récupérer votre application depuis Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Connectez-vous sur <strong>anything.com/migrate</strong>, choisissez <strong>Export</strong> et cliquez sur <strong>Continue to export</strong>.</li>
<li>Sélectionnez votre projet et cliquez sur <strong>Export selected</strong>. Anything vous envoie par e-mail un lien vers un unique fichier ZIP contenant le code, la base de données, les ressources et les secrets de l'application.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Si vous n'avez que le code de l'application</strong> (<strong>Code → Download Project</strong>), récupérez les données séparément : ouvrez l'explorateur de base de données dans Anything et cliquez sur <strong>Export database</strong>. Le ZIP obtenu contient deux fichiers ; <code>production.sql</code> est celui qui contient les données de votre application en production. L'étape 4 indique où l'ajouter.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 2 : Créer une base de données</h2>

<p class="mt-4">Dans Anything, la base de données de votre application est hébergée par Anything. Ici, l'application utilise une base Postgres qui vous appartient. Si vous en avez déjà une chez Neon, récupérez sa chaîne de connexion et passez directement à l'étape 3. Sinon, en créer une gratuitement prend deux minutes :</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sur <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a>, créez un compte et un projet. N'importe quelle région convient ; choisissez idéalement la plus proche de vos utilisateurs.</li>
<li>Sur la page du projet, cliquez sur <strong>Connect</strong>, cliquez sur <strong>Show password</strong> et copiez la chaîne de connexion. Elle ressemble à <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Utilisez une base de données neuve et vide.</strong> Les données de l'export sont importées dans une base qui ne contient encore aucune table de l'application.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 3 : Importer l'export</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dans Think4Ever, cliquez sur <strong>Create New Project</strong>. Sur le premier écran, choisissez <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Écran d'accueil de Think4Ever avec Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Choisissez <strong>Upload a ZIP</strong>. Si vous conservez le code dans un dépôt GitHub, choisissez plutôt <strong>Public GitHub URL</strong> ou <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Choisir Upload a ZIP, Public GitHub URL ou Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Sélectionnez le ZIP de l'export et cliquez sur <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Importer votre projet sous forme de ZIP avec le fichier d'export sélectionné" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 4 : Publier</h2>

<p class="mt-4">Une fois l'export importé, la fenêtre <strong>Publish App</strong> s'ouvre automatiquement. La première ligne indique ce qu'elle a détecté : une application React avec ses propres fonctions, créée avec Anything, avec une base de données PostgreSQL. En dessous, la fenêtre précise ce qui est repris et ce qui ne l'est pas. Elle ne demande qu'une chose.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Fenêtre Publish App avant la saisie de la chaîne de connexion" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Choisissez l'adresse. Un nom est déjà prérempli ; modifiez-le si vous le souhaitez. La ligne sous le champ indique immédiatement si l'adresse est disponible.</li>
<li>Collez la chaîne de connexion de l'étape 2 dans <strong>Database connection string</strong>. Elle est transmise directement à l'environnement où s'exécute votre application ; Think4Ever ne la conserve pas.</li>
<li>Cliquez sur <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Fenêtre Publish App avec l'adresse et la chaîne de connexion renseignées" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La chaîne de connexion est testée avant toute compilation. Si le mot de passe est erroné, s'il reste un texte générique ou si la base de données n'est pas hébergée chez Neon, la fenêtre le signale aussitôt et rien n'est publié.</p>
<p class="mt-4">La fenêtre affiche chaque étape. Cela prend environ une minute. Vous pouvez fermer la fenêtre ; la publication continue.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Fenêtre Publish App affichant chaque étape de la publication" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Si votre ZIP ne contient que le code</h3>

<p class="mt-4">La fenêtre indique alors que les données n'accompagnaient pas le projet. Cliquez sur <strong>Add the database export (.sql)</strong> et sélectionnez le fichier <code>production.sql</code> de l'étape 1. Il sera importé dans votre base de données lors de la publication.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Fenêtre Publish App demandant l'export de la base lorsque le ZIP ne contient que le code" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 5 : Votre application est en ligne</h2>

<p class="mt-4">La fenêtre affiche l'adresse. Dessous, Think4Ever rapporte ce qu'il a constaté en interrogeant l'application publiée : l'application répond, tout comme sa base de données. La ligne suivante indique combien de tables et d'enregistrements ont été importés.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="L'application est en ligne et sa base de données répond" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Si la base de données ne répond pas, ce même emplacement indique pourquoi et ce qu'il faut modifier.</p>
<p class="mt-4">L'application à sa nouvelle adresse, avec ses données :</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Le site du fonds communautaire publié à sa nouvelle adresse, avec ses données" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 6 : Modifier l'application</h2>

<p class="mt-4">Cliquez sur le bouton <strong>Dev Mode</strong>. Les fichiers de votre application s'affichent à droite, la discussion avec l'agent développeur à gauche, et le haut de la page indique où l'application est en ligne.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode avec la discussion de l'agent développeur et les fichiers de l'application" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Demandez une modification avec vos propres mots, comme vous le faisiez dans Anything. Indiquez la modification et le souhait de la mettre en ligne dans un seul message :</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Ajoute un lieu aux projets : une nouvelle colonne texte « location » dans la base de données avec la valeur par défaut « Riverside district ». Renvoie-la depuis les fonctions qui lisent les projets et affiche-la sur chaque carte projet de la page d'accueil, sous le titre, sous la forme « Location: ... ». Mets ensuite à jour l'application en ligne.</p>
</blockquote>

<p class="mt-4">L'agent montre d'abord ce qu'il va faire. <strong>Rien ne change tant que vous ne cliquez pas sur Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Liste des changements prévus avec Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ensuite, il modifie le code et met à jour l'application en ligne. Cette modification nécessitait une nouvelle colonne dans la base de données : l'agent l'a écrite sous forme d'un petit fichier SQL dans le projet, et Think4Ever a exécuté ce fichier sur votre base avant la mise en ligne de la nouvelle version. Aucune saisie ni aucun copier-coller n'est nécessaire. Dans cet exemple, cela a pris un peu plus de deux minutes.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="L'agent développeur signale que la modification est terminée et en ligne" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">L'application à son adresse, avec la modification :</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="L'application en ligne affichant le lieu sur chaque carte projet" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Si vous demandez une modification sans demander sa mise en ligne, l'agent modifie uniquement le code. Mettez-la en ligne plus tard avec <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 7 : Tester l'application</h2>

<p class="mt-4">Demandez dans la même discussion :</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste l'application en ligne : ouvre la page d'accueil et vérifie que chacune des trois cartes projet affiche « Location: Riverside district ». Ouvre ensuite la page /admin et vérifie que le tableau de bord affiche le montant total collecté et les dons récents.</p>
</blockquote>

<p class="mt-4">L'agent testeur ouvre votre application publiée dans son propre navigateur, clique à travers les écrans comme le ferait un utilisateur et rapporte ce qui fonctionne et ce qui ne fonctionne pas. Chaque anomalie détectée est enregistrée comme un ticket que vous pouvez confier à l'agent développeur.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="L'agent testeur parcourt l'application en ligne et présente son rapport" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Collez à nouveau la chaîne de connexion et cliquez sur <strong>Publish</strong>. L'adresse est mémorisée et vos données sont dans votre base</td>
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
<img src="/images/tutorials/anything/anything-15.jpg" alt="Boîte de dialogue Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pour redémarrer l'application, collez la chaîne de connexion et cliquez sur <strong>Publish</strong>. Think4Ever ne conserve pas la chaîne de connexion et la redemande donc une fois ; l'adresse est mémorisée.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Fenêtre Publish App avec le bouton Versions, prête pour une nouvelle publication" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Découvrez son fonctionnement dans la <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">documentation Production Hardening</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Questions fréquentes</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quand Anything s'arrête-t-il ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (ex-Create) coupe son hébergement le 4 janvier 2027 et supprime ce qui n'a pas été exporté le 4 mars 2027. Exportez votre application avant.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>De quoi ai-je besoin pour transférer mon application Anything ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>De l'export de votre application depuis Anything (un fichier ZIP), d'une base de données Postgres à vous chez Neon (une offre gratuite suffit) et d'un compte Think4Ever.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mes enregistrements suivent-ils l'application ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Oui. Think4Ever place les enregistrements de votre application dans votre propre base de données à partir de l'export de base de données d'Anything. Si l'application a des comptes, il crée aussi les tables de la connexion.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Combien de temps faut-il pour publier une application Anything ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Environ une minute après avoir appuyé sur Publier. Think4Ever vérifie d'abord l'adresse de votre base de données, construit les pages et les fonctions, donne à l'application une adresse en HTTPS et demande à l'application publiée si elle a démarré et si sa base de données répond.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Comparer Think4Ever aux autres créateurs d'applications IA</a></p>
</section>
