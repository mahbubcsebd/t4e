---
title: 'Move your Emergent app to Think4Ever and get a Production Hardening report'
seoTitle: 'Move Your Emergent App to Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Export your Emergent code, import it into Think4Ever and get a Production Hardening report with a readiness score, cited findings and fixes.'
author: 'Sunil'
category: 'Migration'
readTime: '6 min read'
hideThumbnail: true
---

<section>
<p class="mt-4">Export your code once, import it once, and let nine reviewer agents check it. You get a readiness score, a verdict on every check, and the files behind each finding.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Production readiness summary from a sample report: score 33, grade E, with 14 failed, 20 warnings, 2 passed and 3 not applicable" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Before you start</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>An Emergent project on a paid plan. On the free plan, Emergent shows the files but doesn't hand them over.</li>
<li>A GitHub account</li>
<li>A Think4Ever account. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sign up at think4ever.com</a>. The free plan, Think Free, has no platform fee and includes 500 credits and one project, used with your own AI key.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">What moves</h2>

<p class="mt-4">Only your code: the React web part and the Python server. You don't need to set up a MongoDB database to get the report.</p>
<p class="mt-4">Records, uploaded files, Emergent's AI key and Emergent's sign-in page stay in Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 1: Take the code out of Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>In Emergent, open your project.</li>
<li>Press <strong>+</strong> at the bottom left of the message box and choose <strong>Save to GitHub</strong>.</li>
<li>Allow Emergent to use your GitHub account, choose or create a repository, and press <strong>Save</strong>. Note the branch if you are asked for one.</li>
<li>Open the repository on GitHub. If it is <strong>public</strong>, copy its address. If it is <strong>private</strong>, choose <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="The plus menu in the Emergent message box with Save to GitHub marked" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub is in the + menu of the message box.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 2: Bring the code into Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>In Think4Ever, create a new project. On the first screen, find <strong>Production hardening</strong> and choose <strong>Harden a project</strong>.</li>
<li>Choose where the code comes from:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> for a public repository. Paste its address and pick the branch you saved to.</li>
<li><strong>Upload a ZIP</strong> for a private repository. Choose the ZIP from Step 1.</li>
</ul>
</li>
<li>Press <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Think4Ever first screen with the Production hardening card marked" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Choose Production hardening, not Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Bring in the codebase to harden, with Upload a ZIP and Public GitHub URL marked" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pick the ZIP or the public GitHub address.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Upload your project as a ZIP, with a file chosen and the Import button marked" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">With a ZIP: choose the file, then Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 3: Let the review run</h2>

<p class="mt-4">The review starts by itself after the import. Think4Ever first maps your app: its technology (React, Python and MongoDB), business flows, roles, permissions and data objects.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Message: Building your concept from your codebase, the production hardening review starts right after" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Then nine reviewer agents work through the checklist, one for each area: Security, Configuration &amp; Environment, Reliability &amp; Error Handling, Data &amp; Database, Observability, Performance &amp; Scalability, Build, Deploy &amp; Operations, Testing &amp; Quality, and Privacy &amp; Compliance.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Review in progress at 44 percent, with finished areas ticked and results appearing in the checklist" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Checks appear as each area finishes. You can close the window and the review keeps running.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Your .env values stay out of the review.</strong> Reviewers see only the variable names. The whole repository is never sent to the model.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 4: Read your report</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Start with the summary at the top. It shows your score and grade, the number of checks per status, and the most urgent issues.</li>
<li>Use the filters above the checklist. Open <strong>Failed</strong> first, then <strong>Warnings</strong>.</li>
<li>Open a check to see the finding, the files and lines behind it, and the recommended fix.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Report checklist with filters for failed, warnings, passed and not applicable, showing the Security checks" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">The checklist of a sample report from another app, with the filters at the top.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">What each status means</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">The code shows the check is met.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Partly met, with a severity.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Not met, with a severity.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Doesn't fit your app. Left out of the score.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">What each grade means</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Grade</th><th class="py-3 px-4 font-semibold text-gray-900">Score</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 and above</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 to 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 to 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 to 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Below 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">How the score is calculated</h3>

<p class="mt-4">A passed check counts as one, a warning as half, and a failed check as zero. The score is that total as a percentage of all graded checks.</p>

<p class="mt-4">The sample report has 2 passed, 20 warnings and 14 failed: (2 + 10) ÷ 36 = <strong>33</strong>. Severity doesn't change the score. Use it to decide what to fix first.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">What to look at closely in an Emergent app</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Database access:</strong> treat findings about how the code handles the MongoDB connection string or password as urgent.</li>
<li><strong>Sign-in:</strong> if your app uses Emergent's sign-in page, plan your own. Security findings show whether pages and data are protected.</li>
<li><strong>Uploads and timed jobs:</strong> Reliability and Data findings here usually mean adding file storage or moving the work elsewhere.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 5: Fix the findings</h2>

<p class="mt-4">Fix one finding with <strong>Fix this check</strong>, inside the open check. Or press <strong>Fix findings</strong> at the bottom of the report to send all failed checks plus critical and high warnings, up to 12 at a time.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="An open check showing the finding, evidence, recommendation and the Fix this check button marked" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">An open check: finding, evidence, recommendation, and Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Bar at the bottom of the report with the number of findings ready to fix and the Fix findings button marked" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings sends the most important ones together.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Choose who fixes it</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever Agents (DEV mode)</th><th class="py-3 px-4 font-semibold text-gray-900">Your own coding tool over MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>What you do</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Read the planned changes, then press <strong>Confirm &amp; Apply</strong> or <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Copy the fix request into Claude Code, Cursor, Codex or another MCP tool.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Where the code changes</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Your Think4Ever workspace</td>
<td class="py-3 px-4 text-gray-800 align-top">Your local copy</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Cost</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever credits</td>
<td class="py-3 px-4 text-gray-800 align-top">Your own subscription, no credits</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Before the next review</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Nothing to do</td>
<td class="py-3 px-4 text-gray-800 align-top">Import the changed code again, or the review grades the old code.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="How do you want to fix it: Claude Code, Cursor, Codex or Think4Ever Agents in DEV mode" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pick your own tool or the Think4Ever Agents.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Planned changes listed file by file, with Reject and Confirm and Apply buttons" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">The plan lists every file. Nothing changes until you confirm.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Fixes don't appear in Emergent by themselves.</strong> The agents don't commit for you. To save the fixes, commit and push from the <strong>Version Control</strong> window. If you also keep building in Emergent, pull the latest version from GitHub there before you use Save to GitHub again, so the two copies don't conflict.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 6: Run again and export the report</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Press <strong>Run again</strong>. The new review shows whether your fixes worked.</li>
<li>Compare the new score with earlier runs in the history.</li>
<li>Repeat Steps 5 and 6 until you are happy with the result.</li>
<li>Press <strong>PDF</strong> to export the report and share it.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Top of the report with an arrow to Run again and the PDF button marked" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again and PDF are at the top right of the report.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Step 7: Publish the app</h2>

<p class="mt-4">Your app is not online yet. Open <strong>Publish App</strong> (in Dev Mode it is in the <strong>Run</strong> menu; in Design Mode it is under <strong>MCP &amp; Tools</strong>), choose an address and press <strong>Publish</strong>. It takes one to two minutes and the app runs with HTTPS. If your app uses Supabase, connect it in the same window. Each project you keep uses 90 credits a month; Think Free includes one project at no charge.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Good to know</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>The review reads code only.</strong> It doesn't build, run or test your app, and it can't see your database settings. Files over 400 KB are not read.</li>
<li><strong>It is not a SOC 2 certification.</strong> It is evidence of what was checked. SEC-03, SEC-09, PRIV-01 and PRIV-02 cover controls that SOC 2 and GDPR reviews examine.</li>
<li><strong>It doesn't replace a security scan or a penetration test.</strong> Use those alongside the report.</li>
<li><strong>You can automate it.</strong> Call <code>POST /v1/projects/{id}/hardening/run</code> with a token that has the <code>agents:submit</code> scope. Reading results needs <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Questions</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>How long does a review take?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>It depends on your code. The sample report shown here took 3 minutes 45 seconds for 86 files.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>How often should I run it?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>After each round of fixes and before every release.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Can I do this on Emergent's free plan?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Save to GitHub needs a paid Emergent plan.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Do my records and uploads move?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No. Only the code is imported.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Is Think4Ever affiliated with Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>No.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Keep reading</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening documentation</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">How to Add Co-developers and Collaborators to Your Project</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">How to Build an Application from Intent in Think4Ever</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Compare Think4Ever with other AI app builders</a></li>
</ul>

</section>
