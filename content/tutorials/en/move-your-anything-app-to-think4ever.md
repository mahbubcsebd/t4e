---
title: 'How to: Move Your Anything App to Think4Ever'
seoTitle: "Anything Is Shutting Down: Move Your App to Think4Ever"
date: '2026-12-10'
description: 'Anything (formerly Create) is shutting down. Bring your Anything app to Think4Ever: export it, connect your own Neon Postgres database, publish with HTTPS, then keep changing and testing it here.'
seoDescription: "Anything (formerly Create) is shutting down. Export your app, connect your own Neon Postgres database, publish with HTTPS and keep building in Think4Ever."
author: 'Sunil'
category: 'Migration'
readTime: '10 min read'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overview</h2>

<p class="mt-4">You can now bring an app you built with Anything (anything.com) to Think4Ever. It is a web app with pages, functions of its own and a Postgres database. <strong>You bring the export of your app, give the address of a database of your own and press Publish.</strong> About a minute later the app is online at its own address, with its pages, its functions and its records, and from then on you change it here.</p>
<p class="mt-4">This guide follows one example, the site of a community fund with projects, donations and volunteers.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>What you need:</strong> the export of your app from Anything (one ZIP file), and a Postgres database of your own at Neon. A free one is enough. Anything turns its hosting off on January 4, 2027 and removes what was not exported on March 4, 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">What Think4Ever does by itself</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Recognises that the app was made with Anything, wherever the export put its files.</li>
<li>Builds the pages and the functions of the app and runs them together at one address, the way they ran in Anything.</li>
<li>Checks the address of your database before anything is built.</li>
<li>Puts the records of your app into your database, from the database export of Anything.</li>
<li>Makes the tables of the sign-in when the app has accounts, and the secret the sign-in is signed with.</li>
<li>Gives the app an address with HTTPS and puts it online.</li>
<li>Asks the published app whether it started and whether its database answers, and tells you.</li>
<li>Runs the database changes the agent writes later, each time you update the app.</li>
</ul>
<p class="mt-4">Sign up for Think4Ever at <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> before you start.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">What moves, and what stays</h2>

<p class="mt-4">Some parts of your app move with the code. Others stay in Anything, and you replace them with something of your own.</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">The code of the app, pages and functions</td>
<td class="py-3 px-4 text-gray-800">In your Think4Ever project. You change it here from now on.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">The database</td>
<td class="py-3 px-4 text-gray-800">A Postgres database of your own at Neon. Anything used the same kind, so the app works with it as it is.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">The records</td>
<td class="py-3 px-4 text-gray-800">They come along: the file <code>production.sql</code> of the export is put into your database at the first publish.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Accounts of your users</td>
<td class="py-3 px-4 text-gray-800">They are records too and come along. People sign in with the email and the password they had.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Built-in services of Anything (its AI and other integrations)</td>
<td class="py-3 px-4 text-gray-800">They are answered by Anything's own servers and stop when Anything turns them off. The window names the ones your app uses; the agent here can replace them with a service of your own.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Files uploaded by your users</td>
<td class="py-3 px-4 text-gray-800">Files uploaded before stay where their links point. New uploads need a storage of your own; the agent can add one.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Payments</td>
<td class="py-3 px-4 text-gray-800">Enter the secret key of your own Stripe account in the settings. Release the Stripe account at Anything only after the app is live here.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">The mobile app</td>
<td class="py-3 px-4 text-gray-800">Publish App puts the web app online. The mobile app is not built by it.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 1: Take your app out of Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Sign in at <strong>anything.com/migrate</strong>, choose <strong>Export</strong> and press <strong>Continue to export</strong>.</li>
<li>Select your project and press <strong>Export selected</strong>. Anything emails you a link to one ZIP file with the code, the database, the assets and the secrets of the app.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>If you only have the code of the app</strong> (<strong>Code → Download Project</strong>), take the records separately: open the database viewer in Anything and press <strong>Export database</strong>. The ZIP you get holds two files; <code>production.sql</code> is the one with the records of your live app. Step 4 shows where to add it.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 2: Get a database</h2>

<p class="mt-4">Inside Anything the database of your app is kept by Anything. Here the app uses a Postgres database that is yours. If you already have one at Neon, take its connection string and go on to step 3. If not, a free one takes two minutes:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>At <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> create an account and a project. Any region will do; the one nearest to your users is best.</li>
<li>On the page of the project press <strong>Connect</strong>, press <strong>Show password</strong>, and copy the connection string. It looks like <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Use a new, empty database.</strong> The records of the export are put into a database that has no tables of the app yet.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 3: Bring in the export</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>In Think4Ever press <strong>Create New Project</strong>. On the first screen choose <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="The Think4Ever start screen with Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Choose <strong>Upload a ZIP</strong>. If you keep the code in a GitHub repository, choose <strong>Public GitHub URL</strong> or <strong>Connect a repository</strong> instead.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Choose Upload a ZIP, Public GitHub URL or Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Choose the ZIP of the export and press <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Upload your project as a ZIP with the export file chosen" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 4: Publish</h2>

<p class="mt-4">When the export is in, the <strong>Publish App</strong> window opens by itself. The first line says what it found: a React app with functions of its own, made with Anything, with a PostgreSQL database. Under it the window says what comes along and what does not. It asks for one thing.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="The Publish App window before the connection string is entered" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Choose the address. A name is filled in already; change it if you like. The line under the field says at once whether the address is free.</li>
<li>Paste the connection string of step 2 into <strong>Database connection string</strong>. It goes straight to the place where your app runs; Think4Ever does not keep it.</li>
<li>Press <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="The Publish App window with the address and the connection string filled in" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The connection string is tried before anything is built. If the password is wrong, a placeholder is still in it, or the database is not at Neon, the window says so at once and nothing is published.</p>
<p class="mt-4">The window shows each step. It takes about a minute. You can close the window; publishing continues.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="The Publish App window showing each step of the publish" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">If your ZIP has only the code</h3>

<p class="mt-4">The window then says that the records did not come with the project. Press <strong>Add the database export (.sql)</strong> and choose the file <code>production.sql</code> of step 1. It is put into your database when you publish.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="The Publish App window asking for the database export when the ZIP has only the code" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 5: Your app is online</h2>

<p class="mt-4">The window shows the address. Under it Think4Ever says what it found when it asked the published app: the app answers, and so does its database. The next line says how many tables and records were brought in.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="The app is online, and its database answers" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">If the database does not answer, the same place says why and what to change.</p>
<p class="mt-4">The app at its new address, with its records:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="The published community fund site at its new address, with its records" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 6: Change the app</h2>

<p class="mt-4">Press the <strong>Dev Mode</strong> button. The files of your app are on the right, the chat with the developer agent is on the left, and the top of the page shows where the app is online.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode with the chat of the developer agent and the files of the app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ask for a change in your own words, as you did in Anything. Say the change and that you want it online, in one message:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a location to projects: a new text column "location" in the database with the default value "Riverside district". Return it from the functions that read projects, and show it on each project card of the home page, under the title, as "Location: ...". Then update the live app.</p>
</blockquote>

<p class="mt-4">The agent first shows what it is going to do. <strong>Nothing changes until you press Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="The list of planned changes, with Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Then it changes the code and updates the live app. This change needed a new column in the database: the agent wrote it as a small SQL file in the project, and Think4Ever ran that file in your database before the new version went online. Nothing is typed or pasted for it. In this example it took a little over two minutes.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="The developer agent reports that the change is done and live" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The app at its address, with the change:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="The live app showing the location on each project card" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">If you ask for a change without asking to put it online, the agent changes the code only. Put it online later with <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 7: Test the app</h2>

<p class="mt-4">Ask in the same chat:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: open the home page and check that each of the three project cards shows "Location: Riverside district". Then open the page /admin and check that the dashboard shows the total raised and the recent donations.</p>
</blockquote>

<p class="mt-4">The tester agent opens your published app in a browser of its own, clicks through it the way a person would and reports what works and what does not. A problem it finds is saved as an issue that you can hand to the developer agent.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="The tester agent clicks through the live app and reports the result" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Paste the connection string again and press <strong>Publish</strong>. The address is remembered, and your records are in your database</td>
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
<img src="/images/tutorials/anything/anything-15.jpg" alt="The Take the app offline dialog" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">To start the app again, paste the connection string and press <strong>Publish</strong>. Think4Ever does not keep the connection string, so it asks for it once more; the address is remembered.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="The Publish App window with the Versions button, ready to publish again" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Read how it works in the <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening documentation</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Frequently asked questions</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>When does Anything shut down?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (formerly Create) turns its hosting off on January 4, 2027, and removes what was not exported on March 4, 2027. Export your app before then.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>What do I need to move my Anything app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>The export of your app from Anything (one ZIP file), a Postgres database of your own at Neon (a free one is enough), and a Think4Ever account.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Do my records come with the app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Yes. Think4Ever puts the records of your app into your own database from the database export of Anything. When the app has accounts, it also makes the tables of the sign-in.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>How long does it take to publish an Anything app?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>About a minute after you press Publish. Think4Ever checks the address of your database first, builds the pages and functions, gives the app an address with HTTPS and asks the published app whether it started and whether its database answers.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Compare Think4Ever with other AI app builders</a></p>
</section>
