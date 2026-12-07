---
title: 'NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems'
seoTitle: 'Post-Quantum Security Migration: Act on the NSA PQC Advisory'
date: '2026-12-07'
description: 'Find the cryptography in your code that a quantum computer breaks, see what has to change and by when, and get the changed code next to the original.'
author: 'Sunil'
category: 'Security'
readTime: '8 min read'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Source: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSA press release: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA advises National Security Systems (NSS) owners, operators, and vendors to immediately accelerate the transition to post-quantum cryptography (PQC). Delaying modernization exposes sensitive information, increases costs, and disrupts critical mission systems.</p>
<p class="mt-4">Frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use. This threat, alongside the existing concerns about quantum computing, presents a significant threat to cryptographic systems protecting sensitive information. NSS, critical infrastructure, and nearly every other facet of modern technology depend on cryptography for secure communications and trusted systems. Adversaries are already collecting encrypted information to decrypt once the capabilities become available.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">The text above is quoted from the NSA press release. Think4Ever is not affiliated with or endorsed by the NSA.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Post-Quantum Security Migration in Think4Ever</h2>

<p class="mt-4">Find the cryptography in your code that a quantum computer breaks, see what has to change and by when, and get the changed code next to the original, with the reason for every change.</p>

<p class="mt-4">RSA, Diffie-Hellman and every elliptic-curve algorithm can be broken by a large quantum computer, at any key size. Traffic and files that are recorded today can be decrypted later, and signatures can be forged later. The standards that replace them are published (ML-KEM for key exchange, ML-DSA and SLH-DSA for signatures), and NIST has set the dates: the classical algorithms are deprecated after 2030 and not allowed after 2035.</p>

<p class="mt-4">The migration reads a codebase and its settings and answers four questions:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Where is cryptography used, with file and line?</li>
<li>Which of it does a quantum computer break, and which is weak already today?</li>
<li>What replaces each use in the language and library you have?</li>
<li>How does the code look after the change?</li>
</ul>

<p class="mt-4">It works in three steps. A scan lists every reference; the same code always gives the same list. Reviewer agents then read the code around the findings and write down what a list cannot show: what each key protects, who is on the other side, what will no longer fit. Finally, on your request, conversion agents change the code. <strong>Your workspace is not touched until you say so.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 1: Switch it on</h2>

<p class="mt-4">The migration is an optional capability and is off until you switch it on. Open the project list, go to <strong>API Keys &amp; Usage</strong> and find the card <strong>Additional capabilities</strong>. Switch <strong>Post-Quantum Security Migration</strong> on. The setting is saved at once and belongs to your account.</p>

<p class="mt-4">From this moment the migration appears in two places: as a path when you create a project, and inside every project under <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Additional capabilities card with Post-Quantum Security Migration switched on" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 2: Start with a new project</h2>

<p class="mt-4">Create a project. The start screen asks what you want to do; choose <strong>Migration assessment</strong>. The card names the migrations you have switched on.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Start screen of a new project with the Migration assessment path" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Next, say where the code comes from: a GitHub repository, a ZIP file, or your own version control. For GitHub, paste the address and the branch and press the button.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Code source step with a GitHub address and a branch" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Nothing more is needed from you. The code is imported, the project reads it and builds its blueprint, and then the migration assessment starts by itself with the default choices. The window opens when the scan is done and fills in while the reviewers work.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Migration assessment that started by itself after the import" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 3: Or start in a project you already have</h2>

<p class="mt-4">In a project that already has code, open <strong>MCP &amp; Tools</strong> and choose <strong>Migration Assessment</strong> in the <strong>Quality</strong> group.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment in the Quality group of MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Before the first run the window asks two things. <strong>Policy</strong> is the rule set the code is checked against. The authorities do not agree with each other, so you choose one:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (the default): ML-KEM-768 and ML-DSA-65, hybrid key exchange, AES-128 and SHA-256 remain acceptable.</li>
<li><strong>CNSA 2.0</strong>, for United States national security systems: ML-KEM-1024 and ML-DSA-87 only, AES-256, SHA-384.</li>
<li><strong>European profile</strong>: a post-quantum algorithm is always used together with a classical one.</li>
</ul>

<p class="mt-4">The second is <strong>how long the data must stay secret</strong>, which cannot be read from code. If the data is still sensitive in ten years, traffic recorded today is the main risk and key exchange comes first. If you do not know, leave the default.</p>

<p class="mt-4">Press <strong>Start the assessment</strong>. It takes a few minutes and changes nothing in your code.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Window before the first run with the two choices and the start button" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 4: Read the result</h2>

<p class="mt-4">The left side is the verdict. The number is the readiness from 0 to 100 and the letter is the grade; next to them are the estimated effort and the choices the run was made with. The coloured tiles sort everything that was found by how it moves, from light to heavy:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> standard post-quantum or hybrid algorithms, and runtimes that already have them.</li>
<li><strong>Not affected:</strong> symmetric ciphers and hashes. They are listed so that the inventory is complete and do not count in the readiness.</li>
<li><strong>Tests &amp; docs:</strong> tests, examples and documentation. Kept apart from the product code.</li>
<li><strong>Waits:</strong> public web certificates, protocols with no finished standard, hardware, third-party code. Found and listed, not changed.</li>
<li><strong>Settings:</strong> a fixed curve list, a TLS version limit. One line changes or goes away.</li>
<li><strong>Upgrade:</strong> a newer release of the runtime or library already has post-quantum support.</li>
<li><strong>Replace:</strong> signatures and key agreement with a standard counterpart.</li>
<li><strong>Weak today:</strong> old protocol versions, broken hashes, short keys, keys kept with the code. These come first whatever happens with quantum computers.</li>
<li><strong>Redesign:</strong> public-key encryption and key wrapping. There is no drop-in replacement; the design changes.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Finished assessment with the verdict on the left and the modules on the right" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 5: Three views of the same findings</h2>

<p class="mt-4"><strong>Quantum status</strong> shows how much of what was found a quantum computer breaks, how much is weak today and how much is already safe.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Quantum status card" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> sorts the same findings by purpose: connections, stored data, signatures, tokens, keys and certificates, libraries.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="What it protects card" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> puts them on the calendar of the chosen policy. Key exchange and encryption come first, because what is recorded today can be decrypted later; signatures follow; what has no standard yet is at the end. Click any line in these cards and the list on the right shows only the matching findings.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: the findings against the dates of the chosen policy" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 6: Libraries, the plan and sizes</h2>

<p class="mt-4"><strong>Libraries and tools</strong> names every crypto library, runtime and server that was found and says what gives it post-quantum support: often a version number.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and tools, each with what it becomes" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> puts the work in order: remove what is weak today, upgrade and free the settings, replace key exchange and signatures, redesign public-key encryption, bring tests and documentation along. The last step, certificates, hardware and suppliers, is decided outside the code.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="What it protects and What comes when cards" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Post-quantum keys and signatures are much larger than the ones they replace. The table <strong>How much larger keys and signatures become</strong> gives the numbers, so that database columns, tokens and buffers can be checked against them.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="What comes when card with the policy dates" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 7: Modules and findings</h2>

<p class="mt-4">The right side lists the modules of the codebase, the hardest first. Open one to read the reviewer notes: what the module does with cryptography, the risks found in the code with file and line, and the order of work.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="An opened module: risks with file and line, and what to do" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The tab <strong>What was found</strong> is the full inventory. Every entry shows what it is, what it becomes, how often it occurs and where. Search by name, filter by group or module, or come here from one of the three views.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, filtered to one line of the calendar" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 8: Change the code</h2>

<p class="mt-4">Under the verdict is the button <strong>Convert the code</strong>. The conversion first settles what more than one file depends on, for example the new key format and which file defines it. Then one agent per file makes the changes, and a last pass checks that the changed files still fit together.</p>

<p class="mt-4">The tab <strong>Converted code</strong> shows the result. At the top are the decisions made for the whole project. On the left are the files; on the right the original and the changed version side by side.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: decisions for the whole project, the files and the comparison" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Original and converted code side by side" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Above the comparison every change is listed with its reason, and the review notes say what was left for a person and why.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Every change with its reason, and the review notes" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Your workspace has not changed so far. Download either version as a ZIP, or press <strong>Use the converted code</strong> to put the changed files into the workspace. <strong>Put the original back</strong> undoes that.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 9: Take it with you</h2>

<p class="mt-4">The <strong>PDF</strong> button in the header gives the whole assessment as a report. Under the plan, <strong>Take the inventory with you</strong> offers two files: a cryptography bill of materials in the CycloneDX format, with file and line for every entry, and the same inventory as a spreadsheet.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Libraries and tools table, token and runtime rows" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">To check the code against another policy, choose it under <strong>Assess again with other choices</strong> and press <strong>Run again</strong>. Earlier assessments stay in the list at the bottom.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Libraries and tools table, first rows" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">What it covers and what it leaves to you</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>It reads source code and settings in the project. It does not see inside closed third-party products, hardware modules or live network traffic.</li>
<li>Public web certificates stay classical for now: no public certificate authority issues post-quantum certificates for web servers. Certificates of your own authority can move.</li>
<li>SAML, WebAuthn, DNSSEC and Kerberos have no finished post-quantum standard. They are found and listed, not changed.</li>
<li>Where a language or library has no released post-quantum support, the result is a note, not a change.</li>
<li>When the other side of an exchange is not in the project (a partner, another team, a device), the code stays and a note says who has to move first.</li>
<li>Review the changed code as you would review any change before it goes live, starting with the review notes.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">What is checked</h2>

<p class="mt-4">Sixty-four checks in ten groups:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Public-key algorithms in the code:</strong> RSA, Diffie-Hellman, elliptic curves; curve and key size; what each use is for.</li>
<li><strong>Symmetric ciphers, hashes, randomness:</strong> weak ciphers and hashes, modes, the random source for keys.</li>
<li><strong>Post-quantum code already there:</strong> pre-standard Kyber and Dilithium, parameter sets, how hybrids are built.</li>
<li><strong>Protocols and tokens:</strong> TLS versions and groups, SSH, VPN, JWT, SAML, e-mail and file encryption.</li>
<li><strong>Settings, infrastructure, dependencies:</strong> web servers, databases, mail servers, cloud keys, containers, library versions.</li>
<li><strong>Keys and certificates in the repository:</strong> key files, key commands, keys written into code, key wrapping.</li>
<li><strong>Exposure and priority:</strong> recorded-now-decrypted-later, forged-later, dates of the chosen policy.</li>
<li><strong>What the change will break:</strong> field and buffer sizes, tokens in cookies, stored data, other parties, hardware.</li>
<li><strong>Ability to change again:</strong> algorithm names in one place, an algorithm marker stored with the data.</li>
<li><strong>Old weaknesses met on the way:</strong> short keys, old TLS, SHA-1, tokens without a signature.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Ready to check your code?</strong> Start free at <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, switch on <strong>Post-Quantum Security Migration</strong>, and run your first assessment.</p>
</section>
