---
title: "Le contexte n'est pas l'intention : le plan vivant comme référentiel des logiciels bâtis par IA"
seoTitle: "Contexte n'est pas intention : le plan vivant du logiciel IA"
description: "Comment un plan vivant approuvé complète les agents de codage IA, et pourquoi il diffère de la recherche de code et des wikis générés."
date: "20 octobre 2026"
readTime: "8 min de lecture"
category: "Architecture"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Le contexte n'est pas l'intention : le plan vivant comme système de référence pour les logiciels bâtis par l'IA</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Comment un plan vivant approuvé complète les agents de codage IA, et pourquoi il relève d'une autre catégorie que la recherche de code ou les wikis de dépôt générés automatiquement. Voyez-le comme une documentation vivante pour les logiciels bâtis par l'IA</p>

<p>L'IA a rendu le code bon marché. Elle n'a pas rendu le code juste.</p>

<p class="mt-4">Un développeur peut désormais demander à Claude Code ou Cursor une fonctionnalité de remise sur l'écran de commande et obtenir en une seule session un point de terminaison fonctionnel, une interface et des tests. La difficulté s'est déplacée. La question n'est plus &ldquo;pouvons-nous écrire ceci ?&rdquo; mais &ldquo;est-ce bien ce que nous avons convenu de construire, cela s'intègre-t-il au reste du système et pouvons-nous prouver qu'il est sûr de le livrer ?&rdquo; Les agents de codage travaillent à partir de ce qui se trouve dans leur session. Chacun ne voit que sa propre tranche du système. Aucun ne dispose d'un référentiel partagé et approuvé de ce que le système doit être.</p>

<p class="mt-4">Ce référentiel est ce que Think4Ever appelle le <strong>plan vivant</strong>. Cet article explique ce qu'il contient, ce que chaque profil d'une équipe de livraison en fait, comment il s'intègre aux agents de codage que les équipes utilisent déjà, et pourquoi il appartient à une catégorie distincte des outils d'intelligence de code tels que Sourcegraph et DeepWiki, même si tous trois peuvent répondre à des questions sur une base de code.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ce qu'est le plan vivant</h2>
<p>Chaque projet Think4Ever produit le même ensemble d'artefacts connectés et vérifiables, qu'il parte d'une phrase d'intention métier (<strong>Design from intent</strong>) ou d'un dépôt existant (<strong>Analyze existing code</strong>). On compte treize artefacts répartis en cinq familles :</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Famille</th>
<th class="px-6 py-3 border border-gray-200">Artefacts</th>
<th class="px-6 py-3 border border-gray-200">La question qu'elle tranche</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Intention</td>
<td class="px-6 py-4 border border-gray-200">Exigences, carte du concept, architecture fonctionnelle</td>
<td class="px-6 py-4 border border-gray-200">Que construisons-nous, et pour qui ?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Comportement</td>
<td class="px-6 py-4 border border-gray-200">Flux métier, règles métier, rôles et permissions</td>
<td class="px-6 py-4 border border-gray-200">Comment cela doit-il fonctionner, et que doit-il toujours rester vrai ?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Structure</td>
<td class="px-6 py-4 border border-gray-200">Objets de données, cartes d'intégration et API, architecture technique et diagrammes</td>
<td class="px-6 py-4 border border-gray-200">De quoi est-ce fait, et où vont les données ?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Expérience</td>
<td class="px-6 py-4 border border-gray-200">Maquettes UI</td>
<td class="px-6 py-4 border border-gray-200">Que verront les utilisateurs ?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Livraison et assurance</td>
<td class="px-6 py-4 border border-gray-200">Documents d'exigences, feuille de route et plan de construction, rapport de maturité production</td>
<td class="px-6 py-4 border border-gray-200">Que livrons-nous, dans quel ordre, et est-ce prêt ?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Trois propriétés en font bien plus qu'une documentation :</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Il est approuvé, pas seulement généré.</strong> Les exigences sont produites par ThinkBrain à partir de votre objectif et de vos réponses, puis vérifiées, ajustées et approuvées par des humains. Les règles métier sont formulées en langage clair et sous forme d'une expression courte, avec un type, une sévérité et un comportement en cas d'infraction. Une règle telle que &ldquo;Le nom d'utilisateur est la clé métier unique&rdquo; porte l'expression <code>!exists(user, user.username)</code>, est reliée aux flux d'inscription et de profil, et spécifie un rejet 400 lorsqu'elle est enfreinte. C'est un élément qu'un responsable métier peut signer et qu'un testeur peut exécuter.</li>
<li><strong>Il est connecté.</strong> Les blocs du concept sont reliés aux écrans, flux, objets de données et règles. Modifiez un bloc et vous voyez immédiatement quels flux, règles et objets il touche avant qu'une ligne ne soit codée.</li>
<li><strong>Il est vivant dans les deux sens.</strong> Partir du code récupère le plan pour des systèmes qui n'en ont jamais eu. Partir de l'intention produit le plan avant le code. Dans les deux cas, une nouvelle analyse après des modifications externes remet le plan à niveau, et les documents d'exigences sont régénérés depuis l'état actuel d'un simple clic sur Rebuild.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Résumé Concept Ready : un paragraphe d'intention a produit 75 éléments de plan pour un outil IA de planification de retraite" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Résumé Concept Ready : un paragraphe d'intention a produit 75 éléments de plan pour un outil IA de planification de retraite.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Un seul plan, six profils</h2>
<p>Les mêmes artefacts servent des personnes très différentes. Ce qui change, c'est le premier clic.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Développeurs : &ldquo;Cessez de réexpliquer votre produit à chaque agent.&rdquo;</h3>
<p>La frustration du développeur, ce sont les vingt premières minutes de chaque session d'agent : redécrire le modèle de données, les règles et les écrans, puis rattraper l'agent lorsqu'il invente un schéma ou casse un appelant. Avec le plan connecté via MCP, l'agent récupère le concept, les objets de données, les règles et l'UI prévue au lieu de les deviner. Sur un dépôt repris, le développeur lit les résumés de blocs et les flux métier avant de lire le code.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Ouvre en premier :</strong> Carte du concept et résumés, Objets de données, Règles métier, Maquettes UI. <strong>Résultat :</strong> moins de prompts répétés et de reprises, des agents qui cessent d'inventer des schémas, et une prise en main plus rapide, dans l'éditeur déjà utilisé.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Architectes et responsables techniques : &ldquo;Votre architecture, appliquée par chaque agent.&rdquo;</h3>
<p>Lorsque dix agents écrivent du code en parallèle, l'architecture dérive d'une session à l'autre, et les diagrammes tracés une fois sont périmés dès le sprint suivant. Le plan fait de l'ERD, des contrats d'API, de la carte d'intégration et des règles nommées la source de vérité lue par chaque agent. L'impact est vérifié dans le plan avant qu'un changement ne soit approuvé, et le durcissement en production est exécuté avant chaque livraison.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Ouvre en premier :</strong> Architecture technique, Objets de données, Cartes d'intégration, Carte du concept. <strong>Résultat :</strong> une architecture appliquée plutôt que simplement documentée, et un refactoring ou une modernisation plus sûrs des systèmes existants.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Chefs de produit et responsables métier : &ldquo;Approuvez l'intention. Ayez la certitude qu'elle a été construite.&rdquo;</h3>
<p>Les exigences dérivent entre présentations, tickets et code, et il existe rarement un moyen de vérifier que ce qui est livré correspond à ce qui a été approuvé. Les responsables travaillent en langage clair : objectifs, flux avec chemins de succès et d'échec, règles avec sévérités, et aperçu UI cliquable. Ils approuvent le plan de construction phase par phase, et chaque règle est reliée au code qu'elle régit.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Ouvre en premier :</strong> Exigences, Flux métier, Règles métier, Maquettes UI. <strong>Résultat :</strong> ce qui est livré correspond à ce qui a été approuvé, avec moins de surprises tardives.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, sécurité, risques et conformité : &ldquo;Vérifiez le système, pas seulement le diff.&rdquo;</h3>
<p>On demande de plus en plus aux réviseurs de valider du code bâti par IA que personne n'a documenté. Le plan leur fournit des flux métier dont les chemins d'échec forment des canevas de tests prêts à l'emploi, des règles dont le comportement en cas d'infraction définit le résultat attendu, une matrice rôles et permissions à tester rôle par rôle, des diagrammes de flux de données et de sécurité, ainsi qu'un rapport de maturité classant les constats par sévérité.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Ouvre en premier :</strong> Flux métier, Règles métier, Rôles et permissions, Rapport de maturité. <strong>Résultat :</strong> des preuves pour la revue et l'audit, et une visibilité sur du code qu'ils n'ont pas écrit.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Dirigeants : &ldquo;Développez l'usage de l'IA sans perdre le contrôle.&rdquo;</h3>
<p>DSI, CTO et DAF financent outils IA et sous-traitance sans vision claire de la cohérence ou de la sûreté des livrables, tandis que la connaissance système reste enfermée chez les individus, prestataires et historiques de chat. Le plan forme un référentiel gouverné unique entre équipes, prestataires et agents. Les dirigeants consultent le score et la note de maturité sur chaque version candidate, lisent le résumé du concept et exigent les phases de feuille de route avant le budget plutôt qu'après.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Ouvre en premier :</strong> Rapport de maturité production, Documents d'exigences, Phases de feuille de route. <strong>Résultat :</strong> retour sur investissement IA maîtrisé, et un savoir qui reste dans l'entreprise.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Partenaires conseil et delivery : &ldquo;Comprendre, encoder, construire, gouverner.&rdquo;</h3>
<p>Les partenaires recommencent la découverte à chaque mission et perdent du contexte entre conseil et livraison. Avec le plan, ils cartographient le système existant du client dès la première semaine, valident le périmètre sur le plan plutôt que sur des diapositives, et remettent le plan et les spécifications reconstruites avec le code.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Ouvre en premier :</strong> Architecture fonctionnelle, Documents d'exigences, Plan de construction. <strong>Résultat :</strong> une méthode répétable vendue comme un résultat, avec transfert de savoir au client.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Un seul changement, tous les profils dans la boucle</h3>
<p class="text-sm leading-relaxed text-gray-700">Les profils se rejoignent sur une seule modification. Un responsable des opérations commerciales approuve une règle : toute commande remisée de plus de 15 % exige l'accord d'un directeur commercial, et cette approbation est journalisée sur la commande. Des semaines plus tard, un développeur demande à Claude Code d'ajouter des remises de volume pour les commandes partenaires via l'API ; l'agent lit la règle via Think MCP. Sa proposition applique automatiquement jusqu'à 25 % sur le chemin API : Think4Ever signale aussitôt le conflit et affiche son impact sur l'API de tarification, l'écran de commande, les notifications d'approbation et les tests. L'architecte examine l'impact, corrige et approuve. Direction et sécurité voient la décision tracée, et le durcissement est relancé avant la mise en production. Rien n'est réexpliqué, et rien ne part sans approbation.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Comment le plan complète Claude Code et Cursor</h2>
<p>Think4Ever ne cherche pas à remplacer l'agent de codage. Claude Code répond à &ldquo;comment écrire ce code ?&rdquo; Think4Ever répond à &ldquo;que doit être ce système ?&rdquo; Les deux se relient via le Model Context Protocol, le standard ouvert qu'utilisent à la fois <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> et <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> pour se connecter aux outils et sources de données externes [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Le fonctionnement.</strong> Vous connectez votre agent à un projet une seule fois via <em>MCP &amp; Tools</em>. Think MCP sert ensuite le plan à tout client MCP : Claude Code, Cursor, Codex, Windsurf et d'autres. L'agent lit concepts, flux, règles, objets de données et écrans comme des données structurées. Les agents externes tournent sur votre propre abonnement et ne consomment pas de crédits Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP sert le plan à tout client MCP" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP sert le plan à tout client MCP.</figcaption>
</figure>

<p><strong>Ce qui change en pratique.</strong> Lors d'une session Claude Code documentée, le développeur a demandé à l'agent de construire l'UI en local. L'agent n'a rien conçu lui-même : il a récupéré 21 écrans finalisés sous forme structurée, avec balisage des pages, feuille de style globale et contrat de design écrit, et obtenu une application navigable sur localhost. Interrogé ensuite pour les méthodes serveur, il a récupéré un ERD à 23 entités et les règles métier nommées et a codé en s'y conformant, sans aucune réexplication. Une version condensée et simulée de cette session figure dans <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Une spécification, chaque agent : unifier l'écosystème développeur agentique via Think4Ever et MCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Là où chaque outil excelle</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Sujet</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Plan vivant Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Écriture, refactoring et test du code</td>
<td class="px-6 py-4 border border-gray-200">Principal</td>
<td class="px-6 py-4 border border-gray-200">Fournit la spécification à respecter</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Mémoire du produit</td>
<td class="px-6 py-4 border border-gray-200">Un contexte neuf à chaque session, plus les fichiers d'instructions écrits par le développeur : <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> pour Claude Code, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> pour Cursor [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Un modèle persistant et vérifié partagé par chaque agent et chaque personne</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Qui peut lire et modifier</td>
<td class="px-6 py-4 border border-gray-200">Développeurs</td>
<td class="px-6 py-4 border border-gray-200">Développeurs, architectes, managers, QA, sécurité, dirigeants, partenaires</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Règles métier et critères d'acceptation</td>
<td class="px-6 py-4 border border-gray-200">Ce qui figure dans le prompt ou le code</td>
<td class="px-6 py-4 border border-gray-200">Règles nommées et approuvées avec sévérité et comportement en cas d'infraction</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Planification du travail</td>
<td class="px-6 py-4 border border-gray-200">L'agent planifie tâche par tâche</td>
<td class="px-6 py-4 border border-gray-200">Plan de construction par phase de feuille de route, chaque étape nommant pages, API, données, agent et écran cible ; rien ne s'exécute sans confirmation</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Préparation à la mise en production</td>
<td class="px-6 py-4 border border-gray-200">Tests écrits par l'agent</td>
<td class="px-6 py-4 border border-gray-200">39 contrôles sur 9 piliers, notés de A à E, avec constats renvoyés à votre agent via Fix findings sur MCP</td>
</tr>
</tbody>
</table>
</div>

<p>La boucle fonctionne dans les deux sens. Les constats de durcissement partent vers Claude Code ou Cursor via <em>Fix findings</em>. Le code modifié hors de Think4Ever est réanalysé afin que le plan reste à jour. Les équipes gardent l'éditeur, l'agent et le modèle qu'elles préfèrent ; le plan est ce qui demeure constant lorsque ceux-ci changent.</p>

<p class="mt-4"><strong>Conseil pratique tiré du guide :</strong> construisez écran par écran d'après l'UI planifiée. Les équipes qui sautent la conception UI laissent l'outil de codage inventer les écrans, et cela se voit.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">En quoi il diffère de la recherche de code et des wikis de dépôt</h2>
<p>Sourcegraph et DeepWiki sont de bons produits, et ils répondent à de vraies questions. Il est utile de préciser exactement à quelles questions.</p>

<p class="mt-4"><strong>Sourcegraph</strong> est une plateforme entreprise de recherche et d'intelligence de code. Son <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">offre Enterprise</a> couvre &ldquo;la recherche et la navigation dans toute votre base de code&rdquo;, <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> (&ldquo;un outil agentique de recherche de code qui comprend les questions en langage naturel sur votre base de code&rdquo;), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> pour &ldquo;des modifications de code à grande échelle sur de nombreux dépôts et hébergeurs&rdquo;, et un <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">serveur MCP</a> qui connecte des agents tels que <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex et <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> à la recherche de code de l'instance, en cloud dédié ou auto-hébergé, à partir de 16 k$ par an [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Si la question est &ldquo;où cette fonction est-elle appelée à travers 4 000 dépôts ?&rdquo; ou &ldquo;modifier cet appel d'API partout&rdquo;, Sourcegraph est conçu pour cela.</p>

<p class="mt-4"><strong>DeepWiki</strong>, conçu par Cognition (l'équipe derrière Devin), a été <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">lancé en mai 2025</a> pour &ldquo;transformer gratuitement n'importe quel dépôt GitHub public en documentation à jour avec laquelle vous pouvez dialoguer&rdquo; [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. D'après <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">la documentation de Devin</a>, il &ldquo;génère automatiquement des diagrammes d'architecture, de la documentation et des liens vers le code source&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]. Son <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">serveur MCP</a> offre trois outils aux agents (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> et <code>ask_question</code>) et est gratuit pour les dépôts publics ; les dépôts privés passent par un compte Devin [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Si la question est &ldquo;aidez-moi à comprendre ce dépôt rapidement&rdquo;, DeepWiki est difficile à battre.</p>

<p class="mt-6">Tous deux sont des <strong>moteurs de contexte</strong>. Ils lisent le code existant et le retrouvent ou le résument. Le plan vivant est un <strong>système de référence pour l'intention</strong>. La différence apparaît à cinq niveaux.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Descriptif contre normatif.</strong> Un moteur de contexte vous dit ce que fait le code. Le plan dit aussi ce que le système est censé faire, tel qu'approuvé par ses responsables. Lorsque le code valide automatiquement des remises partenaires jusqu'à 25 % alors que la règle approuvée les plafonne à 15 % sans validation d'un manager, un moteur de contexte rapporte fidèlement 25 %. Le plan signale le conflit.</li>
<li><strong>Dérivé contre détenu.</strong> Un wiki généré depuis le code est régénéré depuis le code ; il ne peut pas contenir une décision que le code ne reflète pas encore. Les artefacts du plan sont vérifiés, modifiés et approuvés par les responsables métier, architectes et équipes sécurité, et persistent lorsque le code change.</li>
<li><strong>Existant uniquement contre bidirectionnel.</strong> L'intelligence de code a besoin de code. Le plan peut partir d'un paragraphe d'intention avant qu'une ligne n'existe (dans l'exemple du planificateur de retraite : 23 blocs de concept, 20 objets de données, 11 flux métier, 9 règles métier, 8 intégrations et 4 rôles), ou d'un dépôt existant. Les deux aboutissent au même modèle.</li>
<li><strong>Public développeur contre tous les rôles.</strong> Les résultats de recherche et wikis liés au code sont écrits pour les ingénieurs. Le plan présente le même système comme un flux pour l'analyste, des règles pour le responsable métier, une matrice de permissions pour la sécurité, un ERD pour l'ingénieur et une note de maturité pour le dirigeant.</li>
<li><strong>Réponses contre gouvernance.</strong> Les moteurs de contexte aident à répondre à une question ou faire une modification. Le plan ajoute les étapes autour du changement : impact affiché avant exécution, plan de construction approuvé avant le lancement des agents, et jalon de maturité production avec preuves exportables avant la livraison.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Les colonnes Sourcegraph et DeepWiki résument les pages éditeurs citées ci-dessus [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], consultées le 19 octobre 2026. &ldquo;Non&rdquo; signifie que ces pages ne décrivent aucune capacité de ce type.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Dimension</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Plan vivant Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Point de départ</td>
<td class="px-6 py-4 border border-gray-200">Code existant, à l'échelle entreprise</td>
<td class="px-6 py-4 border border-gray-200">Un dépôt existant</td>
<td class="px-6 py-4 border border-gray-200">Intention métier ou code existant</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Production principale</td>
<td class="px-6 py-4 border border-gray-200">Résultats de recherche, graphe de code, éditions à grande échelle</td>
<td class="px-6 py-4 border border-gray-200">Wiki généré, diagrammes, questions-réponses liées aux sources</td>
<td class="px-6 py-4 border border-gray-200">13 artefacts connectés : exigences, flux, règles, rôles, données, architecture, UI, plans, maturité</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Source de vérité</td>
<td class="px-6 py-4 border border-gray-200">Le code</td>
<td class="px-6 py-4 border border-gray-200">Le code</td>
<td class="px-6 py-4 border border-gray-200">L'intention approuvée, maintenue synchronisée avec le code</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Règles métier</td>
<td class="px-6 py-4 border border-gray-200">Trouvées dans le code si vous les cherchez</td>
<td class="px-6 py-4 border border-gray-200">Expliquées si présentes dans le code</td>
<td class="px-6 py-4 border border-gray-200">De premier plan, approuvées, avec sévérité et comportement en cas d'infraction</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Utilisateurs principaux</td>
<td class="px-6 py-4 border border-gray-200">Développeurs, équipes plateforme</td>
<td class="px-6 py-4 border border-gray-200">Développeurs</td>
<td class="px-6 py-4 border border-gray-200">Tous les rôles de livraison</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Alimente les agents via MCP</td>
<td class="px-6 py-4 border border-gray-200">Oui</td>
<td class="px-6 py-4 border border-gray-200">Oui</td>
<td class="px-6 py-4 border border-gray-200">Oui</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Approbation et impact avant changement</td>
<td class="px-6 py-4 border border-gray-200">Non</td>
<td class="px-6 py-4 border border-gray-200">Non</td>
<td class="px-6 py-4 border border-gray-200">Oui</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Jalon de maturité production</td>
<td class="px-6 py-4 border border-gray-200">Non</td>
<td class="px-6 py-4 border border-gray-200">Non</td>
<td class="px-6 py-4 border border-gray-200">39 contrôles, 9 piliers, note de A à E</td>
</tr>
</tbody>
</table>
</div>

<p>Fournir du contexte aux agents via MCP est désormais courant, et le plan ne prétend pas en avoir l'exclusivité. Ce qu'il ajoute, c'est que le contexte reçu par l'agent est celui que l'entreprise a approuvé.</p>

<p class="mt-4">Ces outils fonctionnent aussi très bien ensemble. Une entreprise peut utiliser Sourcegraph pour explorer un vaste patrimoine de code, DeepWiki pour s'orienter dans une dépendance open source, et le plan vivant comme spécification gouvernée des produits qu'elle construit et fait évoluer. La recherche vous dit ce qui est là. Le plan vous dit ce qui doit être là, et vérifie l'écart avant la mise en production.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">À quoi cela ressemble tout au long du cycle de vie</h2>
<p>Le plan n'est pas un livrable de phase de conception qu'on range sur une étagère. La plupart des artefacts continuent d'agir pendant la construction, les tests et les évolutions.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Moment</th>
<th class="px-6 py-3 border border-gray-200">Sans plan vivant</th>
<th class="px-6 py-3 border border-gray-200">Avec les artefacts Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Lancement</td>
<td class="px-6 py-4 border border-gray-200">Exigences dans des présentations et tickets, interprétées différemment par chaque équipe</td>
<td class="px-6 py-4 border border-gray-200">Objectifs, rôles, épopées et récits approuvés dont découle chaque artefact suivant</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Revue de conception</td>
<td class="px-6 py-4 border border-gray-200">Un diagramme tracé une fois, périmé au sprint suivant</td>
<td class="px-6 py-4 border border-gray-200">Concept, flux, données et écrans générés ensemble et gardés connectés</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Session d'agent</td>
<td class="px-6 py-4 border border-gray-200">Début de chaque session passé à redécrire le modèle de données et les règles</td>
<td class="px-6 py-4 border border-gray-200">L'agent récupère schéma, règles et écrans via MCP et construit en s'y conformant</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Tests</td>
<td class="px-6 py-4 border border-gray-200">Cas de test rétro-conçus à partir du code déjà écrit</td>
<td class="px-6 py-4 border border-gray-200">Cas de test tirés des flux approuvés et des chemins d'infraction aux règles</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Mise en production</td>
<td class="px-6 py-4 border border-gray-200">Décision au ressenti</td>
<td class="px-6 py-4 border border-gray-200">Score et note de maturité et constats classés, avec correctifs transmis aux agents</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Évolution et intégration</td>
<td class="px-6 py-4 border border-gray-200">Lire le code, demander à ceux qui restent</td>
<td class="px-6 py-4 border border-gray-200">Lire les résumés et flux, vérifier l'impact dans le plan, réanalyser pour rester synchronisé</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Deux exemples tirés du guide des artefacts de conception le montrent concrètement :</p>

<div class="space-y-4">
<p><strong>Récupérer un plan depuis le code.</strong> L'API publique OpenAPI Petstore, une API Spring Boot sans document de conception, a été importée depuis GitHub (26 fichiers). Think4Ever a retrouvé 10 écrans, 10 flux métier, 11 règles métier, 6 objets de données, 4 rôles et 4 modules. Des règles telles que &ldquo;Le jeton de session expire une heure après émission&rdquo; sont ressorties en langage clair, prêtes à être confirmées ou corrigées par un responsable métier. Le dépôt source n'a pas été modifié.</p>

<p><strong>Conditionner une mise en production à des preuves.</strong> Natter, une application de messagerie React construite avec Lovable, semblait terminée. La revue de maturité a analysé 86 fichiers en moins de six minutes et lui a attribué 57, note D. Le constat principal portait sur l'absence d'autorisation côté serveur : l'identité était fournie par le client, si bien que n'importe quel utilisateur pouvait usurper n'importe qui. Le constat a été envoyé à un agent via Fix findings plutôt qu'en production.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Rapport de maturité production pour Natter : 86 fichiers, score 57, note D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Rapport de maturité production pour Natter : 86 fichiers, score 57, note D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bien démarrer</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Choisissez votre point d'entrée.</strong> Partez de l'intention pour un nouveau produit, ou pointez <em>Analyze existing code</em> sur un dépôt et une branche pour un système existant.</li>
<li><strong>Vérifiez et approuvez.</strong> Parcourez exigences, flux et règles avec les personnes qui en répondent. Lisez les règles à voix haute avec le responsable métier ; ce sont les décisions les plus souvent laissées implicites.</li>
<li><strong>Connectez votre agent.</strong> Ajoutez Think MCP une seule fois à Claude Code, Cursor ou Codex, et demandez à l'agent de récupérer le concept, le schéma et les règles avant d'écrire du code.</li>
<li><strong>Validez la mise en production.</strong> Lancez le durcissement en production, renvoyez les contrôles en échec à votre agent et régénérez les documents d'exigences afin que les spécifications correspondent à ce qui part en production.</li>
</ol>

<p class="mt-6">Le guide complet, avec captures d'écran pour chaque phase et profil, figure dans le <a href="/fr/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">guide des artefacts de conception</a>.</p>

<p class="mt-4 font-semibold text-gray-800">Les agents IA écrivent le code. Le plan vivant le garde cohérent et gouverné.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Sources</h2>
<p class="text-xs text-gray-400 mb-4">Pages éditeurs consultées le 19 octobre 2026.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/fr/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Mettre le plan à l'œuvre (guide des artefacts de conception)</a>&rdquo; &mdash; <a href="/fr/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
