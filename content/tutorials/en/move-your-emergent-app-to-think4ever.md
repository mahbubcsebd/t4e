---
unlisted: true
title: 'How to: Move Your Emergent App to Think4Ever and generate a Production Hardening report'
seoTitle: 'How to Move Your Emergent App to Think4Ever and generate a Production Hardening report'
date: '2026-12-09'
description: 'Bring an app built with Emergent to Think4Ever. Connect your own MongoDB database, publish with HTTPS, then keep changing and testing it here. Run a Production Hardening review before real users arrive.'
author: 'Sunil'
category: 'Migration'
readTime: '11 min read'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overview</h2>

<p class="mt-4">You can now bring an app you built with Emergent to Think4Ever. It is a web app with a server of its own and a MongoDB database. <strong>You bring the code, give the address of a database of your own and press Publish.</strong> About a minute later the app is online at its own address, its pages and its server together, and from then on you change it here.</p>

<p class="mt-4">This guide follows one example, a task board for a team.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>What you need:</strong> the code of your app in a GitHub repository (Emergent saves it there), and a MongoDB database of your own. A free one at MongoDB Atlas is enough.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">What Think4Ever does by itself</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Recognises that the app was made with Emergent, with its web part and its server part.</li>
<li>Finds which packages the server part really uses, and installs those.</li>
<li>Runs the server part at the same address as the pages, the way it ran in Emergent.</li>
<li>Chooses the name of the database, and makes the secret the app signs its sign-in with.</li>
<li>Checks the address of your database before anything is built.</li>
<li>Builds the app, gives it an address with HTTPS and puts it online.</li>
<li>Asks the published app whether its server part started and whether the database answers, and tells you.</li>
</ul>

<p class="mt-4">Sign up for Think4Ever at <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> before you start.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">What moves, and what stays</h2>

<p class="mt-4">Some parts of your app move with the code. Others stay in Emergent, and you replace them with something of your own.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Part of your app</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>After the move</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">The code of the app, web part and server part</td>
<td class="py-3 px-4 text-gray-800">In your Think4Ever project. You change it here from now on.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">The database</td>
<td class="py-3 px-4 text-gray-800">A MongoDB database of your own. The app sets up what it needs there by itself.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Records and uploaded files that are in Emergent</td>
<td class="py-3 px-4 text-gray-800">They stay there: Emergent does not let its database be reached from outside. The new database starts empty.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent's AI key</td>
<td class="py-3 px-4 text-gray-800">It works only inside Emergent. You enter a key of your own from the AI service your app uses; the window says which one.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Sign-in through Emergent's own page</td>
<td class="py-3 px-4 text-gray-800">That page belongs to Emergent and is not moved. Ask the agent here to add sign-in of your own.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 1: Take the code out of Emergent</h2>

<p class="mt-4">Emergent hands over the whole project through GitHub. You do this once.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>In Emergent open your project. Press the <strong>+</strong> button at the bottom left of the message box and choose <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="The + menu in Emergent with Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Allow Emergent to use your GitHub account, choose or create a repository, and press <strong>Save</strong>.</li>
</ol>

<p class="mt-4">The repository is now in your GitHub account. You need its address in step 3. If you prefer a file, open the repository on GitHub and choose <strong>Code</strong>, then <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> is part of Emergent's paid plans. On the free plan Emergent shows the files but does not hand them over.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 2: Get a database</h2>

<p class="mt-4">Inside Emergent the database of your app is kept by Emergent. Here the app uses a MongoDB database that is yours. If you already have one, take its connection string and go on to step 3. If not, a free one takes a few minutes:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>At <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> create an account and a cluster, and choose <strong>Free</strong>. MongoDB Atlas creates a database user for you and shows its password once: keep it.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Open <strong>Network Access</strong>, press <strong>Add IP Address</strong>, enter <code>0.0.0.0/0</code> and press <strong>Confirm</strong>. Your app runs at a host that has no fixed addresses, so the database has to accept connections from anywhere; the user name and the password are what protects it.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry in MongoDB Atlas with 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Open your cluster, press <strong>Connect</strong>, choose <strong>Drivers</strong> and copy the connection string. Put the password of the database user in place of <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Connecting to the cluster with the Drivers connection string" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 3: Bring the code into Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>In Think4Ever press <strong>Create New Project</strong>. On the first screen choose <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Choose Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Choose where the code comes from: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> for a private one, or <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Choose where the code comes from" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Paste the address of the repository, or choose the ZIP, and press <strong>Import</strong>. The import takes a few seconds.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Upload your project as a ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 4: Publish</h2>

<p class="mt-4">When the code is in, the <strong>Publish App</strong> window opens by itself. The first line says what it found: a React app with a Python server, made with Emergent, with MongoDB. Under it the window says what does not come along. It asks for one thing.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="The Publish App window before the connection string is entered" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Choose the address. A name is filled in already; change it if you like. The line under the field says at once whether the address is free.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Paste the connection string of step 2 into <strong>MongoDB connection string</strong>. It goes straight to the place where your app runs; Think4Ever does not keep it.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Press <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="The Publish App window with the connection string entered" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The connection string is looked at before anything is built. If the password placeholder is still in it, or it is the address Emergent used inside its own machine, the window says so at once and nothing is published.</p>

<p class="mt-4">The window shows each step. It takes about a minute. You can close the window; publishing continues.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Publishing progress: preparing, reading, sending, building, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 5: Your app is online</h2>

<p class="mt-4">The window shows the address. Under it Think4Ever says what it found when it asked the published app: the server part answers, and so does its database.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="The app is online and its server and database answer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">If the database does not answer, the same place says why and what to change, most often the rule of step 2 under <strong>Network Access</strong>, or the password in the connection string.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="The task board at its new address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">The app at its new address.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 6: Change the app</h2>

<p class="mt-4">Press the <strong>Dev Mode</strong> button. The files of your app are on the right, the chat with the developer agent is on the left, and the top of the page shows where the app is online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode with the chat of the developer agent and the files of the app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ask for a change in your own words, as you did in Emergent. Say the change and that you want it online, in one message:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a priority to tasks: Low, Normal or High. Choose it when adding a task (Normal by default), save it with the task and show it next to the owner in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">The agent first shows what it is going to do. <strong>Nothing changes until you press Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="The plan of the agent, with Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Then it changes the code and updates the live app. This change touched both parts of the app: the server part now keeps the priority with each task, and the web part asks for it and shows it. In this example it took about two minutes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="The agent reports the changes to the server part and the web part" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="The task board with the new priority field" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">The app at its address, with the change.</figcaption>
</figure>

<p class="mt-4">If you ask for a change without asking to put it online, the agent changes the code only. Put it online later with <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 7: Test the app</h2>

<p class="mt-4">Ask in the same chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with the title "Call the supplier", owner "Anna", any due date and priority High. Check that it appears in the list with its priority, then mark it done and check that it is counted under Done.</p>
</blockquote>

<p class="mt-4">The tester agent opens your published app in a browser of its own, clicks through it the way a person would and reports what works and what does not. A problem it finds is saved as an issue that you can hand to the developer agent.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="The tester agent clicks through the live app and reports the result" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The tester works on the app that is online, so publish a change before you ask for its test.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 8: Start, stop and update</h2>

<p class="mt-4">Everything is in one window, <strong>Publish App</strong>. In Dev Mode it is in the <strong>Run</strong> menu; in Design Mode it is under <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>You want to</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Do this</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Start the app (put it online)</td>
<td class="py-3 px-4 text-gray-800">Press <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Put a change of the code online</td>
<td class="py-3 px-4 text-gray-800">Press <strong>Update the app</strong>, or ask the agent: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Stop the app</td>
<td class="py-3 px-4 text-gray-800">Press <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Start it again after a stop</td>
<td class="py-3 px-4 text-gray-800">Paste the connection string again and press <strong>Publish</strong>. The address and the name of the database are remembered, so your records are there</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Go back to an earlier state of the files</td>
<td class="py-3 px-4 text-gray-800">Press <strong>Versions</strong> and choose the one you want</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">See why an update did not finish</td>
<td class="py-3 px-4 text-gray-800">The window shows the reason. <strong>Show the build log</strong> opens the whole log</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Use your own domain</td>
<td class="py-3 px-4 text-gray-800">Type it under <strong>Your own domain</strong> and press <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Change the database or a key of another service</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, then <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> asks first. The address stops answering within about half a minute. Your project, your code and the records in your database are not touched.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="The Take the app offline? confirmation" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">To start the app again, paste the connection string and press <strong>Publish</strong>. Think4Ever does not keep the connection string, so it asks for it once more; the address is remembered.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App after the app was taken offline" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 9: What works differently here</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>The server part of your app works while it answers a request. A job it ran on a timer of its own, or a live connection it kept open, does not run here; the window says so before you publish when your app has one.</li>
<li>Files your app saves on the disk of its server are temporary here. Uploads that have to stay need a storage service; the agent can add one.</li>
<li>A key the server part reads when it starts is shown in the window as a field of its own. Enter it before you publish: without it the server part may not start, and the window then names the key.</li>
</ul>

<p class="mt-4">A server part that carries very heavy libraries (machine learning, a browser) can be too large to run here. The window says so, with the size.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 10: Harden your app for production</h2>

<p class="mt-4">Your app is online and you have tested it. Before you give the address to real users, check whether the code is ready for them. Emergent got you a working app quickly; Production Hardening tells you what it would take to run it safely and reliably.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 What Production Hardening does</h3>

<p class="mt-4">It reviews your code against a production-readiness checklist covering nine pillars: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; and Privacy &amp; Compliance. You get three things back:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>a Production Readiness Score and grade,</li>
<li>a verdict for every check, with the evidence it found in your code,</li>
<li>fix requests you can hand to Think4Ever's developer agent or your own coding agent.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="The Production Hardening report: readiness score, detected technology and the first checks of the Security pillar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Read more about the report, its pillars and its checks in the <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening documentation</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Start a review</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>On the Think4Ever onboarding screen, choose <strong>Production Hardening</strong>.</li>
<li>Import the same code you moved in earlier: paste the public GitHub URL (you can pick a branch) or upload a ZIP. If the repository Emergent created for you is private, download it as a ZIP from GitHub (<strong>Code → Download ZIP</strong>) and upload that. Private repositories must be imported as a ZIP.</li>
<li>Think4Ever detects the tech stack (for this app, a React web part with a Python server and MongoDB) and analyzes the code to map its business flows, roles and permissions, and data objects. The review starts once this map is ready.</li>
<li>One reviewer agent per pillar works through its checks, and you can watch progress pillar by pillar. You can close the window; the review keeps running.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">What the reviewers look at</h3>

<p class="mt-4">Each reviewer receives the concept summary, the technology profile, the workspace file tree, and key files such as dependency manifests, the Dockerfile, CI configuration, the README and entry points. It can ask for more files, up to three rounds of eight. Values in <code>.env</code> files are replaced with the variable names only, files over 400 KB are never read, and the whole repository is never sent to the model.</p>

<p class="mt-4">The review works only on the copy of the code in your Think4Ever workspace. It never connects to your computer or to the original repository. The run summary and every verdict, with its evidence and recommendation, are stored with your project.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Your secrets stay out of the review.</strong> Your MongoDB connection string is never stored by Think4Ever, and any keys in <code>.env</code> files are reduced to their names before anything is sent to the model.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Read the report</h3>

<p class="mt-4">Every check ends in one of four statuses:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>What it means</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">The reviewer found evidence the check is met.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Partly met. Carries a severity that tells you how soon to deal with it.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Not met. Carries a severity (a default for the check, which the reviewer can adjust for the specific finding).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">The check cannot apply to the detected stack, so it is skipped before any reviewer runs. A check that ends without a verdict is recorded as an error and also listed here.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Each result explains the reasoning and cites the exact files and line ranges it is based on, so you can open the code and see the problem for yourself. Use the filters above the checklist to show only failed, warning, passed or not-applicable checks. Start with <strong>Failed</strong>.</p>

<p class="mt-4">The report header summarizes the run: score and grade, counts per status, a plain-language summary of the most urgent issues, when the run started and how long it took, the detected stack, the number of files scanned, and the model and number of model calls used.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">How the score is calculated</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">The result is rounded to a whole number. Not-applicable checks and checks without a verdict are left out, so a small app is not penalized for features it does not have. Severity does not change the score; it only decides the order in which you fix things. For example, 25 passed, 6 warnings and 4 failed gives 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Fix the findings</h3>

<p class="mt-4">You can fix everything at once or one finding at a time:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> hands off all failed checks plus warnings of critical and high severity, up to 12 at a time.</li>
<li><strong>Fix this check</strong>, next to any result, hands off just that one finding.</li>
</ul>

<p class="mt-4">Either way, you then choose who makes the fix.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Option 1: Think4Ever's developer agent</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>The agent reads the files cited as evidence.</li>
<li>Before changing anything, it shows a plan: every file it will create, update or delete, what each change does, and which checks the change addresses.</li>
<li>Press <strong>Confirm &amp; Apply</strong> to go ahead, or <strong>Reject</strong> to discard the plan. Nothing changes until you confirm.</li>
</ol>

<p class="mt-4">This option uses platform credits. The agent writes directly to the files in your Think4Ever workspace and runs the project's existing tests or lint afterwards, if there are any. It does not open a pull request or commit for you; commit and push from the Version Control window (GitHub, GitLab or Bitbucket). Then press <strong>Update the app</strong> in the <strong>Publish App</strong> window (or ask the agent to put the change online) so the fixes reach your live address.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Option 2: Your own coding agent (MCP)</h3>

<p class="mt-4">Copy the fix request into Claude Code, Cursor or Codex. It contains the findings, the evidence, the recommended fixes, and the thinkMCP calls your tool can use to fetch the full results and grading rules. Your tool edits your local copy of the code under its own subscription, so no Think4Ever credits are used.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Important:</strong> the review always audits the copy of the code in your Think4Ever workspace. If you fix things locally, re-import the code or write it back through the files API before you run the review again. Otherwise the next run will grade the old code.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Verify and keep it hardened</h3>

<p class="mt-4">There is no separate verification step: the next review is the verification. Press <strong>Run again</strong> after each round of fixes and before every release. This catches regressions such as a secret that crept back into the code or an authorization check that was removed. Earlier runs stay in the review history so you can compare scores over time, and <strong>PDF</strong> exports any report to share with your team or a customer.</p>

<p class="mt-4">Production Hardening reads the code but does not build, run or test the app. Two things complement it:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>The tester agent (see Test the app) exercises the live app after the fixes are published.</li>
<li>A penetration test before a major release, because a pen test attacks the running application, which a static review cannot do.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">What to look at closely in an Emergent app</h3>

<p class="mt-4">Some parts of this move deserve extra attention when you read the report:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>The database.</strong> Your MongoDB network rule is open to <code>0.0.0.0/0</code>, so the database username and password are what protect it. Treat any finding about how the connection string or credentials are handled as urgent.</li>
<li><strong>Sign-in.</strong> Emergent's sign-in page did not move with your app. If you asked the developer agent to add your own, the Security findings will show whether routes and data are actually protected by it.</li>
<li><strong>Uploads and background work.</strong> Files saved to the server's disk are temporary, and timer-based jobs do not run (Step 9). Reliability and Data findings in these areas usually mean adding a storage service or moving the work.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Good to know</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>It doesn't replace your platform's own security scan. Keep using it; Production Hardening adds the other eight pillars and works on code from any source.</li>
<li>The report is not a SOC 2 certification. It is evidence of what was checked and what was found. SOC 2 is an attestation from an independent auditor. Checks SEC-03, SEC-09, PRIV-01 and PRIV-02 cover controls that SOC 2 and GDPR reviews examine.</li>
<li>Automate it. Start a run with <code>POST /v1/projects/{id}/hardening/run</code> using an access token with the <code>agents:submit</code> scope (reading a review needs <code>projects:read</code>). Tokens can be limited to specific projects. <code>get_hardening_checklist</code> with <code>include_instructions</code> returns the checklist and grading rules through the API or MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips and FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Can I move my Emergent app on the free plan?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent's <strong>Save to GitHub</strong> is part of its paid plans. On the free plan Emergent shows the files but does not hand them over, so you cannot take the code out through GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Will my records and uploaded files come along?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Emergent does not let its database be reached from outside, so the records and uploaded files stay there. The new MongoDB database starts empty, and the app sets up what it needs in it by itself.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Why does the database accept connections from 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Your app runs at a host that has no fixed addresses, so the database has to accept connections from anywhere. The database user name and password are what protects it.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Does Think4Ever keep my connection string?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. It goes straight to the place where your app runs. That is why Think4Ever asks for it again when you start the app after a stop.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>My sign-in came from Emergent. What now?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>The sign-in page of Emergent belongs to Emergent and is not moved. Ask the developer agent in Think4Ever to add sign-in of your own.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Ready to bring your app?</strong> Start free at <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, choose <strong>Analyze existing code</strong>, and bring your Emergent project over.</p>
</section>
