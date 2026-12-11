---
unlisted: true
title: "Comment : transférer votre app Lovable vers Think4Ever et générer un rapport Production Hardening"
seoTitle: "Transférer votre app Lovable et l'auditer (Think4Ever)"
date: "2026-12-04"
description: "Transférez votre application Lovable vers Think4Ever, connectez Supabase, publiez en HTTPS et faites-la évoluer ou auditez-la ici."
author: "Sunil"
category: "Migration"
readTime: "13 min de lecture"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vue d'ensemble</h2>

<p class="mt-4">Vous pouvez désormais transférer un projet construit avec Lovable vers Think4Ever, et Think4Ever l'héberge. <strong>Vous apportez le code et cliquez sur Publish. Think4Ever configure tout et exécute votre application de notre côté</strong>, à sa propre adresse en HTTPS. À partir de là, vous continuez à travailler dessus dans Think4Ever : demandez des modifications avec vos propres mots, comme vous le faisiez dans Lovable, et les agents modifient le code et mettent à jour l'application en ligne.</p>

<p class="mt-4">Il existe deux façons de transférer une application Lovable. Celle qui vous correspond dépend de ce que fait votre application :</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Parcours A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Une application sans base de données</p>
<p class="mt-2 text-sm text-gray-600">Elle ne conserve aucune donnée sur un serveur : une calculatrice, un outil, un site, une page d'atterrissage.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Ce dont vous avez besoin :</strong> uniquement le code. Il n'y a aucun compte à connecter et rien à saisir.</p>
<p class="mt-2 text-sm text-gray-800"><strong>En ligne en :</strong> environ une minute.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Parcours B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Une application avec base de données, fonctions serveur ou IA</p>
<p class="mt-2 text-sm text-gray-600">Elle stocke des données, authentifie des utilisateurs, exécute des fonctions serveur ou utilise l'IA de Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Ce dont vous avez besoin :</strong> le code et votre propre projet Supabase, connecté en un clic.</p>
<p class="mt-2 text-sm text-gray-800"><strong>En ligne en :</strong> environ une minute. Les tables et les fonctions sont créées pour vous.</p>
</div>
</div>

<p class="mt-6">Les deux parcours commencent de la même façon : vous sortez le code de Lovable et l'importez dans Think4Ever. Cette étape n'est décrite qu'une fois. Suivez ensuite le parcours adapté à votre application. Les deux aboutissent au même endroit : une application en ligne que vous pouvez modifier, tester, arrêter et redémarrer depuis une seule fenêtre.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce que Think4Ever fait automatiquement</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconnaît que l'application a été créée avec Lovable, identifie de quel type de projet Lovable il s'agit et ce dont il a besoin.</li>
<li>L'installe et la compile comme le faisait Lovable.</li>
<li>Propose une adresse et vérifie qu'elle est disponible.</li>
<li><strong>Parcours B uniquement :</strong> renseigne l'adresse et la clé de votre projet Supabase, y crée les tables de l'application et met en place ses fonctions serveur. Il repère quelles clés sont lues par les fonctions et ne vous demande que celles-ci.</li>
<li><strong>Parcours B uniquement :</strong> fait en sorte que les requêtes envoyées par vos fonctions à l'IA de Lovable soient traitées par Claude.</li>
<li>Compile l'application, lui attribue une adresse en HTTPS et la met en ligne.</li>
</ul>

<p class="mt-4">Créez un compte Think4Ever sur <a href="/fr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> avant de commencer. L'offre gratuite, Think Free, n'a aucun frais de plateforme et inclut 500 crédits.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 1 : Sortir le code de Lovable</h2>

<p class="mt-4">Lovable transmet l'ensemble du projet via Git. Vous ne le faites qu'une seule fois, pour les deux parcours.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dans Lovable, ouvrez votre projet. Ouvrez le menu portant le nom du projet et choisissez <strong>Settings</strong>.</li>
<li>Ouvrez <strong>Developer</strong>, puis <strong>Git</strong>, et choisissez <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Paramètres Lovable : Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Cliquez sur <strong>Add connection</strong> et autorisez Lovable à utiliser votre compte GitHub. Lovable crée un dépôt contenant le code de votre projet.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection vers GitHub dans Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Le dépôt se trouve maintenant dans votre compte GitHub. Vous aurez besoin de son adresse à l'étape suivante. Si vous préférez un fichier, ouvrez le dépôt sur GitHub et choisissez <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 2 : Importer le code dans Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dans Think4Ever, cliquez sur <strong>Create New Project</strong>. Sur le premier écran, choisissez <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Choisir Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Choisissez d'où provient le code : <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> pour un dépôt privé, ou <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Choisir la provenance du code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Collez l'adresse du dépôt ou sélectionnez le ZIP, puis cliquez sur <strong>Import</strong>. L'importation prend quelques secondes.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Importer le projet sous forme de ZIP" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Une fois le code importé, la fenêtre <strong>Publish App</strong> s'ouvre automatiquement. Ce qu'elle vous demande ensuite dépend de votre application : poursuivez avec le <strong>Parcours A</strong> si votre application ne conserve aucune donnée, ou avec le <strong>Parcours B</strong> si elle dispose d'une base de données, de fonctions serveur ou d'IA.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Parcours A : Une application Lovable sans base de données</h2>

<p class="mt-4">Cet exemple transfère une calculatrice nutritionnelle.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publier</h3>

<p class="mt-4">La première ligne de la fenêtre <strong>Publish App</strong> indique ce qu'elle a détecté : une application React, créée avec Lovable. Un nom pour l'adresse est déjà prérempli ; modifiez-le si vous le souhaitez. La ligne sous le champ indique immédiatement si l'adresse est disponible. Cliquez sur <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Fenêtre Publish App avec un nom pour l'adresse" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La fenêtre affiche chaque étape. Cela prend environ une minute. Vous pouvez fermer la fenêtre ; la publication continue.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Progression de la publication étape par étape" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Votre application est en ligne</h3>

<p class="mt-4">La fenêtre affiche l'adresse. <strong>Open</strong> ouvre l'application, <strong>Copy</strong> copie l'adresse.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="L'application est en ligne" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="La calculatrice nutritionnelle à sa nouvelle adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La calculatrice nutritionnelle, transférée depuis Lovable, à sa nouvelle adresse.</figcaption>
</figure>

<p class="mt-4">Votre application est transférée. Pour la modifier, la tester, ou l'arrêter et la démarrer, passez à la section <strong>Après la migration</strong> ci-dessous.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Parcours B : Une application Lovable avec base de données, fonctions serveur et IA</h2>

<p class="mt-4">Cet exemple transfère un site qui répertorie des événements pour développeurs. Il comporte quatre tables, quatre fonctions serveur, une connexion utilisateur, et trois de ses fonctions utilisent l'IA de Lovable.</p>

<p class="mt-4"><strong>Ce dont vous avez besoin :</strong> un compte Supabase contenant un projet neuf et vide. Un projet gratuit suffit. Vous vous y connectez une fois. Il n'y a rien à y copier ni aucun SQL à exécuter.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ce qui est transféré et ce qui reste sur place</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Le code de l'application</td>
<td class="py-3 px-4 text-gray-800">Dans votre projet Think4Ever. Vous le modifiez ici désormais.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tables, règles et connexion</td>
<td class="py-3 px-4 text-gray-800">Créées dans votre propre projet Supabase, à l'identique.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Fonctions serveur</td>
<td class="py-3 px-4 text-gray-800">S'exécutent dans votre propre projet Supabase.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">L'IA de Lovable</td>
<td class="py-3 px-4 text-gray-800">Elle ne répond qu'à l'intérieur de Lovable. Les mêmes requêtes sont traitées par Claude, avec votre propre clé Anthropic.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lignes et comptes utilisateurs dans la base de Lovable</td>
<td class="py-3 px-4 text-gray-800">Ils restent sur place ; la nouvelle base démarre vide. Les utilisateurs créent à nouveau leur compte dans l'application transférée.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Connecter votre projet Supabase</h3>

<p class="mt-4">La première ligne de la fenêtre <strong>Publish App</strong> indique ce qu'elle a détecté : une application React, créée avec Lovable, avec Supabase. La fenêtre liste également les fonctions serveur de l'application et les clés qu'elles lisent.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Choisir l'adresse.</strong> Un nom est déjà prérempli ; modifiez-le si vous le souhaitez. La ligne sous le champ indique immédiatement si l'adresse est disponible.</li>
<li><strong>Cliquer sur Connect Supabase.</strong> Une fenêtre Supabase s'ouvre. Connectez-vous si elle le demande, choisissez votre organisation et cliquez sur <strong>Authorize</strong>. La fenêtre se ferme d'elle-même.</li>
<li><strong>Choisir le projet Supabase pour cette application :</strong> le projet neuf et vide. La fenêtre liste les projets de cette organisation.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Choisir le projet Supabase de l'application" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Choisissez l'organisation qui contient votre projet. Supabase accorde l'accès pour une organisation à la fois. Si vous en avez sélectionné une autre, cliquez sur <strong>Connect again</strong> et choisissez la bonne organisation. Vous ne connectez Supabase qu'une seule fois : votre prochaine application vous demandera simplement quel projet Supabase utiliser.</p>

<p class="mt-4">La fenêtre affiche désormais votre projet Supabase. Son adresse et sa clé sont renseignées automatiquement. Les tables et les fonctions serveur sont déployées lors de la publication.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Projet Supabase connecté, fonctions serveur listées" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Saisir les clés de vos fonctions</h3>

<p class="mt-4">Les fonctions serveur lisent souvent des clés d'autres services. Think4Ever identifie les noms des clés lues par vos fonctions, de sorte que seules celles-ci vous sont demandées. Cliquez sur <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Clés de vos fonctions" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Toute clé saisie va directement dans votre projet Supabase.</strong> Think4Ever ne la conserve pas.</li>
<li><strong>Votre clé Anthropic</strong> est demandée lorsqu'une fonction utilise l'IA de Lovable. L'IA de Lovable ne répond qu'à l'intérieur de Lovable ; avec votre clé, les mêmes requêtes sont traitées par Claude. Vos fonctions ne sont pas réécrites.</li>
<li><strong>Les autres clés</strong> sont celles que votre application possédait déjà dans Lovable. Dans cet exemple, il s'agit de la clé d'un service qui lit des pages web. Saisissez celles utilisées par votre application ; une fonction dont la clé manque ne fonctionnera pas tant que vous ne l'aurez pas saisie.</li>
</ul>

<p class="mt-4">Vous pouvez publier d'abord et saisir les clés plus tard : la fenêtre conserve la liste et indique quelles clés ne sont pas encore renseignées.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publier</h3>

<p class="mt-4">Cliquez sur <strong>Publish</strong>. Think4Ever crée les tables dans votre projet Supabase, met en place les fonctions, compile l'application et la met en ligne. Dans cet exemple, cela a pris moins d'une minute. Vous pouvez fermer la fenêtre ; la publication continue.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Publication : tables et fonctions dans votre projet Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Votre application est en ligne</h3>

<p class="mt-4">La fenêtre affiche l'adresse, le projet Supabase et confirme que toutes les fonctions sont en place.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="L'application est en ligne avec son projet Supabase et ses fonctions" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Des utilisateurs se connectent à votre application ? Indiquez la nouvelle adresse à Supabase.</strong> La fenêtre précise quoi saisir sous <strong>Left for you to do</strong> : dans Supabase, ouvrez <strong>Authentication → URL Configuration</strong> et renseignez les deux adresses. Sans cela, la connexion redirige les utilisateurs vers l'ancienne adresse.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Le site d'événements à sa nouvelle adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Le site d'événements, transféré depuis Lovable, à sa nouvelle adresse.</figcaption>
</figure>

<p class="mt-4">Dans votre projet Supabase, vous pouvez voir ce qui a été configuré. Les tables de l'application :</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Les tables de l'application dans Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Et ses fonctions serveur :</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Les fonctions serveur de l'application dans Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Après la migration : modifier, tester et exploiter votre application</h2>

<p class="mt-4">À partir d'ici, chaque application fonctionne de la même manière, quel que soit le parcours suivi pour l'importer.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Modifier l'application</h3>

<p class="mt-4">Cliquez sur le bouton <strong>Dev Mode</strong>. Les fichiers de votre application s'affichent à droite, la discussion avec l'agent développeur à gauche, et le haut de la page indique où l'application est en ligne.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode avec la discussion de l'agent développeur" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Demandez une modification avec vos propres mots, comme vous le faisiez dans Lovable. Indiquez la modification et le souhait de la mettre en ligne dans un seul message. Pour la calculatrice nutritionnelle du Parcours A :</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Ajoute une courte ligne sous le titre dans l'en-tête : « Free for everyone. No sign-up needed. » Mets ensuite à jour l'application en ligne.</p>
</blockquote>

<p class="mt-4">L'agent montre d'abord ce qu'il va faire. <strong>Rien ne change tant que vous ne cliquez pas sur Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="L'agent développeur affiche le changement avant de l'appliquer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ensuite, il modifie le code et met à jour l'application en ligne. Dans cet exemple, cela a pris environ deux minutes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="L'agent signale que la modification est en ligne" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="La calculatrice avec la nouvelle ligne sous le titre" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">L'application à son adresse, avec la modification.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Lorsqu'une modification nécessite la base de données</h3>

<p class="mt-4">Pour une application issue du Parcours B, cela fonctionne de la même façon. Pour le site d'événements :</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Ajoute un champ texte optionnel « Organizer » aux événements : enregistre-le avec l'événement et affiche-le sur la carte de l'événement lorsqu'il est renseigné. Mets ensuite à jour l'application en ligne.</p>
</blockquote>

<p class="mt-4">Cette modification nécessite une nouvelle colonne dans la base de données ; le plan inclut donc un fichier à cet effet. Rien ne change tant que vous ne cliquez pas sur <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Le plan inclut une modification de base de données" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ensuite, il modifie le code et met à jour l'application en ligne. Dans cet exemple, cela a pris un peu plus d'une minute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="La modification est terminée et publiée" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever a ajouté la colonne dans votre projet Supabase pendant la mise à jour : la table des événements compte désormais une colonne de plus. <strong>Vous n'exécutez rien manuellement.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="La table des événements compte une colonne de plus" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lorsqu'une modification touche une fonction serveur, cette fonction est redéployée pendant la mise à jour. Les autres restent intactes. Toute modification susceptible de supprimer des données vous est d'abord présentée et ne s'exécute qu'après votre accord.</p>

<p class="mt-4">Si vous demandez une modification sans demander sa mise en ligne, l'agent modifie uniquement le code. Mettez-la en ligne plus tard avec <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Tester l'application</h3>

<p class="mt-4">Demandez dans la même discussion, en précisant ce qu'il faut vérifier :</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste l'application en ligne : vérifie que la ligne « Free for everyone. No sign-up needed. » apparaît sous le titre, puis saisis l'âge 35, la taille 70 et le poids 180 et vérifie que les résultats sont calculés.</p>
</blockquote>

<p class="mt-4">L'agent testeur ouvre votre application publiée dans son propre navigateur, clique à travers les écrans comme le ferait un utilisateur et rapporte ce qui fonctionne et ce qui ne fonctionne pas. Chaque anomalie détectée est enregistrée comme un ticket que vous pouvez confier à l'agent développeur.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Rapport de l'agent testeur" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Le testeur travaille sur l'application qui est en ligne : publiez donc toute modification avant de demander un test. Pour une application avec base de données, il peut lire votre base de données mais pas la modifier.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Démarrer, arrêter et mettre à jour</h3>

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
<td class="py-3 px-4 text-gray-800">Cliquez sur <strong>Publish</strong>. L'adresse est la même et, pour le Parcours B, Supabase reste connecté ; vous n'avez rien à ressaisir</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Modifier une clé d'un autre service</td>
<td class="py-3 px-4 text-gray-800">Clés de vos fonctions serveur : <strong>Enter the keys</strong>. Autres clés : <strong>Settings</strong>, puis <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> demande confirmation au préalable. L'adresse cesse de répondre au bout d'environ trente secondes. Votre projet et votre code ne sont pas touchés, ni, pour le Parcours B, les tables, les fonctions et les données dans Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Confirmation Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pour redémarrer l'application, cliquez sur <strong>Publish</strong>. L'adresse est mémorisée, ainsi que le projet Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Publier à nouveau à la même adresse" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Comprendre votre application</h3>

<p class="mt-4">Think4Ever peut lire le code importé et construire le <strong>plan vivant</strong> de l'application : ses écrans, flux métier, données, rôles et règles. Ouvrez le projet et cliquez sur <strong>Analyze my codebase</strong>. Consultez <a href="/fr/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Comment : transformer du code existant en un plan vivant</a> pour un guide complet.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Générer un rapport Production Hardening</h2>

<p class="mt-4">Votre application Lovable est maintenant en ligne sur Think4Ever, et vous pouvez la modifier et la tester depuis une seule fenêtre. La dernière étape avant d'inviter de vrais utilisateurs consiste à vérifier si le code est prêt pour la production. C'est précisément le rôle du rapport Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ce que fait Production Hardening</h3>

<p class="mt-4">Il analyse votre code par rapport à une liste de contrôle de préparation à la production couvrant neuf piliers : Security ; Configuration &amp; Environment ; Reliability &amp; Error Handling ; Data &amp; Database ; Observability ; Performance &amp; Scalability ; Build, Deploy &amp; Operations ; Testing &amp; Quality ; et Privacy &amp; Compliance. Il fonctionne sur du code de n'importe quelle provenance : plateformes de « vibe coding » comme Lovable, agents de codage ou équipes traditionnelles. Vous obtenez trois éléments en retour :</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Lancer un audit</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sur l'écran d'accueil de Think4Ever, choisissez <strong>Production Hardening</strong>.</li>
<li>Importez le même code que vous avez transféré précédemment : collez l'URL GitHub publique (vous pouvez sélectionner une branche) ou importez un ZIP. Utilisez le dépôt créé par Lovable à l'Étape 1. S'il est privé, téléchargez-le depuis GitHub en ZIP (<strong>Code → Download ZIP</strong>) et importez ce fichier. Les dépôts privés doivent être importés au format ZIP.</li>
<li>Think4Ever détecte la pile technique (par exemple une application React, plus Supabase pour une application du Parcours B) et analyse le code pour cartographier ses flux métier, ses rôles et permissions et ses objets de données. L'audit démarre dès que cette carte est prête.</li>
<li>Un agent évaluateur par pilier parcourt ses vérifications, et vous pouvez suivre la progression pilier par pilier. Vous pouvez fermer la fenêtre ; l'audit continue en arrière-plan.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ce que consultent les évaluateurs</h3>

<p class="mt-4">Chaque évaluateur reçoit le résumé du concept, le profil technologique, l'arborescence des fichiers de l'espace de travail et des fichiers clés tels que les manifestes de dépendances, le Dockerfile, la configuration CI, le README et les points d'entrée. Il peut demander des fichiers supplémentaires, jusqu'à trois séries de huit. Les valeurs des fichiers <code>.env</code> sont remplacées uniquement par les noms de variables, les fichiers de plus de 400 Ko ne sont jamais lus et l'ensemble du dépôt n'est jamais envoyé au modèle.</p>

<p class="mt-4">L'audit travaille uniquement sur la copie du code présente dans votre espace de travail Think4Ever. Il ne se connecte jamais à votre ordinateur ni au dépôt d'origine. Le résumé de l'exécution et chaque verdict, avec sa preuve et sa recommandation, sont enregistrés avec votre projet.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Vos clés restent en dehors de l'audit.</strong> Les clés saisies pour vos fonctions serveur sont allées directement dans votre projet Supabase et ne sont pas conservées par Think4Ever, et toutes les valeurs des fichiers <code>.env</code> sont réduites à leur nom avant que quoi que ce soit soit envoyé au modèle.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Lire le rapport</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Corriger les constats</h3>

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

<p class="mt-4">Cette option consomme des crédits de la plateforme. L'agent écrit directement dans les fichiers de votre espace de travail Think4Ever et exécute ensuite les tests ou vérifications lint existants du projet, s'il y en a. Il n'ouvre pas de pull request ni de commit à votre place ; commitez et poussez depuis la fenêtre Version Control (GitHub, GitLab ou Bitbucket). Cliquez ensuite sur <strong>Update the app</strong> (ou demandez à l'agent de mettre la modification en ligne) pour que les correctifs atteignent votre adresse publique. Pour une application du Parcours B, toute modification de base de données prévue au plan est appliquée lors de la mise à jour, et tout ce qui supprimerait des données vous est montré au préalable.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Option 2 : Votre propre agent de codage (MCP)</h3>

<p class="mt-4">Copiez la demande de correction dans Claude Code, Cursor ou Codex. Elle contient les constats, les preuves, les correctifs recommandés et les appels thinkMCP que votre outil peut utiliser pour récupérer l'intégralité des résultats et des règles de notation. Votre outil modifie votre copie locale du code avec votre propre abonnement, sans consommer de crédits Think4Ever.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Important :</strong> l'audit analyse toujours la copie du code présente dans votre espace de travail Think4Ever. Si vous corrigez des points localement, réimportez le code ou réécrivez-le via l'API fichiers avant de relancer l'audit. Sinon, la prochaine exécution évaluera l'ancien code.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Vérifier et maintenir le durcissement</h3>

<p class="mt-4">Il n'y a pas d'étape de vérification distincte : c'est l'audit suivant qui fait office de vérification. Cliquez sur <strong>Run again</strong> après chaque série de corrections et avant chaque mise en production. Cela permet de détecter les régressions, comme un secret revenu dans le code ou une vérification d'autorisation supprimée. Les exécutions précédentes restent dans l'historique des audits pour comparer vos scores dans le temps, et <strong>PDF</strong> exporte n'importe quel rapport pour le partager avec votre équipe ou un client.</p>

<p class="mt-4">Production Hardening lit le code, mais ne compile pas, n'exécute pas et ne teste pas l'application. Deux éléments le complètent :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>L'agent testeur (voir Tester l'application) parcourt l'application en ligne une fois les correctifs publiés.</li>
<li>Un test d'intrusion avant une version majeure, car un test d'intrusion attaque l'application en cours d'exécution, ce qu'une analyse statique ne peut pas faire.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">À quoi s'attendre selon chaque parcours</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Parcours</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Ce sur quoi le rapport se concentre habituellement</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Parcours A</strong> : sans base de données</td>
<td class="py-3 px-4 text-gray-800">Les vérifications nécessitant une base de données ou un serveur, comme Row Level Security, sont marquées Not applicable et exclues du score. Attendez-vous à ce que l'accent soit mis sur la configuration, le build et le déploiement, la performance et la sécurité front-end.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Parcours B</strong> : Supabase, fonctions, IA</td>
<td class="py-3 px-4 text-gray-800">Toute la liste de contrôle s'applique. Votre application communique avec Supabase depuis le navigateur : les vérifications relatives aux bases de données exposées au client, comme Row Level Security, s'appliquent donc. Consultez d'abord les constats Security et Data &amp; Database, et examinez attentivement comment l'authentification protège chaque table et chaque fonction serveur.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Astuce :</strong> après avoir corrigé les constats liés à la connexion, vérifiez que vous avez aussi effectué l'étape manuelle sous <strong>Left for you to do</strong> : renseigner les deux adresses dans Supabase sous <strong>Authentication → URL Configuration</strong>. L'audit lit votre code, pas vos paramètres Supabase.</p>
</blockquote>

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
<span>Quel parcours me correspond ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Vous n'avez pas à choisir à l'avance. Après l'importation, la fenêtre Publish App indique ce qu'elle a trouvé. Si elle mentionne Supabase ou liste des fonctions serveur, suivez le Parcours B ; sinon le Parcours A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Les données de mon application Lovable sont-elles aussi transférées ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Les tables, les règles et la connexion sont recréées dans votre propre projet Supabase, mais les lignes et comptes utilisateurs présents dans la base de Lovable restent sur place. La nouvelle base démarre vide et les utilisateurs recréent leur compte dans l'application transférée.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Pourquoi ai-je besoin d'une clé Anthropic ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Uniquement si les fonctions de votre application utilisent l'IA de Lovable. Cette IA ne répond qu'à l'intérieur de Lovable. Avec votre propre clé Anthropic, les mêmes requêtes sont traitées par Claude, et vos fonctions ne sont pas réécrites.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever conserve-t-il mes clés ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Toute clé saisie pour vos fonctions est envoyée directement dans votre projet Supabase. Think4Ever ne la conserve pas.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Dites « mets à jour l'application en ligne ».</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Regroupez la modification et la demande de publication dans un seul message, et l'agent effectue les deux. Publiez avant de demander un test : l'agent testeur travaille toujours sur l'application qui est en ligne.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Puis-je importer un dépôt privé ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Oui. Choisissez <strong>Connect a repository</strong>, ou téléchargez le dépôt au format ZIP et choisissez <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quelle adresse reçoit mon application ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Un nom de votre choix sur thinkapp.ai avec HTTPS, par exemple <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Vous pouvez aussi connecter votre propre domaine sous <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever est-il affilié à Lovable ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Nous avons rédigé ce guide pour aider les créateurs sur Lovable à transférer leurs applications vers Think4Ever et à continuer d'y travailler.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Combien cela coûte-t-il ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Il n'y a aucuns frais de plateforme. Think Free est à $0 et inclut 500 crédits, un projet, et vous utilisez votre propre clé IA. Si vous transférez plusieurs applications, les packs de crédits Think New démarrent à $25 pour 500 crédits, avec projets illimités, et vous ne payez que ce que vous utilisez.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Puis-je continuer à développer avec Claude Code ou Cursor ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Oui. Connectez-les à votre projet via le Think MCP Server. Les outils externes fonctionnent sur votre propre abonnement et ne consomment pas de crédits Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Prêt à transférer votre application ?</strong> Démarrez gratuitement sur <a href="/fr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, choisissez <strong>Analyze existing code</strong> et importez votre projet Lovable.</p>
</section>
