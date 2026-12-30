---
title: 'How to: Move Your Rocket.new App to Think4Ever'
seoTitle: "Rocket.new Is Closing: Move Your App to Think4Ever"
date: '2026-12-03'
description: 'Rocket.new closes on Dec 31, 2026. Export your Rocket.new code, publish it on Think4Ever with HTTPS, keep your Supabase data, then change, test and run your app.'
seoDescription: "Rocket.new closes on Dec 31, 2026. Export your code, publish it on Think4Ever with HTTPS, keep your Supabase data, then change, test and run your app."
author: 'Sunil'
category: 'Migration'
readTime: '10 min read'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Overview</h2>

<p class="mt-4">Rocket.new is closing on Dec 31, 2026. It has told its users to download their code and data before that date and has stopped selling new plans (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Don't count on your app staying online on Rocket after Dec 31. If you built an app on Rocket, it needs a new home before then.</p>

<p class="mt-4">Think4Ever takes the code you already have and puts it back online, usually in one to two minutes. Nothing is regenerated from scratch: <strong>you bring your code, press Publish, and your app runs at its new address with HTTPS</strong>. If your app keeps its data in Supabase, it stays in your own Supabase project and keeps working with the same data.</p>

<p class="mt-4">Once your app is online you keep building it by asking in plain words. The developer agent changes the code and updates the live app, the tester agent checks it the way a visitor would, and Think4Ever can turn your code into a <strong>Living Blueprint</strong>: a map of every screen, business flow, rule and data object in your app.</p>

<p class="mt-4">This guide covers three paths. Pick the one that fits your app:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Path 1: Your Rocket app has no database.</strong> A site, a storefront or a landing page. You bring the code and press Publish. There is no account to connect and nothing to enter.</li>
<li><strong>Path 2: Your Rocket app uses a Supabase database.</strong> You bring the code, connect your Supabase account with one click and press Publish. Your data does not move.</li>
<li><strong>Path 3: You have no code to bring, or you want to start fresh.</strong> Describe the app in your own words. Think4Ever designs it, builds it on Next.js and Supabase, and puts it online.</li>
</ul>

<p class="mt-4">All three paths end in the same place: an app that is online and that you can change, test, stop and start from one window. That part is described once, after the three paths.</p>

<p class="mt-4"><strong>Don't wait for the last week.</strong> Export your code from Rocket now, even if you move it later. Think4Ever is not affiliated with Rocket; we wrote this guide to help Rocket builders keep their apps running.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Before you start: get your code out of Rocket</h2>

<p class="mt-4">Think4Ever imports the code of your app in either of two forms:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>A ZIP</strong> downloaded from your Rocket project.</li>
<li><strong>A GitHub repository</strong>, if you turned on GitHub sync in Rocket. A public or a private repository both work.</li>
</ul>

<p class="mt-4">Use either one before Dec 31. If you can, use GitHub sync: a ZIP from Rocket can miss part of the database setup, and the file you upload must be a .zip. If something is missing, Think4Ever tells you what and, when it can be fixed, suggests how. On Rocket, code download and GitHub sync are paid-plan features. If you were on Rocket's free plan and cannot export, follow <strong>Path 3</strong> and describe your app instead.</p>

<p class="mt-4">If your app uses Supabase, you don't export anything from the database. The database, your users and your files are already in your own Supabase project, and the app connects to it again from Think4Ever.</p>

<p class="mt-4">Then sign up for Think4Ever at <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. The free plan, Think Free, has no platform fee and includes 500 credits. Each project you keep uses 90 credits a month. Think Free includes one project at no charge.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Path 1: A Rocket app without a database</h2>

<p class="mt-4">For an app that keeps no data on a server: a site, a storefront, a landing page. This example moves a cake shop site. From import to online it takes a few minutes, and there is no account to connect.</p>

<p class="mt-4"><strong>What Think4Ever does by itself:</strong> recognises the export from Rocket, suggests an address and checks that it is free, builds the app, gives it an address with HTTPS and puts it online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 1: Bring in the code</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Choose Analyze existing code.</strong> Press <strong>Create New Project</strong>. On the first screen choose <strong>Analyze existing code</strong>.</li>
<li><strong>Choose where the code comes from:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, or <strong>Connect a repository</strong> for a private one.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Choose where the code comes from" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Paste the address of the repository, or choose the ZIP, and press Import.</strong> The import takes a few seconds.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Import the repository or ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 2: Publish</h3>

<p class="mt-4">When the code is in, the <strong>Publish App</strong> window opens by itself. It already knows what it found: a Next.js app, from Rocket. A name for the address is filled in; change it if you like. The line under the field says at once whether the address is free.</p>

<p class="mt-4"><strong>Other settings</strong> are for keys of services your app may use, for example analytics. Leave a field empty if your app does not use it. Press <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Publish App window with a name for the address" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The window shows each step. It takes one to two minutes. You can close the window; publishing continues.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Publishing progress, step by step" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 3: Your app is online</h3>

<p class="mt-4">The window shows the address. <strong>Open</strong> opens the app, <strong>Copy</strong> copies the address.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="The app is online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="The cake shop at its new address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">The cake shop, moved from Rocket, at its new address.</figcaption>
</figure>

<p class="mt-4">Your app is moved. To change it, test it, or stop and start it, go to <strong>After the move</strong> below. If your app needs to save data later, for example a contact form, ask the developer agent for it: it will offer Supabase, and from then on the app works as in Path 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Path 2: A Rocket app with a Supabase database</h2>

<p class="mt-4">For an app built with Rocket that keeps its data in Supabase. It goes on working with the same data from a new address. This example moves a task manager.</p>

<p class="mt-4"><strong>Your data does not move.</strong> Your database, your users and your files stay in your own Supabase project. Nothing in it is changed by the move.</p>

<p class="mt-4"><strong>What Think4Ever does by itself:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Recognises the export from Rocket and what the app needs.</li>
<li>Fills in the address and the key of your Supabase project. There is nothing to copy and no SQL to run.</li>
<li>Leaves the tables and the data that are there as they are.</li>
<li>Builds the app, gives it an address with HTTPS and puts it online.</li>
<li>Later, when a change needs a new table or column, adds it in your Supabase project during the update.</li>
</ul>

<p class="mt-4"><strong>What you need:</strong> the code of your app (the ZIP from Rocket, or its GitHub repository) and the Supabase account your app already uses. You sign in to Supabase once.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 1: Bring in the code</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Press <strong>Create New Project</strong>. On the first screen choose <strong>Analyze existing code</strong>.</li>
<li>Choose where the code comes from: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, or <strong>Connect a repository</strong> for a private one.</li>
<li>Choose the file and press <strong>Import</strong>. The import takes a few seconds.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Import the code of the app" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 2: Connect Supabase and publish</h3>

<p class="mt-4">When the code is in, the <strong>Publish App</strong> window opens by itself. The first line says what it found: a Next.js app, from Rocket, with Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Choose the address.</strong> A name is filled in already; change it if you like. The line under the field says at once whether the address is free.</li>
<li><strong>Press Connect Supabase.</strong> A Supabase window opens. Sign in if it asks, choose your organization and press <strong>Authorize</strong>. The window closes by itself.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Connect Supabase from the Publish App window" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Choose the organization that has the project of your app. Supabase gives access for one organization at a time. If you chose another one, the window says so and offers <strong>Connect again</strong>.</p>

<p class="mt-4">The window now shows your Supabase project. Its address and its key are filled in for you, and the tables of the app are found in place. If the organization has several Supabase projects, choose the one this app uses.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase project connected, tables found" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> are for keys of other services your app may use. Leave a field empty if your app does not use it.</li>
<li><strong>Press Publish.</strong> The window shows each step. It takes one to two minutes. You can close the window; publishing continues.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Publishing the app with Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 3: Your app is online</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="The task manager is online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="The task manager at its new address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">The task manager at its new address, with the data it had before.</figcaption>
</figure>

<p class="mt-4">You connect Supabase once. The next app you bring only asks which Supabase project it uses.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Path 3: Start fresh from a description</h2>

<p class="mt-4">For Rocket builders who have no code to export, or who would rather rebuild their app cleanly. You describe the app; Think4Ever designs it, writes it on Next.js and Supabase, sets up its database and puts it online. This example is a sign-up page for a company workshop day.</p>

<p class="mt-4"><strong>What you need:</strong> a Supabase account with a project in it. A free one is enough. You sign in to it once; there is nothing to copy from it and no SQL to run.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 1: Describe the app</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Press <strong>Create New Project</strong>. On the first screen choose <strong>Design from intent</strong>.</li>
<li>Write what the app should do, in your own words. If you are rebuilding your Rocket app, describe what it does: its pages, what visitors can do, and what it saves.</li>
<li>Under <strong>Where the app will run</strong> choose <strong>Next.js + Supabase</strong>, and press <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Describe the app and choose where it will run" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The description used in this example:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>A sign-up app for a company workshop day. A visitor opens the page, sees the event (its name, date and place) and signs up with a form: name, email, which session they join (morning, afternoon or both) and a short note. Under the form everybody sees the list of sign-ups, newest first. A second page, Summary, shows how many people join each session and the total number of sign-ups. Nobody signs in.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 2: Answer a few questions</h3>

<p class="mt-4">The assistant reads the description and asks about what it leaves open. Choose an answer, add your own, or tick <strong>Let AI decide</strong>. Press <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Questions from the assistant" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Then it shows the requirements it will build from. Untick anything you do not want and press <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 3: The blueprint and the screen designs</h3>

<p class="mt-4">Think4Ever builds the blueprint of the app: its screens, business flows, data, roles and rules. You can watch it being built; in this example it took under three minutes. Every screen is a card with its texts, fields and buttons.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="The blueprint of the app" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Open the <strong>UI Designs</strong> tab and press <strong>Build UI screens</strong>.</li>
<li>Choose a theme and press <strong>Create Design</strong>. The screens appear in the tab as they are finished.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Screen designs in the UI Designs tab" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> opens them as one app that you can click through, on a desktop, a tablet or a phone.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 4: Build the app</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Press the <strong>Dev Mode</strong> button.</li>
<li>In the <strong>What's next?</strong> window press <strong>Develop the app</strong> and choose <strong>Think4Ever Agents</strong>. You can also hand the design to Claude Code, Cursor or Codex through the Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Choose how to build the app" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Press <strong>Draft plan</strong>. Look through the plan and press <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">The agents write the whole app from the blueprint and the designs, step by step. In this example it took eight minutes.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Step 5: Publish</h3>

<p class="mt-4">When the app is built, the <strong>Publish App</strong> window opens by itself. It needs two things from you: the address of your app, and your Supabase project. Press <strong>Connect Supabase</strong>, sign in, choose your organization and press <strong>Authorize</strong>, as in Path 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Publish App window with Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Press <strong>Publish</strong>. Think4Ever creates the tables of the app in your Supabase project, builds the app and puts it online. It takes one to two minutes.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="The workshop sign-up app at its address" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">The workshop sign-up app at its address. What visitors send with the form is saved in your Supabase project.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">After the move: change, test and run your app</h2>

<p class="mt-4">From here on, every app works the same way, whichever path brought it in.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Change the app</h3>

<p class="mt-4">Press the <strong>Dev Mode</strong> button. The files of your app are on the right, the chat with the developer agent is on the left, and the top of the page shows where the app is online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode with the developer agent chat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ask for a change in your own words. Say the change and that you want it online, in one message:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional due date to tasks: a date field labelled "Due date" in the form for a new task, saved with the task, and shown next to the task in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">The agent first shows what it is going to do. <strong>Nothing changes until you press Confirm &amp; Apply.</strong> Then it changes the code and updates the live app. A small change is usually online in about two minutes.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="The developer agent shows the change before applying it" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">When a change needs a new column in the database, Think4Ever adds it in your Supabase project during the update. You run nothing by hand. The tables and the data your app already had are never touched by an update, and a change that would remove data is shown to you first and runs only after you say yes.</p>

<p class="mt-4">If you ask for a change without asking to put it online, the agent changes the code only. Put it online later with <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Test the app</h3>

<p class="mt-4">Ask in the same chat:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with a due date, check that it shows in the list with its due date, and check in the database that it was saved.</p>
</blockquote>

<p class="mt-4">The tester agent opens your published app in a browser of its own, uses it the way a person would, looks into the database and reports what works and what does not. A problem it finds is saved as an issue that you can hand to the developer agent.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Report from the tester agent" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">The tester works on the app that is online, so publish a change before you ask for its test. It opens only your app, and it can read the database but not change it.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Start, stop and update</h3>

<p class="mt-4">Everything is in one window, <strong>Publish App</strong>. In Dev Mode it is in the <strong>Run</strong> menu; in Design Mode it is under <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App in the Run menu" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Press <strong>Publish</strong>. The address is the same, and Supabase is still connected; there is nothing to enter again</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Stop a publish that is running</td>
<td class="py-3 px-4 text-gray-800">Press <strong>Stop</strong> in the progress view</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">See whether the app is online</td>
<td class="py-3 px-4 text-gray-800">Look at the top of Dev Mode, or ask the agent: "is my app online?"</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, then <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> asks first. The address stops answering within about half a minute. Your project, your code and your data in Supabase are not touched. To start the app again press <strong>Publish</strong>; the address and the Supabase project are remembered.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Take offline confirmation" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Understand your app</h3>

<p class="mt-4">Think4Ever can read the code you brought and build the <strong>Living Blueprint</strong> of the app from it: its screens, business flows, data, roles and rules. Open the project and press <strong>Analyze my codebase</strong>. From the blueprint you can also get the design of every screen: open <strong>UI Designs</strong> and press <strong>Build UI screens</strong>. See <a href="/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How to: Turn Existing Code into a Living Blueprint</a> for a full walkthrough.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips and FAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Export now.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket has asked its users to download their code and data before Dec 31. Get your code out now, even if you move it later.</p>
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
<p>Put the change and the request to publish it in one message, and the agent does both.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Publish before you test.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>The tester agent always works on the app that is online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Is Think4Ever affiliated with Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Rocket announced it will close on Dec 31, 2026, and we wrote this guide to help its builders move their apps.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Does my data move?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. If your app uses Supabase, your database, users and files stay in your own Supabase project. Think4Ever connects the app to it and leaves the existing tables and data as they are.</p>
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
<p>Yes. Choose <strong>Connect a repository</strong>, or upload the ZIP you downloaded from Rocket.</p>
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
<p>A name of your choice at thinkapp.ai with HTTPS, for example <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. You can also connect your own domain under <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>What if my Rocket app had no database, and I want to add one later?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ask the developer agent for what you need, for example a contact form that saves the messages. It will offer Supabase, and from then on the app works as in Path 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>I was on Rocket's free plan and can't export my code. Can I still move?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Yes. Follow Path 3: describe what your app does, and Think4Ever designs and builds it again on Next.js and Supabase.</p>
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
<p>There is no platform fee. Think Free is $0 and includes 500 credits, one project, and you bring your own AI key. If you move more than one app, Think New credit packs start at $25 for 500 credits, with up to 10 projects, and you pay only for what you use. Each project you keep uses 90 credits a month.</p>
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

<p class="mt-8 text-gray-600"><strong>Ready to move your app?</strong> Start free at <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, choose <strong>Analyze existing code</strong>, and bring your Rocket app over before Dec 31.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Frequently asked questions</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>When does Rocket.new close, and what can I still do?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new closes on Dec 31, 2026. It has told its users to download their code and data before that date and has stopped selling new plans. Until Dec 31 you can still export your code; don't count on your app staying online on Rocket after that date.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>How do I get my code out of Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Download a ZIP from your Rocket project, or use GitHub sync and import the repository, public or private. GitHub sync is the safer choice, because a ZIP from Rocket can miss part of the database setup. On Rocket, code download and GitHub sync are paid-plan features; on the free plan, describe your app instead (Path 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Do I lose my Supabase data when I move?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. The database, your users and your files are already in your own Supabase project. The app connects to it again from Think4Ever, so your data does not move and keeps working with the same data.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>How long does the move take, and is my app rebuilt?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Usually one to two minutes. Nothing is regenerated from scratch: you bring your code, press Publish, and your app runs at its new address with HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Compare Think4Ever with other AI app builders</a></p>
</section>
