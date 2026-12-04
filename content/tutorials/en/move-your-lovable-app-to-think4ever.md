---
title: 'How to: Move Your Lovable App to Think4Ever and generate a Production Hardening report'
seoTitle: 'How to Move Your Lovable App to Think4Ever and generate a Production Hardening report'
date: '2026-12-04'
description: 'Bring your Lovable app to Think4Ever. Publish it with HTTPS, with or without a database, server functions and AI, then keep changing it here.'
author: 'Sunil'
category: 'Migration'
readTime: '10 min read'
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
