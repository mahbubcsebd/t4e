---
title: "Notre tableau de bord de croissance, créé avec Think4Ever et Cursor"
seoTitle: "Notre tableau de bord créé avec Think4Ever et Cursor"
description: "Concevez le système dans Think4Ever, confiez le brief à Cursor et vérifiez le résultat. Comment nous avons bâti notre tableau de bord interne en deux jours."
date: "17 novembre 2026"
readTime: "8 min de lecture"
category: "Produit"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Chez Think4Ever, chaque outil interne commence par une conception dans Think4Ever et se termine en code écrit par un agent de codage IA. Nous concevons le système dans Think4Ever, puis remettons un brief de construction à l'agent le plus adapté à la tâche : Codex, Claude ou, dans cet article, Cursor.</p>
<p class="mt-4">Voici un exemple concret : le tableau de bord que notre direction utilise pour suivre la croissance de Think4Ever. Il suit exactement le même schéma que notre tutoriel <a href="/fr/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Concevoir dans Think, coder dans Codex</a>, avec Cursor pour écrire le code.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Le tableau de bord finalisé : chaque source de données au même endroit." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Le tableau de bord finalisé : chaque source de données au même endroit.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Le problème : nos chiffres étaient dispersés dans huit outils</h2>
<p>Nos données de croissance étaient réparties sur huit outils mesurant chacun une partie différente de l'entonnoir, avec des chiffres qui se chevauchaient et aucun moyen simple de les dédupliquer. La direction voulait une vue unique de l'acquisition et de la conversion, ainsi que des principaux points de friction, depuis l'affichage d'une publicité jusqu'à la création d'un projet.</p>
<p class="mt-4">Nous avons donc entrepris de construire un tableau de bord unique qui :</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>suit les nouveaux comptes chaque mois et tout l'entonnoir, de l'impression publicitaire à la création de projet</li>
<li>affiche les dépenses publicitaires par plateforme et les visites de pages d'atterrissage par canal</li>
<li>collecte les données depuis HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn et Google Ads</li>
<li>n'autorise la connexion qu'à notre équipe, via l'authentification unique de l'entreprise</li>
</ul>
<p class="mt-4">À l'intérieur, chaque personne dispose de l'un des trois rôles suivants :</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Rôle</th><th class="py-3 px-4 font-bold border-b border-gray-200">Qui</th><th class="py-3 px-4 font-bold border-b border-gray-200">Ce qu'il peut faire</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">L'équipe qui construit le tableau de bord</td><td class="py-3 px-4">Tout : connecter et synchroniser les sources, modifier les données et préparer les métriques pour la direction</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Lecture</td><td class="py-3 px-4">La direction et toute personne ayant besoin des chiffres</td><td class="py-3 px-4">Consulter chaque métrique</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Publicités</td><td class="py-3 px-4">L'équipe marketing</td><td class="py-3 px-4">Tout ce qu'un lecteur peut faire, plus le module d'import d'annonces : charger une annonce une fois et la publier sur Meta, LinkedIn et Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Étape 1 : Concevoir dans Think4Ever</h2>
<p>Nous n'avons pas commencé dans un éditeur de code. Nous avons commencé dans Think4Ever, avec Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Décrire l'objectif.</strong> Nous avons noté les métriques souhaitées, leur découpage par section, les utilisateurs du tableau de bord et la définition du résultat terminé.</li>
<li><strong>Trancher d'abord les grandes décisions.</strong> Think4Ever a posé d'emblée les questions structurantes : fréquence de rafraîchissement des données, base de données à utiliser, définition d'un utilisateur actif et mode de connexion de chaque source.</li>
<li><strong>Répondre aux questions sur les exigences.</strong> En trois passes, nous avons fixé définitions de métriques, plages de dates et règles d'accès. Nous n'avons laissé l'IA décider que lorsque le choix importait peu.</li>
<li><strong>Approuver le plan.</strong> Nous avons vérifié les objectifs, rôles, règles, flux de travail et décisions techniques, puis cliqué sur Approve &amp; Build.</li>
<li><strong>Vérifier les écrans.</strong> Think4Ever a généré les neuf écrans, de la connexion aux notes chronologiques. Nous les avons vérifiés dans Preview Designs et comblé les manques avant qu'une seule ligne de code n'existe.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Exigences : objectifs, rôles et fonctionnalités validés avant tout code." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Exigences : objectifs, rôles et fonctionnalités validés avant tout code.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Le plan dans Think4Ever : chaque écran et bloc du tableau de bord." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Le plan dans Think4Ever : chaque écran et bloc du tableau de bord.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Les neuf écrans générés, prêts pour la revue." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Les neuf écrans générés, prêts pour la revue.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="L'écran Data Sources tel que conçu dans think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">L'écran Data Sources tel que conçu dans Think4Ever.</figcaption>
</figure>
<p class="mt-4">Le résultat était une source de vérité unique : chaque métrique définie et chaque écran validé. C'est ce qui a rendu l'étape suivante si rapide.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Étape 2 : Confier la conception à Cursor</h2>
<p>Une fois la conception approuvée, nous avons laissé Cursor écrire le code. Cursor lit la conception directement depuis Think4Ever via MCP, évitant toute perte lors d'un copier-coller de spécification. Notre <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">documentation Think MCP</a> explique comment connecter Claude, Codex et Cursor.</p>
<p class="mt-4"><strong>Connecter Cursor une seule fois.</strong> Dans le projet, ouvrez MCP &amp; Tools et créez un jeton d'accès. Ajoutez le serveur Think4Ever dans les paramètres MCP de Cursor, redémarrez Cursor et vérifiez que les outils Think4Ever se chargent. Les étapes sont identiques à celles de notre tutoriel <a href="/fr/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Concevoir dans Think, coder dans Codex</a>.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Think4Ever fournit l'extrait de configuration Cursor. Votre jeton n'est affiché qu'une fois." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever fournit l'extrait de configuration Cursor. Votre jeton n'est affiché qu'une fois.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Think4Ever connecté dans Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever connecté dans Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Copier le brief de construction.</strong> Dans UI Designs, cliquez sur Build UI et copiez le brief. Il indique à l'agent de charger le concept, les exigences techniques et les maquettes d'écrans avant d'écrire la moindre ligne de code.</p>
<p class="mt-4"><strong>Démarrer dans un dossier vide.</strong> Nous avons ouvert un dossier vierge dans Cursor, collé le brief et laissé Cursor récupérer la conception.</p>
<p class="mt-4">À partir de là, Cursor a construit une application Node.js et Express avec une base de données MySQL et un front-end en JavaScript pur. Il a câblé les sources de données et réalisé chaque écran conformément aux maquettes approuvées. L'exécution ayant lieu dans Cursor, elle ne consomme aucun crédit Think4Ever.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor construisant le tableau de bord à partir de la conception think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor construisant le tableau de bord à partir de la conception Think4Ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Rapatrier le code</h3>
<p>Pour maintenir la conception et le code synchronisés, nous avons connecté le projet à GitHub via la gestion de versions de Think4Ever. Un push depuis Cursor et un pull dans Think4Ever, et Think4Ever a relu le code pour cartographier ce que Cursor avait construit.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Le code du tableau de bord sur GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Le code du tableau de bord sur GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="Think4Ever relit le code et le relie à la conception." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever relit le code et le relie à la conception.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Comment les briques s'assemblent : chaque source atterrit dans une base unique avant d'être lue par le tableau de bord." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Comment les briques s'assemblent : chaque source atterrit dans une base unique avant d'être lue par le tableau de bord.</figcaption>
</figure>
<p class="mt-4">Think4Ever a également vérifié le code par rapport à nos propres règles de construction. Il a signalé que les routes API résidaient toutes dans un seul fichier serveur au lieu de dossiers séparés. Cela convient pour un outil interne pour l'instant, et notre revue de durcissement en production nous dira quand le découper avant qu'il ne grandisse.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Étape 3 : Vérifier par rapport à la conception</h2>
<p>Parce que la conception vit dans Think4Ever, la question « est-ce terminé ? » a une réponse claire. Nous avons demandé à Cursor de vérifier son travail par rapport au plan :</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Chaque écran des maquettes dispose d'une page</li>
<li>Les définitions des métriques dans le code correspondent à celles validées</li>
<li>Les rôles sont appliqués : les lecteurs ne peuvent ni modifier les données ni synchroniser les sources</li>
<li>Chaque graphique dispose d'états vide, chargement et erreur</li>
<li>Les tests et le build passent sur un clone propre</li>
</ul>
<p class="mt-4">Lorsque le code dérivait, nous ne débattions pas avec l'agent. Nous lui demandions de recharger les écrans et règles concernés depuis Think4Ever et de corriger l'écart. Lorsque nous voulions une évolution, nous la faisions d'abord dans la conception, puis faisions reconstruire par Cursor à partir du brief mis à jour.</p>
<p class="mt-4">Du premier prompt jusqu'à un tableau de bord utilisé chaque jour par l'équipe, il aura fallu deux jours, y compris les ajustements effectués en parallèle par plusieurs membres.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Une seule conception, plusieurs agents de codage</h2>
<p>Ce tableau de bord n'est pas un cas isolé. Chaque outil interne que nous construisons suit la même boucle : concevoir dans Think4Ever, construire avec l'agent de codage IA le mieux adapté, et vérifier le résultat face à la conception.</p>
<p class="mt-4">Cela nous permet de choisir l'agent selon le projet sans changer de méthode de travail : Cursor quand nous voulons rester dans l'éditeur, Codex pour de longues exécutions autonomes, et Claude pour passer un outil en revue et déceler les failles logiques. Pour utiliser Claude Code comme constructeur, consultez notre tutoriel <a href="/fr/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Concevoir dans Think, coder dans Claude</a>. La conception, les règles et la liste de contrôle restent identiques.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Une même conception dans Think4Ever alimente chaque agent de codage." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Une même conception dans Think4Ever alimente chaque agent de codage.</figcaption>
</figure>
<p class="mt-4">Parmi les autres outils construits ainsi figurent un outil pour notre programme early builders et Research Hub, qui suit ce que nous avons réalisé et ce qu'il reste à accomplir.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ce que nous avons appris</h2>
<p><strong>Définir les métriques avant le code.</strong> La plupart des bugs de tableaux de bord sont des bugs de définition. Trancher ce qui compte comme utilisateur actif dès les exigences nous a évité bien des reprises.</p>
<p class="mt-4"><strong>Modifier la conception, pas le prompt.</strong> Quand quelque chose doit changer, mettez-le à jour dans Think4Ever et reconstruisez. La conception reste la source de vérité.</p>
<p class="mt-4"><strong>Garder le brief à jour.</strong> Copiez-le à nouveau dès que vous modifiez la conception ou changez de projet, sinon l'agent travaille sur une ancienne version.</p>
<p class="mt-4"><strong>Traiter les jetons comme des mots de passe.</strong> Gardez-les hors du code et des captures d'écran, et révoquez tout jeton exposé.</p>
<p class="mt-4"><strong>Utiliser chaque outil pour ce qu'il fait le mieux.</strong> Il existe plus d'agents IA que jamais. L'enjeu est de savoir lequel convient à chaque tâche et de les relier. Think4Ever facilite cette connexion et évite toute perte de contexte.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Essayez par vous-même</h2>
<p>Choisissez un outil interne que vous remettez à plus tard. Concevez-le dans Think4Ever, connectez votre agent de codage préféré et laissez-le construire à partir du brief. Vous pouvez <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">commencer gratuitement</a> avec 500 crédits.</p>
<p class="mt-4">Vous voulez la configuration étape par étape ? Consultez notre tutoriel <a href="/fr/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Concevoir dans Think, coder dans Codex</a>. Les mêmes étapes fonctionnent pour Cursor.</p>
</section>
</div>
