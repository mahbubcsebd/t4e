---
title: "Comment : transférer votre app Rocket.new vers Think4Ever"
seoTitle: "Rocket.new ferme : transférez votre app vers Think4Ever"
date: "2026-12-03"
description: "Rocket.new ferme le 31 décembre 2026. Exportez votre code Rocket.new, publiez-le sur Think4Ever en HTTPS, conservez vos données Supabase puis faites-le évoluer."
author: "Sunil"
category: "Migration"
readTime: "10 min de lecture"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Vue d'ensemble</h2>

<p class="mt-4">Rocket.new ferme le 31 décembre 2026. Rocket a demandé à ses utilisateurs de télécharger leur code et leurs données avant cette date et ne vend plus de nouvelles offres (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Ne comptez pas sur le fait que votre application reste en ligne sur Rocket après le 31 décembre. Si vous avez créé une application sur Rocket, elle a besoin d'un nouvel hébergement avant cette échéance.</p>

<p class="mt-4">Think4Ever reprend le code dont vous disposez déjà et le remet en ligne, généralement en une à deux minutes. Rien n'est régénéré de zéro : <strong>vous apportez votre code, cliquez sur Publish, et votre application tourne à sa nouvelle adresse en HTTPS</strong>. Si votre application conserve ses données dans Supabase, elles restent dans votre propre projet Supabase et continuent de fonctionner à l'identique.</p>

<p class="mt-4">Une fois votre application en ligne, vous continuez à la faire évoluer en formulant vos demandes en langage courant. L'agent développeur modifie le code et met à jour l'application en ligne, l'agent testeur la vérifie comme le ferait un visiteur, et Think4Ever peut transformer votre code en un <strong>plan vivant</strong> : une cartographie de chaque écran, flux métier, règle et objet de données de votre application.</p>

<p class="mt-4">Ce guide couvre trois parcours. Choisissez celui qui correspond à votre application :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Parcours 1 : Votre application Rocket n'a pas de base de données.</strong> Un site, une vitrine ou une page d'atterrissage. Vous apportez le code et cliquez sur Publish. Il n'y a aucun compte à connecter et rien à saisir.</li>
<li><strong>Parcours 2 : Votre application Rocket utilise une base de données Supabase.</strong> Vous apportez le code, connectez votre compte Supabase en un clic et cliquez sur Publish. Vos données ne bougent pas.</li>
<li><strong>Parcours 3 : Vous n'avez pas de code à importer, ou vous préférez repartir à neuf.</strong> Décrivez l'application avec vos propres mots. Think4Ever la conçoit, la développe sur Next.js et Supabase, et la met en ligne.</li>
</ul>

<p class="mt-4">Les trois parcours aboutissent au même résultat : une application en ligne que vous pouvez modifier, tester, arrêter et redémarrer depuis une seule fenêtre. Cette partie commune est décrite une fois après les trois parcours.</p>

<p class="mt-4"><strong>N'attendez pas la dernière semaine.</strong> Exportez votre code depuis Rocket dès maintenant, même si vous effectuez la migration plus tard. Think4Ever n'est pas affilié à Rocket ; nous avons rédigé ce guide pour aider les créateurs Rocket à garder leurs applications en ligne.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Avant de commencer : sortir votre code de Rocket</h2>

<p class="mt-4">Think4Ever importe le code de votre application sous l'une de ces deux formes :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Un fichier ZIP</strong> téléchargé depuis votre projet Rocket.</li>
<li><strong>Un dépôt GitHub</strong>, si vous avez activé la synchronisation GitHub dans Rocket. Un dépôt public comme un dépôt privé fonctionnent tous deux.</li>
</ul>

<p class="mt-4">Utilisez l'une ou l'autre avant le 31 décembre. Si possible, privilégiez la synchronisation GitHub : un ZIP issu de Rocket peut omettre une partie de la configuration de base de données, et le fichier importé doit obligatoirement être un .zip. Si quelque chose manque, Think4Ever vous indique quoi et, lorsque cela peut être corrigé, vous propose comment faire. Sur Rocket, le téléchargement du code et la synchronisation GitHub sont des fonctionnalités payantes. Si vous étiez sur l'offre gratuite de Rocket et ne pouvez pas exporter, suivez le <strong>Parcours 3</strong> et décrivez votre application à la place.</p>

<p class="mt-4">Si votre application utilise Supabase, vous n'exportez rien depuis la base de données. La base, vos utilisateurs et vos fichiers se trouvent déjà dans votre propre projet Supabase, et l'application s'y reconnecte depuis Think4Ever.</p>

<p class="mt-4">Créez ensuite un compte Think4Ever sur <a href="/fr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. L'offre gratuite, Think Free, ne comporte aucun frais de plateforme et inclut 500 crédits. Chaque projet conservé utilise 90 crédits par mois. Think Free inclut un projet sans frais.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Parcours 1 : Une application Rocket sans base de données</h2>

<p class="mt-4">Pour une application qui ne conserve aucune donnée sur un serveur : un site, une vitrine, une page d'atterrissage. Cet exemple transfère le site d'une pâtisserie. De l'importation à la mise en ligne, cela prend quelques minutes, sans aucun compte à connecter.</p>

<p class="mt-4"><strong>Ce que Think4Ever fait automatiquement :</strong> reconnaît l'export Rocket, propose une adresse et vérifie qu'elle est disponible, compile l'application, lui attribue une adresse en HTTPS et la met en ligne.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 1 : Importer le code</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Choisir Analyze existing code.</strong> Cliquez sur <strong>Create New Project</strong>. Sur le premier écran, choisissez <strong>Analyze existing code</strong>.</li>
<li><strong>Choisir la provenance du code :</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, ou <strong>Connect a repository</strong> pour un dépôt privé.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Choisir la provenance du code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Coller l'adresse du dépôt ou sélectionner le ZIP, puis cliquer sur Import.</strong> L'importation prend quelques secondes.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Importer le dépôt ou le ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 2 : Publier</h3>

<p class="mt-4">Une fois le code importé, la fenêtre <strong>Publish App</strong> s'ouvre automatiquement. Elle sait déjà ce qu'elle a détecté : une application Next.js issue de Rocket. Un nom pour l'adresse est déjà prérempli ; modifiez-le si vous le souhaitez. La ligne sous le champ indique immédiatement si l'adresse est disponible.</p>

<p class="mt-4"><strong>Other settings</strong> sert aux clés des services que votre application peut utiliser, par exemple l'analytique. Laissez un champ vide si votre application ne l'utilise pas. Cliquez sur <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Fenêtre Publish App avec un nom pour l'adresse" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La fenêtre affiche chaque étape. Cela prend une à deux minutes. Vous pouvez fermer la fenêtre ; la publication continue.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Progression de la publication étape par étape" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 3 : Votre application est en ligne</h3>

<p class="mt-4">La fenêtre affiche l'adresse. <strong>Open</strong> ouvre l'application, <strong>Copy</strong> copie l'adresse.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="L'application est en ligne" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="La pâtisserie à sa nouvelle adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">La pâtisserie, transférée depuis Rocket, à sa nouvelle adresse.</figcaption>
</figure>

<p class="mt-4">Votre application est transférée. Pour la modifier, la tester, ou l'arrêter et la démarrer, passez à la section <strong>Après la migration</strong> ci-dessous. Si votre application doit enregistrer des données plus tard, par exemple un formulaire de contact, demandez-le à l'agent développeur : il proposera Supabase, et à partir de là l'application fonctionnera comme dans le Parcours 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Parcours 2 : Une application Rocket avec base de données Supabase</h2>

<p class="mt-4">Pour une application créée avec Rocket qui stocke ses données dans Supabase. Elle continue de fonctionner avec les mêmes données depuis une nouvelle adresse. Cet exemple transfère un gestionnaire de tâches.</p>

<p class="mt-4"><strong>Vos données ne bougent pas.</strong> Votre base de données, vos utilisateurs et vos fichiers restent dans votre propre projet Supabase. Rien n'y est modifié lors de la migration.</p>

<p class="mt-4"><strong>Ce que Think4Ever fait automatiquement :</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Reconnaît l'export Rocket et ce dont l'application a besoin.</li>
<li>Renseigne l'adresse et la clé de votre projet Supabase. Il n'y a rien à copier ni aucun SQL à exécuter.</li>
<li>Laisse en l'état les tables et les données déjà présentes.</li>
<li>Compile l'application, lui attribue une adresse en HTTPS et la met en ligne.</li>
<li>Plus tard, lorsqu'une modification nécessite une nouvelle table ou colonne, l'ajoute dans votre projet Supabase pendant la mise à jour.</li>
</ul>

<p class="mt-4"><strong>Ce dont vous avez besoin :</strong> le code de votre application (le ZIP issu de Rocket ou son dépôt GitHub) et le compte Supabase que votre application utilise déjà. Vous vous connectez à Supabase une seule fois.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 1 : Importer le code</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Cliquez sur <strong>Create New Project</strong>. Sur le premier écran, choisissez <strong>Analyze existing code</strong>.</li>
<li>Choisissez d'où provient le code : <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, ou <strong>Connect a repository</strong> pour un dépôt privé.</li>
<li>Sélectionnez le fichier et cliquez sur <strong>Import</strong>. L'importation prend quelques secondes.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Importer le code de l'application" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 2 : Connecter Supabase et publier</h3>

<p class="mt-4">Une fois le code importé, la fenêtre <strong>Publish App</strong> s'ouvre automatiquement. La première ligne indique ce qu'elle a détecté : une application Next.js issue de Rocket, avec Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Choisir l'adresse.</strong> Un nom est déjà prérempli ; modifiez-le si vous le souhaitez. La ligne sous le champ indique immédiatement si l'adresse est disponible.</li>
<li><strong>Cliquer sur Connect Supabase.</strong> Une fenêtre Supabase s'ouvre. Connectez-vous si elle le demande, choisissez votre organisation et cliquez sur <strong>Authorize</strong>. La fenêtre se ferme d'elle-même.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Connecter Supabase depuis la fenêtre Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Choisissez l'organisation qui contient le projet de votre application. Supabase accorde l'accès pour une organisation à la fois. Si vous en avez sélectionné une autre, la fenêtre le signale et propose <strong>Connect again</strong>.</p>

<p class="mt-4">La fenêtre affiche désormais votre projet Supabase. Son adresse et sa clé sont renseignées automatiquement, et les tables de l'application sont détectées. Si l'organisation comporte plusieurs projets Supabase, sélectionnez celui utilisé par cette application.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Projet Supabase connecté, tables détectées" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> sert aux clés d'autres services que votre application peut utiliser. Laissez un champ vide si votre application ne l'utilise pas.</li>
<li><strong>Cliquer sur Publish.</strong> La fenêtre affiche chaque étape. Cela prend une à deux minutes. Vous pouvez fermer la fenêtre ; la publication continue.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Publication de l'application avec Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 3 : Votre application est en ligne</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Le gestionnaire de tâches est en ligne" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Le gestionnaire de tâches à sa nouvelle adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Le gestionnaire de tâches à sa nouvelle adresse, avec les données qu'il contenait auparavant.</figcaption>
</figure>

<p class="mt-4">Vous ne connectez Supabase qu'une seule fois. L'application suivante que vous importerez vous demandera simplement quel projet Supabase utiliser.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Parcours 3 : Repartir de zéro à partir d'une description</h2>

<p class="mt-4">Pour les créateurs Rocket qui n'ont aucun code à exporter, ou qui préfèrent reconstruire proprement leur application. Vous décrivez l'application ; Think4Ever la conçoit, l'écrit sur Next.js et Supabase, configure sa base de données et la met en ligne. Cet exemple présente une page d'inscription pour une journée d'atelier en entreprise.</p>

<p class="mt-4"><strong>Ce dont vous avez besoin :</strong> un compte Supabase contenant un projet. Un projet gratuit suffit. Vous vous y connectez une fois ; il n'y a rien à y copier ni aucun SQL à exécuter.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 1 : Décrire l'application</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Cliquez sur <strong>Create New Project</strong>. Sur le premier écran, choisissez <strong>Design from intent</strong>.</li>
<li>Écrivez avec vos propres mots ce que l'application doit faire. Si vous reconstruisez votre application Rocket, décrivez ses fonctionnalités : ses pages, ce que les visiteurs peuvent y faire et ce qu'elle enregistre.</li>
<li>Sous <strong>Where the app will run</strong>, choisissez <strong>Next.js + Supabase</strong>, puis cliquez sur <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Décrire l'application et choisir où elle s'exécutera" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">La description utilisée dans cet exemple :</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Une application d'inscription pour une journée d'atelier en entreprise. Un visiteur ouvre la page, voit l'événement (son nom, sa date et son lieu) et s'inscrit via un formulaire : nom, e-mail, session choisie (matin, après-midi ou les deux) et une courte remarque. Sous le formulaire, tout le monde voit la liste des inscriptions, les plus récentes en premier. Une deuxième page, Summary, indique combien de personnes participent à chaque session ainsi que le nombre total d'inscriptions. Personne ne se connecte.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 2 : Répondre à quelques questions</h3>

<p class="mt-4">L'assistant lit la description et pose des questions sur les points laissés ouverts. Choisissez une réponse, ajoutez la vôtre ou cochez <strong>Let AI decide</strong>. Cliquez sur <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Questions posées par l'assistant" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Il affiche ensuite les exigences sur lesquelles il va s'appuyer. Décochez tout ce que vous ne souhaitez pas et cliquez sur <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 3 : Le plan et les maquettes d'écrans</h3>

<p class="mt-4">Think4Ever élabore le plan de l'application : ses écrans, flux métier, données, rôles et règles. Vous pouvez suivre sa construction en direct ; dans cet exemple, cela a pris moins de trois minutes. Chaque écran est représenté par une carte avec ses textes, champs et boutons.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Le plan de l'application" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Ouvrez l'onglet <strong>UI Designs</strong> et cliquez sur <strong>Build UI screens</strong>.</li>
<li>Choisissez un thème et cliquez sur <strong>Create Design</strong>. Les écrans apparaissent dans l'onglet au fur et à mesure de leur réalisation.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Conceptions d'écrans dans l'onglet UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> les ouvre comme une véritable application cliquable, sur ordinateur, tablette ou téléphone.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 4 : Construire l'application</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Cliquez sur le bouton <strong>Dev Mode</strong>.</li>
<li>Dans la fenêtre <strong>What's next?</strong>, cliquez sur <strong>Develop the app</strong> et choisissez <strong>Think4Ever Agents</strong>. Vous pouvez aussi confier la conception à Claude Code, Cursor ou Codex via le Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Choisir comment construire l'application" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Cliquez sur <strong>Draft plan</strong>. Relisez le plan et cliquez sur <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Les agents écrivent l'intégralité de l'application étape par étape à partir du plan et des écrans. Dans cet exemple, cela a pris huit minutes.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Étape 5 : Publier</h3>

<p class="mt-4">Une fois l'application construite, la fenêtre <strong>Publish App</strong> s'ouvre automatiquement. Elle a besoin de deux informations : l'adresse de votre application et votre projet Supabase. Cliquez sur <strong>Connect Supabase</strong>, connectez-vous, choisissez votre organisation et cliquez sur <strong>Authorize</strong>, comme dans le Parcours 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Fenêtre Publish App avec Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Cliquez sur <strong>Publish</strong>. Think4Ever crée les tables de l'application dans votre projet Supabase, compile l'application et la met en ligne. Cela prend une à deux minutes.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="L'application d'inscription à l'atelier à son adresse" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">L'application d'inscription à l'atelier à son adresse. Ce que les visiteurs envoient via le formulaire est enregistré dans votre projet Supabase.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Après la migration : modifier, tester et exploiter votre application</h2>

<p class="mt-4">À partir d'ici, chaque application fonctionne de la même manière, quel que soit le parcours suivi pour l'importer.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Modifier l'application</h3>

<p class="mt-4">Cliquez sur le bouton <strong>Dev Mode</strong>. Les fichiers de votre application s'affichent à droite, la discussion avec l'agent développeur à gauche, et le haut de la page indique où l'application est en ligne.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode avec la discussion de l'agent développeur" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Demandez une modification avec vos propres mots. Indiquez la modification et le souhait de la mettre en ligne dans un seul message :</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Ajoute une échéance optionnelle aux tâches : un champ date intitulé « Due date » dans le formulaire d'ajout d'une tâche, enregistré avec la tâche et affiché à côté de la tâche dans la liste. Mets ensuite à jour l'application en ligne.</p>
</blockquote>

<p class="mt-4">L'agent montre d'abord ce qu'il va faire. <strong>Rien ne change tant que vous ne cliquez pas sur Confirm &amp; Apply.</strong> Ensuite, il modifie le code et met à jour l'application en ligne. Une petite modification est généralement en ligne en environ deux minutes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="L'agent développeur affiche le changement avant de l'appliquer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lorsqu'une modification nécessite une nouvelle colonne dans la base de données, Think4Ever l'ajoute dans votre projet Supabase pendant la mise à jour. Vous n'exécutez rien manuellement. Les tables et les données déjà présentes dans votre application ne sont jamais affectées par une mise à jour, et toute modification susceptible de supprimer des données vous est présentée au préalable et ne s'exécute qu'après votre accord.</p>

<p class="mt-4">Si vous demandez une modification sans demander sa mise en ligne, l'agent modifie uniquement le code. Mettez-la en ligne plus tard avec <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Tester l'application</h3>

<p class="mt-4">Demandez dans la même discussion :</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Teste l'application en ligne : ajoute une tâche avec une date d'échéance, vérifie qu'elle s'affiche dans la liste avec sa date d'échéance et vérifie dans la base de données qu'elle a bien été enregistrée.</p>
</blockquote>

<p class="mt-4">L'agent testeur ouvre votre application publiée dans son propre navigateur, l'utilise comme le ferait un utilisateur, inspecte la base de données et rapporte ce qui fonctionne et ce qui ne fonctionne pas. Chaque anomalie détectée est enregistrée comme un ticket que vous pouvez confier à l'agent développeur.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Rapport de l'agent testeur" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Le testeur travaille sur l'application qui est en ligne : publiez donc toute modification avant de demander un test. Il n'ouvre que votre application et peut lire la base de données mais pas la modifier.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Démarrer, arrêter et mettre à jour</h3>

<p class="mt-4">Tout se trouve dans une seule fenêtre, <strong>Publish App</strong>. En Dev Mode, elle est dans le menu <strong>Run</strong> ; en Design Mode, sous <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App dans le menu Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Cliquez sur <strong>Publish</strong>. L'adresse est la même et Supabase reste connecté ; vous n'avez rien à ressaisir</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Interrompre une publication en cours</td>
<td class="py-3 px-4 text-gray-800">Cliquez sur <strong>Stop</strong> dans la vue de progression</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Vérifier si l'application est en ligne</td>
<td class="py-3 px-4 text-gray-800">Regardez en haut du Dev Mode, ou demandez à l'agent : « mon application est-elle en ligne ? »</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, puis <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> demande confirmation au préalable. L'adresse cesse de répondre au bout d'environ trente secondes. Votre projet, votre code et vos données dans Supabase ne sont pas touchés. Pour redémarrer l'application, cliquez sur <strong>Publish</strong> ; l'adresse et le projet Supabase sont mémorisés.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Confirmation Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Comprendre votre application</h3>

<p class="mt-4">Think4Ever peut lire le code importé et construire le <strong>plan vivant</strong> de l'application : ses écrans, flux métier, données, rôles et règles. Ouvrez le projet et cliquez sur <strong>Analyze my codebase</strong>. À partir du plan, vous pouvez également obtenir la conception de chaque écran : ouvrez <strong>UI Designs</strong> et cliquez sur <strong>Build UI screens</strong>. Consultez <a href="/fr/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Comment : transformer du code existant en un plan vivant</a> pour un guide complet.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Conseils et FAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Exportez dès maintenant.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket a demandé à ses utilisateurs de télécharger leur code et leurs données avant le 31 décembre. Récupérez votre code dès maintenant, même si vous effectuez la migration plus tard.</p>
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
<p>Regroupez la modification et la demande de publication dans un seul message, et l'agent effectue les deux.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Publiez avant de tester.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>L'agent testeur travaille toujours sur l'application qui est en ligne.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever est-il affilié à Rocket ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Rocket a annoncé sa fermeture le 31 décembre 2026, et nous avons rédigé ce guide pour aider ses créateurs à transférer leurs applications.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mes données sont-elles déplacées ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. Si votre application utilise Supabase, votre base de données, vos utilisateurs et vos fichiers restent dans votre propre projet Supabase. Think4Ever y connecte l'application et laisse les tables et données existantes telles quelles.</p>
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
<p>Oui. Choisissez <strong>Connect a repository</strong>, ou importez le ZIP que vous avez téléchargé depuis Rocket.</p>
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
<p>Un nom de votre choix sur thinkapp.ai avec HTTPS, par exemple <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Vous pouvez aussi connecter votre propre domaine sous <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Et si mon application Rocket n'avait pas de base de données et que je veux en ajouter une plus tard ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Demandez à l'agent développeur ce dont vous avez besoin, par exemple un formulaire de contact qui enregistre les messages. Il proposera Supabase, et à partir de là l'application fonctionnera comme dans le Parcours 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>J'étais sur l'offre gratuite de Rocket et je ne peux pas exporter mon code. Puis-je quand même migrer ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Oui. Suivez le Parcours 3 : décrivez ce que fait votre application, et Think4Ever la conçoit et la reconstruit sur Next.js et Supabase.</p>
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
<p>Il n'y a aucuns frais de plateforme. Think Free est à $0 et inclut 500 crédits, un projet, et vous utilisez votre propre clé IA. Si vous transférez plusieurs applications, les packs de crédits Think New démarrent à $25 pour 500 crédits, avec jusqu'à 10 projets, et vous ne payez que ce que vous utilisez. Chaque projet conservé utilise 90 crédits par mois.</p>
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

<p class="mt-8 text-gray-600"><strong>Prêt à transférer votre application ?</strong> Démarrez gratuitement sur <a href="/fr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, choisissez <strong>Analyze existing code</strong> et importez votre application Rocket avant le 31 décembre.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Questions fréquentes</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Quand Rocket.new ferme-t-il, et que puis-je encore faire ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new ferme le 31 décembre 2026. Rocket a demandé à ses utilisateurs de télécharger leur code et leurs données avant cette date et ne vend plus de nouvelles offres. Jusqu'au 31 décembre, vous pouvez encore exporter votre code, mais ne comptez pas sur le fait que votre application reste en ligne sur Rocket après cette date.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Comment sortir mon code de Rocket.new ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Téléchargez un ZIP depuis votre projet Rocket, ou utilisez la synchronisation GitHub et importez le dépôt, public ou privé. La synchronisation GitHub est le choix le plus sûr, car un ZIP de Rocket peut omettre une partie de la configuration de la base de données. Sur Rocket, le téléchargement du code et la synchronisation GitHub sont réservés aux offres payantes ; avec l'offre gratuite, décrivez plutôt votre application (Parcours 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Vais-je perdre mes données Supabase en déménageant ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Non. La base de données, vos utilisateurs et vos fichiers sont déjà dans votre propre projet Supabase. L'application s'y reconnecte depuis Think4Ever : vos données ne bougent pas et restent les mêmes.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Combien de temps dure le transfert, et mon application est-elle reconstruite ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>En général une à deux minutes. Rien n'est régénéré de zéro : vous apportez votre code, vous appuyez sur Publier, et votre application tourne à sa nouvelle adresse en HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Comparer Think4Ever aux autres créateurs d'applications IA</a></p>
</section>
