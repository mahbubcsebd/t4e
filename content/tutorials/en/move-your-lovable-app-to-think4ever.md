---
unlisted: true
title: 'How to: Move Your Lovable App to Think4Ever and generate a Production Hardening report'
seoTitle: 'How to Move Your Lovable App to Think4Ever and generate a Production Hardening report'
date: '2026-12-04'
description: 'Bring your Lovable app to Think4Ever. Publish it with HTTPS, with or without a database, server functions and AI, then keep changing it here.'
author: 'Sunil'
category: 'Migration'
readTime: '13 min read'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overview</h2>

<p class="mt-4">You can now bring a project you built with Lovable to Think4Ever, and Think4Ever hosts it. <strong>You bring the code and press Publish. Think4Ever sets everything up and runs your app on our side</strong>, at its own address with HTTPS. From then on you keep working on it inside Think4Ever: ask for changes in your own words, as you did in Lovable, and the agents change the code and update the live app.</p>

<p class="mt-4">There are two ways to move a Lovable app. Which one is yours depends on what the app does:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Path A</span>
<p class="mt-3 text-lg font-bold text-gray-900">An app without a database</p>
<p class="mt-2 text-sm text-gray-600">It keeps no data on a server: a calculator, a tool, a site, a landing page.</p>
<p class="mt-3 text-sm text-gray-800"><strong>You need:</strong> only the code. There is no account to connect and nothing to enter.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online in:</strong> about a minute.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Path B</span>
<p class="mt-3 text-lg font-bold text-gray-900">An app with a database, server functions or AI</p>
<p class="mt-2 text-sm text-gray-600">It keeps data, signs people in, runs server functions or uses Lovable's AI.</p>
<p class="mt-3 text-sm text-gray-800"><strong>You need:</strong> the code and a Supabase project of your own, connected with one click.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online in:</strong> about a minute. Tables and functions are set up for you.</p>
</div>
</div>

<p class="mt-6">Both paths start the same way: you take the code out of Lovable and bring it into Think4Ever. That part is described once. Then follow the path that fits your app. Both end in the same place, an app that is online and that you can change, test, stop and start from one window.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">What Think4Ever does by itself</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Recognises that the app was made with Lovable, which kind of Lovable project it is, and what it needs.</li>
<li>Installs and builds it the way Lovable did.</li>
<li>Suggests an address and checks that it is free.</li>
<li><strong>Path B only:</strong> fills in the address and the key of your Supabase project, creates the tables of the app there and puts its server functions in place. It finds which keys the functions read and asks you only for those.</li>
<li><strong>Path B only:</strong> makes the requests your functions send to Lovable's AI be answered by Claude.</li>
<li>Builds the app, gives it an address with HTTPS and puts it online.</li>
</ul>

<p class="mt-4">Sign up for Think4Ever at <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> before you start. The free plan, Think Free, has no platform fee and includes 500 credits.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 1: Take the code out of Lovable</h2>

<p class="mt-4">Lovable hands over the whole project through Git. You do this once, for both paths.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>In Lovable open your project. Open the menu with the name of the project and choose <strong>Settings</strong>.</li>
<li>Open <strong>Developer</strong>, then <strong>Git</strong>, and choose <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovable settings: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Press <strong>Add connection</strong> and allow Lovable to use your GitHub account. Lovable creates a repository with the code of your project.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection to GitHub in Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The repository is now in your GitHub account. You need its address in the next step. If you prefer a file, open the repository on GitHub and choose <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 2: Bring the code into Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>In Think4Ever press <strong>Create New Project</strong>. On the first screen choose <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Choose Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Choose where the code comes from: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> for a private one, or <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Choose where the code comes from" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Paste the address of the repository, or choose the ZIP, and press <strong>Import</strong>. The import takes a few seconds.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Upload the project as a ZIP and import it" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">When the code is in, the <strong>Publish App</strong> window opens by itself. What it asks for next depends on your app: continue with <strong>Path A</strong> if your app keeps no data, or with <strong>Path B</strong> if it has a database, server functions or AI.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Path A: A Lovable app without a database</h2>

<p class="mt-4">This example moves a nutrition calculator.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publish</h3>

<p class="mt-4">The first line of the <strong>Publish App</strong> window says what it found: a React app, made with Lovable. A name for the address is filled in already; change it if you like. The line under the field says at once whether the address is free. Press <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Publish App window with a name for the address" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The window shows each step. It takes about a minute. You can close the window; publishing continues.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Publishing progress, step by step" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Your app is online</h3>

<p class="mt-4">The window shows the address. <strong>Open</strong> opens the app, <strong>Copy</strong> copies the address.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="The app is online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="The nutrition calculator at its new address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">The nutrition calculator, moved from Lovable, at its new address.</figcaption>
</figure>

<p class="mt-4">Your app is moved. To change it, test it, or stop and start it, go to <strong>After the move</strong> below.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Path B: A Lovable app with a database, server functions and AI</h2>

<p class="mt-4">This example moves a site that lists events for developers. It has four tables, four server functions, sign-in, and three of its functions use Lovable's AI.</p>

<p class="mt-4"><strong>What you need:</strong> a Supabase account with a new, empty project in it. A free one is enough. You sign in to it once. There is nothing to copy from it and no SQL to run.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">What moves, and what stays</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">The code of the app</td>
<td class="py-3 px-4 text-gray-800">In your Think4Ever project. You change it here from now on.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tables, rules and sign-in</td>
<td class="py-3 px-4 text-gray-800">Created in your own Supabase project, the same as they were.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Server functions</td>
<td class="py-3 px-4 text-gray-800">Run in your own Supabase project.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable's AI</td>
<td class="py-3 px-4 text-gray-800">It answers only inside Lovable. The same requests are answered by Claude, with your own Anthropic key.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Rows and user accounts in Lovable's database</td>
<td class="py-3 px-4 text-gray-800">They stay there; the new database starts empty. People sign up again in the moved app.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Connect your Supabase project</h3>

<p class="mt-4">The first line of the <strong>Publish App</strong> window says what it found: a React app, made with Lovable, with Supabase. The window also lists the server functions of the app and the keys they read.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Choose the address.</strong> A name is filled in already; change it if you like. The line under the field says at once whether the address is free.</li>
<li><strong>Press Connect Supabase.</strong> A Supabase window opens. Sign in if it asks, choose your organization and press <strong>Authorize</strong>. The window closes by itself.</li>
<li><strong>Choose the Supabase project for this app:</strong> the new, empty one. The window lists the projects of that organization.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Choose the Supabase project of the app" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Choose the organization that has your project. Supabase gives access for one organization at a time. If you chose another one, press <strong>Connect again</strong> and choose that organization there. You connect Supabase once: your next app only asks which Supabase project it uses.</p>

<p class="mt-4">The window now shows your Supabase project. Its address and its key are filled in for you. The tables and the server functions are set up when you publish.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase project connected, server functions listed" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Enter the keys of your functions</h3>

<p class="mt-4">Server functions often read keys of other services. Think4Ever finds the names of the keys your functions read, so you are asked only for those. Press <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Keys of your functions" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>A key you enter goes straight to your Supabase project.</strong> Think4Ever does not keep it.</li>
<li><strong>Your Anthropic key</strong> is asked for when a function uses Lovable's AI. Lovable's AI answers only inside Lovable; with your key, the same requests are answered by Claude. Your functions are not rewritten.</li>
<li><strong>The other keys</strong> are the ones your app already had in Lovable. In this example it is the key of a service that reads web pages. Enter the ones your app uses; a function whose key is missing does not work until you enter it.</li>
</ul>

<p class="mt-4">You can publish first and enter the keys later: the window keeps the list and says which keys are not entered yet.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publish</h3>

<p class="mt-4">Press <strong>Publish</strong>. Think4Ever creates the tables in your Supabase project, puts the functions in place, builds the app and puts it online. In this example it took under a minute. You can close the window; publishing continues.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Publishing: tables and functions in your Supabase project" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Your app is online</h3>

<p class="mt-4">The window shows the address, the Supabase project, and that all the functions are in place.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="The app is online with its Supabase project and functions" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>People sign in to your app? Tell Supabase the new address.</strong> The window shows what to enter under <strong>Left for you to do</strong>: in Supabase open <strong>Authentication → URL Configuration</strong> and set the two addresses there. Without this, sign-in sends people to the old address.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="The events site at its new address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">The events site, moved from Lovable, at its new address.</figcaption>
</figure>

<p class="mt-4">In your Supabase project you can see what was set up. The tables of the app:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="The tables of the app in Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">And its server functions:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="The server functions of the app in Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">After the move: change, test and run your app</h2>

<p class="mt-4">From here on, every app works the same way, whichever path brought it in.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Change the app</h3>

<p class="mt-4">Press the <strong>Dev Mode</strong> button. The files of your app are on the right, the chat with the developer agent is on the left, and the top of the page shows where the app is online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode with the developer agent chat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ask for a change in your own words, as you did in Lovable. Say the change and that you want it online, in one message. For the nutrition calculator from Path A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a short line under the title in the header: "Free for everyone. No sign-up needed." Then update the live app.</p>
</blockquote>

<p class="mt-4">The agent first shows what it is going to do. <strong>Nothing changes until you press Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="The developer agent shows the change before applying it" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Then it changes the code and updates the live app. In this example it took about two minutes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="The agent reports the change is online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="The calculator with the new line under the title" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">The app at its address, with the change.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">When a change needs the database</h3>

<p class="mt-4">For an app from Path B it works the same way. For the events site:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional "Organizer" text to events: save it with the event and show it on the event card when it is set. Then update the live app.</p>
</blockquote>

<p class="mt-4">This change needs a new column in the database, so the plan has a file for it. Nothing changes until you press <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="The plan includes a database change" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Then it changes the code and updates the live app. In this example it took a little over a minute.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="The change is complete and published" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever added the column in your Supabase project during the update: the table of events has one column more. <strong>You run nothing by hand.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="The events table has one column more" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">When a change touches a server function, that function is put in place again during the update. The others are left as they are. A change that would remove data is shown to you first and runs only after you say yes.</p>

<p class="mt-4">If you ask for a change without asking to put it online, the agent changes the code only. Put it online later with <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Test the app</h3>

<p class="mt-4">Ask in the same chat, and say what to check:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: check that the line "Free for everyone. No sign-up needed." is shown under the title, then enter age 35, height 70 and weight 180 and check that the results are calculated.</p>
</blockquote>

<p class="mt-4">The tester agent opens your published app in a browser of its own, clicks through it the way a person would and reports what works and what does not. A problem it finds is saved as an issue that you can hand to the developer agent.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Report from the tester agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The tester works on the app that is online, so publish a change before you ask for its test. For an app with a database, it can read your database but not change it.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Start, stop and update</h3>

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
<td class="py-3 px-4 text-gray-800">Press <strong>Publish</strong>. The address is the same, and for Path B Supabase is still connected; there is nothing to enter again</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Change a key of another service</td>
<td class="py-3 px-4 text-gray-800">Keys of your server functions: <strong>Enter the keys</strong>. Other keys: <strong>Settings</strong>, then <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> asks first. The address stops answering within about half a minute. Your project and your code are not touched, and for Path B neither are the tables, the functions and the data in Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Take offline confirmation" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">To start the app again press <strong>Publish</strong>. The address is remembered, and so is the Supabase project.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Publish again at the same address" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Understand your app</h3>

<p class="mt-4">Think4Ever can read the code you brought and build the <strong>Living Blueprint</strong> of the app from it: its screens, business flows, data, roles and rules. Open the project and press <strong>Analyze my codebase</strong>. See <a href="/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How to: Turn Existing Code into a Living Blueprint</a> for a full walkthrough.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Generate a Production Hardening report</h2>

<p class="mt-4">Your Lovable app is now live on Think4Ever, and you can change and test it from one window. The last step before inviting real users is to find out whether the code is production-ready. That is what the Production Hardening report is for.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">What Production Hardening does</h3>

<p class="mt-4">It reviews your code against a production-readiness checklist covering nine pillars: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; and Privacy &amp; Compliance. It works on code from any source: vibe-coding platforms like Lovable, coding agents, or conventional teams. You get three things back:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Start a review</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>On the Think4Ever onboarding screen, choose <strong>Production Hardening</strong>.</li>
<li>Import the same code you moved in earlier: paste the public GitHub URL (you can pick a branch) or upload a ZIP. Use the repository Lovable created in Step 1. If it is private, download it from GitHub as a ZIP (<strong>Code → Download ZIP</strong>) and upload that. Private repositories must be imported as a ZIP.</li>
<li>Think4Ever detects the tech stack (for example a React app, plus Supabase for a Path B app) and analyzes the code to map its business flows, roles and permissions, and data objects. The review starts once this map is ready.</li>
<li>One reviewer agent per pillar works through its checks, and you can watch progress pillar by pillar. You can close the window; the review keeps running.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">What the reviewers look at</h3>

<p class="mt-4">Each reviewer receives the concept summary, the technology profile, the workspace file tree, and key files such as dependency manifests, the Dockerfile, CI configuration, the README and entry points. It can ask for more files, up to three rounds of eight. Values in <code>.env</code> files are replaced with the variable names only, files over 400 KB are never read, and the whole repository is never sent to the model.</p>

<p class="mt-4">The review works only on the copy of the code in your Think4Ever workspace. It never connects to your computer or to the original repository. The run summary and every verdict, with its evidence and recommendation, are stored with your project.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Your keys stay out of the review.</strong> Keys you entered for your server functions went straight to your Supabase project and are not stored by Think4Ever, and any values in <code>.env</code> files are reduced to their names before anything is sent to the model.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Read the report</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Fix the findings</h3>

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

<p class="mt-4">This option uses platform credits. The agent writes directly to the files in your Think4Ever workspace and runs the project's existing tests or lint afterwards, if there are any. It does not open a pull request or commit for you; commit and push from the Version Control window (GitHub, GitLab or Bitbucket). Then press <strong>Update the app</strong> (or ask the agent to put the change online) so the fixes reach your live address. For a Path B app, any database change in the plan is applied during the update, and anything that would delete data is shown to you first.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Option 2: Your own coding agent (MCP)</h3>

<p class="mt-4">Copy the fix request into Claude Code, Cursor or Codex. It contains the findings, the evidence, the recommended fixes, and the thinkMCP calls your tool can use to fetch the full results and grading rules. Your tool edits your local copy of the code under its own subscription, so no Think4Ever credits are used.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Important:</strong> the review always audits the copy of the code in your Think4Ever workspace. If you fix things locally, re-import the code or write it back through the files API before you run the review again. Otherwise the next run will grade the old code.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Verify and keep it hardened</h3>

<p class="mt-4">There is no separate verification step: the next review is the verification. Press <strong>Run again</strong> after each round of fixes and before every release. This catches regressions such as a secret that crept back into the code or an authorization check that was removed. Earlier runs stay in the review history so you can compare scores over time, and <strong>PDF</strong> exports any report to share with your team or a customer.</p>

<p class="mt-4">Production Hardening reads the code but does not build, run or test the app. Two things complement it:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>The tester agent (see Test the app) exercises the live app after the fixes are published.</li>
<li>A penetration test before a major release, because a pen test attacks the running application, which a static review cannot do.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">What to expect for each path</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Path</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>What the report usually focuses on</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Path A</strong>: no database</td>
<td class="py-3 px-4 text-gray-800">Checks that need a database or server, such as Row Level Security, are marked Not applicable and left out of the score. Expect the focus to be on configuration, build and deploy, performance and front-end security.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Path B</strong>: Supabase, functions, AI</td>
<td class="py-3 px-4 text-gray-800">The full checklist is in play. Your app talks to Supabase from the browser, so checks about the client-exposed database, such as Row Level Security, apply. Read Security and Data &amp; Database findings first, and look closely at how sign-in protects each table and server function.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Tip:</strong> after fixing sign-in related findings, confirm you have also done the manual step under <strong>Left for you to do</strong>: setting the two addresses in Supabase <strong>Authentication → URL Configuration</strong>. The review reads your code, not your Supabase settings.</p>
</blockquote>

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
<span>Which path is mine?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>You don't have to decide up front. After the import, the Publish App window says what it found. If it mentions Supabase or lists server functions, follow Path B; otherwise Path A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Does the data in my Lovable app move too?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. The tables, rules and sign-in are created again in your own Supabase project, but the rows and user accounts in Lovable's database stay there. The new database starts empty, and people sign up again in the moved app.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Why do I need an Anthropic key?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Only if your app's functions use Lovable's AI. That AI answers only inside Lovable. With your own Anthropic key the same requests are answered by Claude, and your functions are not rewritten.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Does Think4Ever keep my keys?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. A key you enter for your functions goes straight to your Supabase project. Think4Ever does not keep it.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Say "update the live app".</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Put the change and the request to publish it in one message, and the agent does both. Publish before you ask for a test: the tester agent always works on the app that is online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Can I import a private repository?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Yes. Choose <strong>Connect a repository</strong>, or download the repository as a ZIP and choose <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>What address does my app get?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>A name of your choice at thinkapp.ai with HTTPS, for example <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. You can also connect your own domain under <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Is Think4Ever affiliated with Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. We wrote this guide to help Lovable builders bring their apps to Think4Ever and keep working on them here.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>What does it cost?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>There is no platform fee. Think Free is $0 and includes 500 credits, one project, and you bring your own AI key. If you move more than one app, Think New credit packs start at $25 for 500 credits, with unlimited projects, and you pay only for what you use.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Can I keep building with Claude Code or Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Yes. Connect them to your project through the Think MCP Server. External tools run on your own subscription and don't use Think4Ever credits.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Ready to move your app?</strong> Start free at <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, choose <strong>Analyze existing code</strong>, and bring your Lovable project over.</p>
</section>
