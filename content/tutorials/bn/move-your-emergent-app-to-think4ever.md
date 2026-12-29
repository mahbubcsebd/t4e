---
title: "কীভাবে: আপনার Emergent অ্যাপ Think4Ever-এ সরিয়ে Production Hardening রিপোর্ট তৈরি করবেন"
seoTitle: "Emergent অ্যাপ Think4Ever-এ সরান: Production Hardening"
date: '2026-12-17'
description: "Emergent দিয়ে তৈরি অ্যাপ Think4Ever-এ আনুন। নিজের MongoDB ডাটাবেস যুক্ত করুন, HTTPS-এ পাবলিশ করুন, তারপর আসল ব্যবহারকারী আসার আগে Production Hardening রিভিউ চালান।"
seoDescription: 'Emergent অ্যাপ Think4Ever-এ আনুন। নিজের MongoDB যুক্ত করুন, HTTPS-এ পাবলিশ করুন, তারপর আসল ব্যবহারকারীর আগে Production Hardening রিভিউ চালান।'
author: 'Sunil'
category: "মাইগ্রেশন"
readTime: '6 মিনিটের পড়া'
hideThumbnail: true
---

<section>
<p class="mt-4">একবার কোড এক্সপোর্ট করুন, একবার ইমপোর্ট করুন, আর নয়জন রিভিউয়ার এজেন্টকে যাচাই করতে দিন। আপনি পাবেন একটি রেডিনেস স্কোর, প্রতিটি চেকের ফলাফল এবং প্রতিটি ফাইন্ডিংয়ের পেছনের ফাইল।</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="নমুনা রিপোর্টের প্রোডাকশন রেডিনেস সারসংক্ষেপ: স্কোর 33, গ্রেড E, 14টি ব্যর্থ, 20টি সতর্কতা, 2টি উত্তীর্ণ এবং 3টি প্রযোজ্য নয়" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">শুরু করার আগে</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>অর্থপ্রদত্ত প্ল্যানে একটি Emergent প্রজেক্ট। ফ্রি প্ল্যানে Emergent ফাইল দেখায়, কিন্তু আপনাকে দেয় না।</li>
<li>একটি GitHub অ্যাকাউন্ট</li>
<li>একটি Think4Ever অ্যাকাউন্ট। <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com-এ সাইন আপ করুন</a>। ফ্রি প্ল্যান Think Free-তে কোনো প্ল্যাটফর্ম ফি নেই; এতে 500 ক্রেডিট ও একটি প্রজেক্ট আছে, আপনার নিজের AI কী দিয়ে ব্যবহার করতে হয়।</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">কী সরে আসে</h2>

<p class="mt-4">শুধু আপনার কোড: React ওয়েব অংশ ও Python সার্ভার। রিপোর্ট পেতে MongoDB ডাটাবেস সেট আপ করার দরকার নেই।</p>
<p class="mt-4">রেকর্ড, আপলোড করা ফাইল, Emergent-এর AI কী এবং Emergent-এর সাইন-ইন পেজ Emergent-এই থেকে যায়।</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 1: Emergent থেকে কোড বের করুন</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Emergent-এ আপনার প্রজেক্ট খুলুন।</li>
<li>মেসেজ বক্সের নিচের বাঁ দিকে <strong>+</strong> চাপুন এবং <strong>Save to GitHub</strong> বেছে নিন।</li>
<li>Emergent-কে আপনার GitHub অ্যাকাউন্ট ব্যবহারের অনুমতি দিন, একটি রিপোজিটরি বেছে নিন বা তৈরি করুন এবং <strong>Save</strong> চাপুন। ব্রাঞ্চ চাওয়া হলে তা মনে রাখুন।</li>
<li>GitHub-এ রিপোজিটরিটি খুলুন। এটি <strong>public</strong> হলে ঠিকানাটি কপি করুন। এটি <strong>private</strong> হলে <strong>Code → Download ZIP</strong> বেছে নিন।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Emergent-এর মেসেজ বক্সের প্লাস মেনু, যেখানে Save to GitHub চিহ্নিত" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub মেসেজ বক্সের + মেনুতে আছে।</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 2: কোড Think4Ever-এ আনুন</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Think4Ever-এ একটি নতুন প্রজেক্ট তৈরি করুন। প্রথম স্ক্রিনে <strong>Production hardening</strong> খুঁজে নিয়ে <strong>Harden a project</strong> বেছে নিন।</li>
<li>কোড কোথা থেকে আসবে তা বেছে নিন:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li>পাবলিক রিপোজিটরির জন্য <strong>Public GitHub URL</strong>। ঠিকানাটি পেস্ট করুন এবং যে ব্রাঞ্চে সেভ করেছেন সেটি বেছে নিন।</li>
<li>প্রাইভেট রিপোজিটরির জন্য <strong>Upload a ZIP</strong>। ধাপ 1-এর ZIP ফাইলটি বেছে নিন।</li>
</ul>
</li>
<li><strong>Import</strong> চাপুন।</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Think4Ever-এর প্রথম স্ক্রিন, যেখানে Production hardening কার্ড চিহ্নিত" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Production hardening বেছে নিন, Analyze existing code নয়।</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="হার্ডেনিংয়ের জন্য কোডবেস আনার স্ক্রিন, যেখানে Upload a ZIP ও Public GitHub URL চিহ্নিত" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIP ফাইল বা পাবলিক GitHub ঠিকানা বেছে নিন।</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="প্রজেক্ট ZIP হিসেবে আপলোড, ফাইল বাছাই করা এবং Import বোতাম চিহ্নিত" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIP হলে ফাইলটি বেছে নিয়ে Import চাপুন।</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 3: রিভিউ চলতে দিন</h2>

<p class="mt-4">ইমপোর্টের পর রিভিউ নিজে থেকেই শুরু হয়। Think4Ever প্রথমে আপনার অ্যাপের মানচিত্র তৈরি করে: এর প্রযুক্তি (React, Python ও MongoDB), বিজনেস ফ্লো, রোল, পারমিশন এবং ডেটা অবজেক্ট।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="বার্তা: Building your concept from your codebase, প্রোডাকশন হার্ডেনিং রিভিউ এরপরই শুরু হয়" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">এরপর নয়জন রিভিউয়ার এজেন্ট চেকলিস্ট ধরে কাজ করে, প্রতিটি একটি ক্ষেত্রের জন্য: Security, Configuration &amp; Environment, Reliability &amp; Error Handling, Data &amp; Database, Observability, Performance &amp; Scalability, Build, Deploy &amp; Operations, Testing &amp; Quality এবং Privacy &amp; Compliance।</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="44 শতাংশে চলমান রিভিউ, সম্পন্ন ক্ষেত্রে টিক চিহ্ন এবং চেকলিস্টে ফলাফল আসছে" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">প্রতিটি ক্ষেত্র শেষ হলে চেকগুলো দেখা যায়। উইন্ডো বন্ধ করলেও রিভিউ চলতে থাকে।</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>আপনার .env-এর মান রিভিউয়ের বাইরে থাকে।</strong> রিভিউয়াররা শুধু ভ্যারিয়েবলের নাম দেখে। পুরো রিপোজিটরি কখনো মডেলে পাঠানো হয় না।</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 4: আপনার রিপোর্ট পড়ুন</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>উপরের সারসংক্ষেপ দিয়ে শুরু করুন। এতে আপনার স্কোর ও গ্রেড, স্ট্যাটাস অনুযায়ী চেকের সংখ্যা এবং সবচেয়ে জরুরি সমস্যাগুলো দেখায়।</li>
<li>চেকলিস্টের উপরের ফিল্টারগুলো ব্যবহার করুন। আগে <strong>Failed</strong>, তারপর <strong>Warnings</strong> খুলুন।</li>
<li>একটি চেক খুলে ফাইন্ডিং, তার পেছনের ফাইল ও লাইন এবং সুপারিশকৃত সমাধান দেখুন।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="ব্যর্থ, সতর্কতা, উত্তীর্ণ ও প্রযোজ্য নয়-এর ফিল্টারসহ রিপোর্ট চেকলিস্ট, যেখানে Security চেকগুলো দেখা যাচ্ছে" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">অন্য একটি অ্যাপের নমুনা রিপোর্টের চেকলিস্ট, উপরে ফিল্টারসহ।</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">প্রতিটি স্ট্যাটাসের অর্থ</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">কোড দেখায় চেকটি পূরণ হয়েছে।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">আংশিক পূরণ, একটি তীব্রতাসহ।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">পূরণ হয়নি, একটি তীব্রতাসহ।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">আপনার অ্যাপের জন্য খাটে না। স্কোরের হিসাবের বাইরে থাকে।</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">প্রতিটি গ্রেডের অর্থ</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">গ্রেড</th><th class="py-3 px-4 font-semibold text-gray-900">স্কোর</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 ও তার বেশি</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 থেকে 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 থেকে 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 থেকে 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">40-এর নিচে</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">স্কোর কীভাবে হিসাব হয়</h3>

<p class="mt-4">একটি উত্তীর্ণ চেক এক, একটি সতর্কতা অর্ধেক এবং একটি ব্যর্থ চেক শূন্য ধরা হয়। স্কোর হলো সেই মোটের সঙ্গে সব গ্রেডযুক্ত চেকের শতকরা হার।</p>

<p class="mt-4">নমুনা রিপোর্টে 2টি উত্তীর্ণ, 20টি সতর্কতা ও 14টি ব্যর্থ: (2 + 10) ÷ 36 = <strong>33</strong>। তীব্রতা স্কোর বদলায় না। কোনটি আগে ঠিক করবেন তা ঠিক করতে এটি ব্যবহার করুন।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Emergent অ্যাপে কী খুঁটিয়ে দেখবেন</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ডাটাবেস অ্যাক্সেস:</strong> MongoDB কানেকশন স্ট্রিং বা পাসওয়ার্ড কোডে কীভাবে সামলানো হয়, সে বিষয়ের ফাইন্ডিংকে জরুরি ধরুন।</li>
<li><strong>সাইন-ইন:</strong> আপনার অ্যাপ Emergent-এর সাইন-ইন পেজ ব্যবহার করলে নিজের সাইন-ইন পরিকল্পনা করুন। Security ফাইন্ডিং দেখায় পেজ ও ডেটা সুরক্ষিত কি না।</li>
<li><strong>আপলোড ও নির্ধারিত কাজ:</strong> এখানে Reliability ও Data ফাইন্ডিং সাধারণত ফাইল স্টোরেজ যোগ করা বা কাজটি অন্যত্র সরানো বোঝায়।</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 5: ফাইন্ডিং ঠিক করুন</h2>

<p class="mt-4">খোলা চেকের ভেতরে <strong>Fix this check</strong> দিয়ে একটি ফাইন্ডিং ঠিক করুন। অথবা রিপোর্টের নিচে <strong>Fix findings</strong> চেপে সব ব্যর্থ চেক এবং critical ও high সতর্কতা একসঙ্গে পাঠান, একবারে সর্বোচ্চ 12টি।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="একটি খোলা চেক, যেখানে ফাইন্ডিং, প্রমাণ, সুপারিশ এবং Fix this check বোতাম চিহ্নিত" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">একটি খোলা চেক: ফাইন্ডিং, প্রমাণ, সুপারিশ এবং Fix this check।</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="রিপোর্টের নিচের বার, যেখানে ঠিক করার জন্য প্রস্তুত ফাইন্ডিংয়ের সংখ্যা এবং Fix findings বোতাম চিহ্নিত" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings সবচেয়ে গুরুত্বপূর্ণগুলো একসঙ্গে পাঠায়।</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">কে ঠিক করবে তা বেছে নিন</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever Agents (DEV মোড)</th><th class="py-3 px-4 font-semibold text-gray-900">MCP-র মাধ্যমে আপনার নিজের কোডিং টুল</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>আপনি কী করবেন</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">পরিকল্পিত পরিবর্তন পড়ুন, তারপর <strong>Confirm &amp; Apply</strong> বা <strong>Reject</strong> চাপুন।</td>
<td class="py-3 px-4 text-gray-800 align-top">ফিক্স অনুরোধ Claude Code, Cursor, Codex বা অন্য কোনো MCP টুলে কপি করুন।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>কোড কোথায় বদলায়</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">আপনার Think4Ever ওয়ার্কস্পেস</td>
<td class="py-3 px-4 text-gray-800 align-top">আপনার লোকাল কপি</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>খরচ</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever ক্রেডিট</td>
<td class="py-3 px-4 text-gray-800 align-top">আপনার নিজের সাবস্ক্রিপশন, কোনো ক্রেডিট লাগে না</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>পরবর্তী রিভিউয়ের আগে</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">কিছু করার নেই</td>
<td class="py-3 px-4 text-gray-800 align-top">পরিবর্তিত কোড আবার ইমপোর্ট করুন, নইলে রিভিউ পুরোনো কোডের মূল্যায়ন করবে।</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="আপনি কীভাবে ঠিক করতে চান: Claude Code, Cursor, Codex অথবা DEV মোডে Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">নিজের টুল বা Think4Ever Agents বেছে নিন।</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="ফাইল ধরে ধরে পরিকল্পিত পরিবর্তনের তালিকা, Reject এবং Confirm and Apply বোতামসহ" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">পরিকল্পনায় প্রতিটি ফাইল তালিকাভুক্ত থাকে। আপনি নিশ্চিত না করা পর্যন্ত কিছুই বদলায় না।</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>ফিক্সগুলো নিজে থেকে Emergent-এ দেখা যায় না।</strong> এজেন্টরা আপনার হয়ে commit করে না। ফিক্স সেভ করতে <strong>Version Control</strong> উইন্ডো থেকে commit ও push করুন। Emergent-এও কাজ চালিয়ে গেলে আবার Save to GitHub ব্যবহারের আগে সেখানে GitHub থেকে সর্বশেষ সংস্করণ pull করুন, যাতে দুটি কপির মধ্যে সংঘাত না হয়।</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 6: আবার চালান এবং রিপোর্ট এক্সপোর্ট করুন</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li><strong>Run again</strong> চাপুন। নতুন রিভিউ দেখাবে আপনার ফিক্সগুলো কাজ করেছে কি না।</li>
<li>ইতিহাসে নতুন স্কোরকে আগের রানগুলোর সঙ্গে তুলনা করুন।</li>
<li>ফলাফলে সন্তুষ্ট না হওয়া পর্যন্ত ধাপ 5 ও 6 পুনরাবৃত্তি করুন।</li>
<li>রিপোর্ট এক্সপোর্ট করে শেয়ার করতে <strong>PDF</strong> চাপুন।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="রিপোর্টের উপরের অংশ, Run again-এর দিকে তীর এবং PDF বোতাম চিহ্নিত" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again ও PDF রিপোর্টের উপরের ডান দিকে আছে।</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ ৭: অ্যাপ প্রকাশ করুন</h2>

<p class="mt-4">আপনার অ্যাপ এখনও অনলাইনে নেই। <strong>Publish App</strong> খুলুন (Dev Mode-এ এটি <strong>Run</strong> মেনুতে; Design Mode-এ <strong>MCP &amp; Tools</strong>-এর অধীনে), একটি ঠিকানা বেছে নিন এবং <strong>Publish</strong> চাপুন। এতে এক থেকে দুই মিনিট লাগে এবং অ্যাপ HTTPS দিয়ে চলে। আপনার অ্যাপ Supabase ব্যবহার করলে একই উইন্ডোতে সেটি যুক্ত করুন। আপনার রাখা প্রতিটি প্রকল্প প্রতি মাসে ৯০ ক্রেডিট ব্যবহার করে; Think Free-তে একটি প্রকল্প বিনা খরচে অন্তর্ভুক্ত।</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">জেনে রাখুন</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>রিভিউ শুধু কোড পড়ে।</strong> এটি আপনার অ্যাপ বিল্ড, চালানো বা টেস্ট করে না, আর আপনার ডাটাবেস সেটিংসও দেখতে পারে না। 400 KB-এর বেশি ফাইল পড়া হয় না।</li>
<li><strong>এটি SOC 2 সার্টিফিকেশন নয়।</strong> এটি কী যাচাই হয়েছে তার প্রমাণ। SEC-03, SEC-09, PRIV-01 ও PRIV-02 সেই কন্ট্রোলগুলো কভার করে, যা SOC 2 ও GDPR রিভিউ পরীক্ষা করে।</li>
<li><strong>এটি সিকিউরিটি স্ক্যান বা পেনিট্রেশন টেস্টের বিকল্প নয়।</strong> রিপোর্টের পাশাপাশি সেগুলোও ব্যবহার করুন।</li>
<li><strong>আপনি এটি অটোমেট করতে পারেন।</strong> <code>agents:submit</code> স্কোপসহ একটি টোকেন দিয়ে <code>POST /v1/projects/{id}/hardening/run</code> কল করুন। ফলাফল পড়তে <code>projects:read</code> লাগে।</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">প্রশ্ন</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>একটি রিভিউ করতে কত সময় লাগে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>এটি আপনার কোডের ওপর নির্ভর করে। এখানে দেখানো নমুনা রিপোর্টে 86টি ফাইলের জন্য 3 মিনিট 45 সেকেন্ড লেগেছে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>কত ঘন ঘন এটি চালানো উচিত?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>প্রতি দফা ফিক্সের পর এবং প্রতিটি রিলিজের আগে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Emergent-এর ফ্রি প্ল্যানে কি এটা করা যায়?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। Save to GitHub-এর জন্য অর্থপ্রদত্ত Emergent প্ল্যান লাগে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার রেকর্ড ও আপলোড কি সরে আসে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। শুধু কোড ইমপোর্ট হয়।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever কি Emergent-এর সঙ্গে যুক্ত?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না।</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">আরও পড়ুন</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening ডকুমেন্টেশন</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">আপনার প্রজেক্টে সহ-ডেভেলপার ও সহযোগী কীভাবে যোগ করবেন</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Think4Ever-এ উদ্দেশ্য থেকে অ্যাপ্লিকেশন কীভাবে তৈরি করবেন</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever-কে অন্যান্য AI অ্যাপ বিল্ডারের সঙ্গে তুলনা করুন</a></li>
</ul>

</section>
