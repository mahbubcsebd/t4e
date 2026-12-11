---
title: "La NSA recommande une transition immédiate vers la cryptographie post-quantique pour protéger les systèmes de sécurité nationale"
seoTitle: "Migration sécurité post-quantique : avis PQC de la NSA"
date: "2026-12-07"
description: "Repérez la cryptographie vulnérable au quantique dans votre code, identifiez quoi changer et quand, et comparez le code converti côte à côte."
author: "Sunil"
category: "Sécurité"
readTime: "8 min de lecture"
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Source : <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Communiqué de presse de la NSA : NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — La NSA recommande aux propriétaires, exploitants et fournisseurs de systèmes de sécurité nationale (NSS) d'accélérer immédiatement la transition vers la cryptographie post-quantique (PQC). Retarder cette modernisation expose des informations sensibles, augmente les coûts et perturbe des systèmes critiques.</p>
<p class="mt-4">Des entreprises spécialisées dans l'intelligence artificielle de pointe ont collaboré avec le gouvernement américain pour divulguer de façon responsable des découvertes récentes qui affectent la sécurité de certains systèmes cryptographiques actuellement utilisés. Cette menace, ajoutée aux préoccupations existantes liées à l'informatique quantique, représente un risque majeur pour les systèmes cryptographiques protégeant les informations sensibles. Les NSS, les infrastructures critiques et la quasi-totalité des technologies modernes reposent sur la cryptographie pour assurer la sécurité des communications et la fiabilité des systèmes. Des adversaires collectent déjà des informations chiffrées afin de les déchiffrer dès que ces capacités deviendront disponibles.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Le texte ci-dessus est traduit du communiqué de presse de la NSA. Think4Ever n'est ni affilié à la NSA ni approuvé par celle-ci.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Migration de sécurité post-quantique dans Think4Ever</h2>

<p class="mt-4">Identifiez la cryptographie de votre code qu'un ordinateur quantique peut casser, voyez ce qui doit changer et d'ici quand, et obtenez le code modifié côte à côte avec l'original, accompagné de la justification de chaque changement.</p>

<p class="mt-4">RSA, Diffie-Hellman et tous les algorithmes à courbes elliptiques peuvent être cassés par un ordinateur quantique de grande taille, quelle que soit la longueur de clé. Le trafic et les fichiers enregistrés aujourd'hui pourront être déchiffrés plus tard, et les signatures pourront être falsifiées. Les standards qui les remplacent sont publiés (ML-KEM pour l'échange de clés, ML-DSA et SLH-DSA pour les signatures), et le NIST a fixé le calendrier : les algorithmes classiques sont dépréciés après 2030 et interdits après 2035.</p>

<p class="mt-4">L'outil de migration lit une base de code et sa configuration et répond à quatre questions :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Où la cryptographie est-elle utilisée, avec fichier et numéro de ligne ?</li>
<li>Quelle partie est vulnérable face à un ordinateur quantique, et laquelle est déjà faible aujourd'hui ?</li>
<li>Qu'est-ce qui remplace chaque usage dans le langage et la bibliothèque utilisés ?</li>
<li>À quoi ressemble le code après la modification ?</li>
</ul>

<p class="mt-4">Cela fonctionne en trois étapes. Une analyse recense chaque occurrence ; un même code produit toujours la même liste. Des agents évaluateurs lisent ensuite le code autour des constats et documentent ce qu'une simple liste ne peut montrer : ce que protège chaque clé, qui est l'autre partie et ce qui ne conviendra plus. Enfin, à votre demande, des agents de conversion modifient le code. <strong>Votre espace de travail n'est jamais modifié sans votre accord.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 1 : Activer la fonctionnalité</h2>

<p class="mt-4">La migration est une capacité optionnelle, désactivée tant que vous ne l'activez pas. Ouvrez la liste des projets, accédez à <strong>API Keys &amp; Usage</strong> et repérez la carte <strong>Additional capabilities</strong>. Activez <strong>Post-Quantum Security Migration</strong>. Le réglage est enregistré immédiatement et s'applique à votre compte.</p>

<p class="mt-4">À partir de ce moment, la migration apparaît à deux endroits : comme parcours lors de la création d'un projet, et à l'intérieur de chaque projet sous <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Carte Additional capabilities avec Post-Quantum Security Migration activé" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 2 : Démarrer avec un nouveau projet</h2>

<p class="mt-4">Créez un projet. L'écran d'accueil demande ce que vous souhaitez faire ; choisissez <strong>Migration assessment</strong>. La carte mentionne les migrations que vous avez activées.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Écran d'accueil d'un nouveau projet avec le parcours Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Indiquez ensuite d'où provient le code : un dépôt GitHub, un fichier ZIP ou votre propre outil de contrôle de version. Pour GitHub, collez l'adresse et la branche, puis cliquez sur le bouton.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Étape de source du code avec une adresse GitHub et une branche" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Vous n'avez rien d'autre à faire. Le code est importé, le projet le lit et construit son plan, puis l'évaluation de migration démarre d'elle-même avec les réglages par défaut. La fenêtre s'ouvre dès que l'analyse initiale est terminée et se remplit pendant le travail des évaluateurs.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Évaluation de migration démarrée automatiquement après l'importation" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 3 : Ou démarrer dans un projet existant</h2>

<p class="mt-4">Dans un projet contenant déjà du code, ouvrez <strong>MCP &amp; Tools</strong> et choisissez <strong>Migration Assessment</strong> dans le groupe <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment dans le groupe Quality de MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Avant la première exécution, la fenêtre pose deux questions. <strong>Policy</strong> désigne le référentiel de règles appliqué au code. Les autorités n'ayant pas toutes les mêmes exigences, vous choisissez celui qui vous concerne :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (par défaut) : ML-KEM-768 et ML-DSA-65, échange de clés hybride, AES-128 et SHA-256 restent acceptables.</li>
<li><strong>CNSA 2.0</strong>, pour les systèmes de sécurité nationale américains : uniquement ML-KEM-1024 et ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>Profil européen</strong> : un algorithme post-quantique est toujours utilisé conjointement avec un algorithme classique.</li>
</ul>

<p class="mt-4">La seconde concerne <strong>la durée pendant laquelle les données doivent rester secrètes</strong>, information impossible à déduire du seul code. Si les données restent sensibles dans dix ans, le trafic enregistré aujourd'hui constitue le risque principal et l'échange de clés passe en premier. En cas de doute, conservez la valeur par défaut.</p>

<p class="mt-4">Cliquez sur <strong>Start the assessment</strong>. Cela prend quelques minutes et ne modifie rien dans votre code.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Fenêtre avant la première exécution avec les deux choix et le bouton de démarrage" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 4 : Lire le résultat</h2>

<p class="mt-4">La partie gauche affiche le verdict. Le nombre indique le niveau de préparation de 0 à 100 et la lettre correspond à la note ; juste à côté figurent l'effort estimé et les paramètres retenus pour l'exécution. Les tuiles colorées classent tout ce qui a été détecté selon l'ampleur du changement requis, du plus léger au plus lourd :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum :</strong> algorithmes post-quantiques ou hybrides normalisés, et environnements d'exécution qui les intègrent déjà.</li>
<li><strong>Not affected :</strong> chiffrements symétriques et fonctions de hachage. Ils sont listés pour que l'inventaire soit complet et n'entrent pas dans le score de préparation.</li>
<li><strong>Tests &amp; docs :</strong> tests, exemples et documentation. Séparés du code produit.</li>
<li><strong>Waits :</strong> certificats web publics, protocoles sans standard finalisé, matériel, code tiers. Détectés et listés, non modifiés.</li>
<li><strong>Settings :</strong> liste de courbes figée, limite de version TLS. Une ligne à modifier ou à supprimer.</li>
<li><strong>Upgrade :</strong> une version plus récente du runtime ou de la bibliothèque offre déjà le support post-quantique.</li>
<li><strong>Replace :</strong> signatures et accords de clés disposant d'un équivalent normalisé.</li>
<li><strong>Weak today :</strong> anciens protocoles, hachages cassés, clés courtes, clés stockées dans le code. À traiter en priorité, indépendamment du quantique.</li>
<li><strong>Redesign :</strong> chiffrement à clé publique et encapsulage de clés. Il n'existe pas de remplacement direct ; la conception doit évoluer.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Évaluation terminée avec le verdict à gauche et les modules à droite" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 5 : Trois vues sur les mêmes constats</h2>

<p class="mt-4"><strong>Quantum status</strong> montre la proportion de ce qui est cassé par un ordinateur quantique, de ce qui est déjà faible aujourd'hui et de ce qui est déjà sûr.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Carte Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> classe ces mêmes constats par usage : connexions, données stockées, signatures, jetons, clés et certificats, bibliothèques.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Carte What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> les positionne sur le calendrier de la politique choisie. L'échange de clés et le chiffrement passent en premier, car ce qui est enregistré aujourd'hui pourra être déchiffré plus tard ; viennent ensuite les signatures ; ce qui n'a pas encore de standard figure à la fin. Cliquez sur n'importe quelle ligne de ces cartes pour filtrer la liste de droite sur les constats correspondants.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when : les constats face aux échéances de la politique choisie" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 6 : Bibliothèques, plan et tailles</h2>

<p class="mt-4"><strong>Libraries and tools</strong> nomme chaque bibliothèque cryptographique, runtime et serveur détecté et précise ce qui apporte le support post-quantique : souvent un numéro de version.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and tools, chacun avec sa cible d'évolution" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> ordonne les travaux : supprimer ce qui est déjà faible aujourd'hui, mettre à niveau et assouplir les réglages, remplacer l'échange de clés et les signatures, reconcevoir le chiffrement à clé publique, faire suivre les tests et la documentation. La dernière étape — certificats, matériel et fournisseurs — se décide en dehors du code.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Cartes What it protects et What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Les clés et signatures post-quantiques sont nettement plus volumineuses que celles qu'elles remplacent. Le tableau <strong>How much larger keys and signatures become</strong> donne les chiffres afin de vérifier les colonnes de base de données, les jetons et les tampons mémoire en conséquence.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Carte What comes when avec les échéances de la politique" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 7 : Modules et constats</h2>

<p class="mt-4">Le côté droit liste les modules de la base de code, les plus complexes en premier. Ouvrez-en un pour lire les notes de l'évaluateur : l'usage cryptographique du module, les risques détectés dans le code avec fichier et ligne, ainsi que l'ordre des interventions.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Un module ouvert : risques avec fichier et ligne, et actions à mener" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">L'onglet <strong>What was found</strong> contient l'inventaire complet. Chaque entrée montre ce dont il s'agit, ce que cela devient, sa fréquence et son emplacement. Recherchez par nom, filtrez par groupe ou par module, ou arrivez ici depuis l'une des trois vues.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, filtré sur une ligne du calendrier" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 8 : Modifier le code</h2>

<p class="mt-4">Sous le verdict se trouve le bouton <strong>Convert the code</strong>. La conversion commence par trancher ce dont dépendent plusieurs fichiers, par exemple le nouveau format de clé et le fichier qui le définit. Ensuite, un agent par fichier applique les modifications, et une dernière passe vérifie que les fichiers modifiés restent cohérents ensemble.</p>

<p class="mt-4">L'onglet <strong>Converted code</strong> affiche le résultat. En haut figurent les décisions prises pour l'ensemble du projet. À gauche se trouvent les fichiers ; à droite, l'original et la version modifiée côte à côte.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code : décisions pour l'ensemble du projet, fichiers et comparaison" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Code original et code converti côte à côte" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Au-dessus de la comparaison, chaque changement est listé avec sa justification, et les notes de relecture précisent ce qui a été laissé à l'appréciation humaine et pourquoi.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Chaque changement avec sa justification et les notes de relecture" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jusqu'ici, votre espace de travail n'a pas été touché. Téléchargez l'une ou l'autre version en ZIP, ou cliquez sur <strong>Use the converted code</strong> pour placer les fichiers modifiés dans l'espace de travail. <strong>Put the original back</strong> annule cette opération.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Étape 9 : Exporter les résultats</h2>

<p class="mt-4">Le bouton <strong>PDF</strong> dans l'en-tête produit l'ensemble de l'évaluation sous forme de rapport. Sous le plan, <strong>Take the inventory with you</strong> propose deux fichiers : une nomenclature cryptographique (CBOM) au format CycloneDX avec fichier et ligne pour chaque entrée, et le même inventaire sous forme de feuille de calcul.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Tableau Libraries and tools, lignes jetons et runtime" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pour évaluer le code selon une autre politique, sélectionnez-la sous <strong>Assess again with other choices</strong> et cliquez sur <strong>Run again</strong>. Les évaluations précédentes restent conservées dans la liste en bas de page.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Tableau Libraries and tools, premières lignes" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce qu'il couvre et ce qui reste à votre charge</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Il lit le code source et la configuration du projet. Il ne voit pas l'intérieur des produits tiers fermés, des modules matériels ni du trafic réseau réel.</li>
<li>Les certificats web publics restent classiques pour l'instant : aucune autorité de certification publique ne délivre de certificats post-quantiques pour les serveurs web. Les certificats de votre propre autorité peuvent déjà migrer.</li>
<li>SAML, WebAuthn, DNSSEC et Kerberos n'ont pas encore de standard post-quantique finalisé. Ils sont détectés et listés, mais pas modifiés.</li>
<li>Lorsqu'un langage ou une bibliothèque ne dispose pas encore de support post-quantique publié, le résultat est une note, pas une modification.</li>
<li>Lorsque l'autre extrémité d'un échange ne fait pas partie du projet (un partenaire, une autre équipe, un appareil), le code reste inchangé et une note indique qui doit migrer en premier.</li>
<li>Relisez le code modifié comme vous le feriez pour tout changement avant sa mise en production, en commençant par les notes de relecture.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Ce qui est vérifié</h2>

<p class="mt-4">Soixante-quatre vérifications réparties en dix groupes :</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Algorithmes à clé publique dans le code :</strong> RSA, Diffie-Hellman, courbes elliptiques ; courbe et taille de clé ; finalité de chaque usage.</li>
<li><strong>Chiffrements symétriques, hachages, aléa :</strong> algorithmes et hachages faibles, modes opératoires, source d'entropie pour les clés.</li>
<li><strong>Code post-quantique déjà présent :</strong> implémentations pré-standard de Kyber et Dilithium, jeux de paramètres, construction des hybrides.</li>
<li><strong>Protocoles et jetons :</strong> versions et groupes TLS, SSH, VPN, JWT, SAML, chiffrement des e-mails et des fichiers.</li>
<li><strong>Paramètres, infrastructure, dépendances :</strong> serveurs web, bases de données, serveurs de messagerie, clés cloud, conteneurs, versions de bibliothèques.</li>
<li><strong>Clés et certificats dans le dépôt :</strong> fichiers de clés, commandes de génération, clés écrites en dur dans le code, encapsulage de clés.</li>
<li><strong>Exposition et priorité :</strong> risque « collecter maintenant, déchiffrer plus tard », falsification future, échéances de la politique choisie.</li>
<li><strong>Ce que la migration va impacter :</strong> tailles de champs et de tampons, jetons dans les cookies, données stockées, tiers externes, matériel.</li>
<li><strong>Capacité à migrer à nouveau :</strong> noms d'algorithmes centralisés, marqueur d'algorithme stocké avec les données.</li>
<li><strong>Anciennes faiblesses rencontrées en chemin :</strong> clés courtes, anciennes versions TLS, SHA-1, jetons sans signature.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Prêt à auditer votre code ?</strong> Démarrez gratuitement sur <a href="/fr/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, activez <strong>Post-Quantum Security Migration</strong> et lancez votre première évaluation.</p>
</section>
