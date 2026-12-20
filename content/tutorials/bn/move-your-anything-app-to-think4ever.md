---
title: "কীভাবে: আপনার Anything অ্যাপ Think4Ever-এ সরাবেন"
seoTitle: 'Anything বন্ধ হচ্ছে: আপনার অ্যাপ Think4Ever-এ সরান'
date: '2026-12-10'
description: "Anything (আগের Create) বন্ধ হচ্ছে। আপনার Anything অ্যাপ Think4Ever-এ আনুন: এক্সপোর্ট করুন, নিজের Neon Postgres ডাটাবেস যুক্ত করুন, HTTPS-এ পাবলিশ করুন, তারপর এখানেই বদলান ও টেস্ট করুন।"
seoDescription: 'Anything (আগের Create) বন্ধ হচ্ছে। অ্যাপ এক্সপোর্ট করুন, নিজের Neon Postgres যুক্ত করুন, HTTPS-এ পাবলিশ করুন এবং Think4Ever-এ কাজ চালিয়ে যান।'
author: 'Sunil'
category: "মাইগ্রেশন"
readTime: "10 মিনিটের পড়া"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ওভারভিউ</h2>

<p class="mt-4">Anything (anything.com) দিয়ে তৈরি অ্যাপ এখন আপনি Think4Ever-এ আনতে পারেন। এটি একটি ওয়েব অ্যাপ, যাতে পেজ, নিজস্ব ফাংশন ও একটি Postgres ডাটাবেস আছে। <strong>আপনি অ্যাপের এক্সপোর্ট আনেন, নিজের একটি ডাটাবেসের ঠিকানা দেন এবং Publish চাপেন।</strong> প্রায় এক মিনিট পরে অ্যাপ তার নিজস্ব ঠিকানায় অনলাইনে থাকে, পেজ, ফাংশন ও রেকর্ডসহ, এবং এরপর আপনি এখানেই তা বদলান।</p>
<p class="mt-4">এই গাইড একটি উদাহরণ অনুসরণ করে: প্রজেক্ট, অনুদান ও স্বেচ্ছাসেবীসহ একটি কমিউনিটি ফান্ডের সাইট।</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>যা লাগবে:</strong> Anything থেকে অ্যাপের এক্সপোর্ট (একটি ZIP ফাইল), এবং Neon-এ আপনার নিজের একটি Postgres ডাটাবেস। ফ্রি হলেই চলবে। Anything 2027 সালের 4 জানুয়ারি তার হোস্টিং বন্ধ করছে এবং 2027 সালের 4 মার্চ যা এক্সপোর্ট করা হয়নি তা মুছে ফেলবে।</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever নিজে যা করে</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>শনাক্ত করে যে অ্যাপটি Anything দিয়ে তৈরি, এক্সপোর্ট ফাইলগুলো যেখানেই রাখুক।</li>
<li>অ্যাপের পেজ ও ফাংশন বিল্ড করে এবং Anything-এ যেভাবে চলত সেভাবে একই ঠিকানায় একসঙ্গে চালায়।</li>
<li>কিছু বিল্ড করার আগে আপনার ডাটাবেসের ঠিকানা যাচাই করে।</li>
<li>Anything-এর ডাটাবেস এক্সপোর্ট থেকে অ্যাপের রেকর্ড আপনার ডাটাবেসে বসায়।</li>
<li>অ্যাপে অ্যাকাউন্ট থাকলে সাইন-ইনের টেবিল এবং সাইন-ইন সই করার সিক্রেট তৈরি করে।</li>
<li>অ্যাপকে HTTPS সহ একটি ঠিকানা দেয় এবং অনলাইনে তোলে।</li>
<li>পাবলিশ করা অ্যাপকে জিজ্ঞেস করে তা চালু হয়েছে কি না এবং তার ডাটাবেস সাড়া দিচ্ছে কি না, এবং আপনাকে জানায়।</li>
<li>এজেন্ট পরে যে ডাটাবেস পরিবর্তন লেখে, অ্যাপ হালনাগাদ করার প্রতিবার তা চালায়।</li>
</ul>
<p class="mt-4">শুরুর আগে <a href="/bn/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-এ Think4Ever-এর জন্য সাইন আপ করুন।</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">কী সরে, আর কী থেকে যায়</h2>

<p class="mt-4">আপনার অ্যাপের কিছু অংশ কোডের সঙ্গে সরে। অন্যগুলো Anything-এ থেকে যায়, এবং আপনি সেগুলোর বদলে নিজের কিছু বসান।</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>অ্যাপের অংশ</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>সরানোর পর</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">অ্যাপের কোড, পেজ ও ফাংশন</td>
<td class="py-3 px-4 text-gray-800">আপনার Think4Ever প্রজেক্টে। এখন থেকে এখানেই বদলান।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ডাটাবেস</td>
<td class="py-3 px-4 text-gray-800">Neon-এ আপনার নিজের একটি Postgres ডাটাবেস। Anything একই ধরনের ব্যবহার করত, তাই অ্যাপ যেমন আছে তেমনই এর সঙ্গে কাজ করে।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">রেকর্ড</td>
<td class="py-3 px-4 text-gray-800">সঙ্গে আসে: এক্সপোর্টের <code>production.sql</code> ফাইল প্রথম পাবলিশে আপনার ডাটাবেসে বসানো হয়।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">আপনার ব্যবহারকারীদের অ্যাকাউন্ট</td>
<td class="py-3 px-4 text-gray-800">সেগুলোও রেকর্ড এবং সঙ্গে আসে। লোকজন আগের ইমেইল ও পাসওয়ার্ডে সাইন ইন করে।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Anything-এর বিল্ট-ইন সার্ভিস (তার AI ও অন্য ইন্টিগ্রেশন)</td>
<td class="py-3 px-4 text-gray-800">এগুলোর উত্তর দেয় Anything-এর নিজস্ব সার্ভার এবং Anything বন্ধ করলে এগুলোও থেমে যায়। উইন্ডো আপনার অ্যাপ যেগুলো ব্যবহার করে তাদের নাম বলে; এখানকার এজেন্ট সেগুলোর বদলে আপনার নিজের একটি সার্ভিস বসাতে পারে।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">আপনার ব্যবহারকারীদের আপলোড করা ফাইল</td>
<td class="py-3 px-4 text-gray-800">আগে আপলোড করা ফাইল তাদের লিংক যেখানে নির্দেশ করে সেখানেই থাকে। নতুন আপলোডের জন্য নিজের স্টোরেজ লাগবে; এজেন্ট একটি যোগ করতে পারে।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">পেমেন্ট</td>
<td class="py-3 px-4 text-gray-800">সেটিংয়ে আপনার নিজের Stripe অ্যাকাউন্টের সিক্রেট কী দিন। অ্যাপ এখানে লাইভ হওয়ার পরই Anything-এর Stripe অ্যাকাউন্ট ছাড়ুন।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">মোবাইল অ্যাপ</td>
<td class="py-3 px-4 text-gray-800">Publish App ওয়েব অ্যাপ অনলাইনে তোলে। মোবাইল অ্যাপ এটি বিল্ড করে না।</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 1: Anything থেকে অ্যাপ বের করুন</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>anything.com/migrate</strong>-এ সাইন ইন করুন, <strong>Export</strong> বেছে নিয়ে <strong>Continue to export</strong> চাপুন।</li>
<li>আপনার প্রজেক্ট বেছে <strong>Export selected</strong> চাপুন। Anything আপনাকে একটি ZIP ফাইলের লিংক ইমেইল করে, যাতে অ্যাপের কোড, ডাটাবেস, অ্যাসেট ও সিক্রেট আছে।</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>শুধু অ্যাপের কোড থাকলে</strong> (<strong>Code → Download Project</strong>), রেকর্ড আলাদাভাবে নিন: Anything-এ ডাটাবেস ভিউয়ার খুলে <strong>Export database</strong> চাপুন। যে ZIP পাবেন তাতে দুটি ফাইল থাকে; <code>production.sql</code> আপনার লাইভ অ্যাপের রেকর্ডসহ ফাইলটি। এটি কোথায় যোগ করবেন তা ধাপ 4-এ দেখানো আছে।</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 2: একটি ডাটাবেস নিন</h2>

<p class="mt-4">Anything-এর ভেতরে অ্যাপের ডাটাবেস Anything রাখে। এখানে অ্যাপ আপনার নিজের একটি Postgres ডাটাবেস ব্যবহার করে। Neon-এ আগে থেকে একটি থাকলে তার কানেকশন স্ট্রিং নিয়ে ধাপ 3-এ যান। না থাকলে একটি ফ্রি ডাটাবেস দুই মিনিটে হয়:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a>-এ একটি অ্যাকাউন্ট ও প্রজেক্ট তৈরি করুন। যেকোনো রিজিয়ন চলবে; আপনার ব্যবহারকারীদের সবচেয়ে কাছেরটি সবচেয়ে ভালো।</li>
<li>প্রজেক্টের পেজে <strong>Connect</strong> চাপুন, <strong>Show password</strong> চাপুন এবং কানেকশন স্ট্রিং কপি করুন। এটি দেখতে এমন: <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>।</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>একটি নতুন, খালি ডাটাবেস ব্যবহার করুন।</strong> এক্সপোর্টের রেকর্ড এমন ডাটাবেসে বসে যাতে অ্যাপের কোনো টেবিল এখনও নেই।</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 3: এক্সপোর্ট আনুন</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever-এ <strong>Create New Project</strong> চাপুন। প্রথম স্ক্রিনে <strong>Analyze existing code</strong> বেছে নিন।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Analyze existing code সহ Think4Ever শুরুর স্ক্রিন" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Upload a ZIP</strong> বেছে নিন। কোড GitHub রিপোজিটরিতে রাখলে এর বদলে <strong>Public GitHub URL</strong> বা <strong>Connect a repository</strong> বেছে নিন।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Upload a ZIP, Public GitHub URL বা Connect a repository বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>এক্সপোর্টের ZIP বেছে নিয়ে <strong>Import</strong> চাপুন।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="এক্সপোর্ট ফাইল বেছে প্রজেক্ট ZIP হিসেবে আপলোড করুন" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 4: পাবলিশ করুন</h2>

<p class="mt-4">এক্সপোর্ট ঢোকার পর <strong>Publish App</strong> উইন্ডো নিজে থেকে খোলে। প্রথম লাইন বলে সে কী পেয়েছে: Anything দিয়ে তৈরি, নিজস্ব ফাংশনসহ একটি React অ্যাপ, PostgreSQL ডাটাবেসসহ। তার নিচে উইন্ডো বলে কী সঙ্গে আসে আর কী আসে না। সে একটি জিনিসই চায়।</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="কানেকশন স্ট্রিং দেওয়ার আগে Publish App উইন্ডো" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>ঠিকানা বেছে নিন। একটি নাম আগে থেকেই বসানো; ইচ্ছা হলে বদলান। ঘরের নিচের লাইন সঙ্গে সঙ্গে জানায় ঠিকানাটি খালি কি না।</li>
<li>ধাপ 2-এর কানেকশন স্ট্রিং <strong>Database connection string</strong>-এ পেস্ট করুন। এটি সরাসরি যেখানে আপনার অ্যাপ চলে সেখানে যায়; Think4Ever এটি রাখে না।</li>
<li><strong>Publish</strong> চাপুন।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="ঠিকানা ও কানেকশন স্ট্রিং বসানো Publish App উইন্ডো" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">কিছু বিল্ড করার আগে কানেকশন স্ট্রিং পরীক্ষা করা হয়। পাসওয়ার্ড ভুল হলে, এতে প্লেসহোল্ডার থেকে গেলে, বা ডাটাবেস Neon-এর না হলে উইন্ডো সঙ্গে সঙ্গে তা জানায় এবং কিছুই পাবলিশ হয় না।</p>
<p class="mt-4">উইন্ডো প্রতিটি ধাপ দেখায়। প্রায় এক মিনিট লাগে। উইন্ডো বন্ধ করতে পারেন; পাবলিশিং চলতে থাকে।</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="পাবলিশের প্রতিটি ধাপ দেখানো Publish App উইন্ডো" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">আপনার ZIP-এ শুধু কোড থাকলে</h3>

<p class="mt-4">তখন উইন্ডো বলে যে রেকর্ড প্রজেক্টের সঙ্গে আসেনি। <strong>Add the database export (.sql)</strong> চেপে ধাপ 1-এর <code>production.sql</code> ফাইলটি বেছে নিন। পাবলিশের সময় এটি আপনার ডাটাবেসে বসে।</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="ZIP-এ শুধু কোড থাকলে ডাটাবেস এক্সপোর্ট চাওয়া Publish App উইন্ডো" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 5: আপনার অ্যাপ অনলাইনে</h2>

<p class="mt-4">উইন্ডো ঠিকানা দেখায়। তার নিচে Think4Ever জানায় পাবলিশ করা অ্যাপকে জিজ্ঞেস করে সে কী পেয়েছে: অ্যাপ সাড়া দেয়, তার ডাটাবেসও। পরের লাইন বলে কতগুলো টেবিল ও রেকর্ড আনা হয়েছে।</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="অ্যাপ অনলাইনে, এবং তার ডাটাবেস সাড়া দেয়" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ডাটাবেস সাড়া না দিলে একই জায়গা বলে কেন এবং কী বদলাতে হবে।</p>
<p class="mt-4">নতুন ঠিকানায় অ্যাপ, তার রেকর্ডসহ:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="নতুন ঠিকানায় পাবলিশ করা কমিউনিটি ফান্ডের সাইট, তার রেকর্ডসহ" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 6: অ্যাপ বদলান</h2>

<p class="mt-4"><strong>Dev Mode</strong> বোতাম চাপুন। অ্যাপের ফাইল ডানে, ডেভেলপার এজেন্টের চ্যাট বামে, আর পেজের ওপরে দেখা যায় অ্যাপ কোথায় অনলাইনে আছে।</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="ডেভেলপার এজেন্টের চ্যাট ও অ্যাপের ফাইলসহ Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Anything-এ যেমন করতেন তেমনই নিজের ভাষায় পরিবর্তন চান। পরিবর্তনটি এবং তা অনলাইনে চান, দুটোই একই বার্তায় বলুন:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a location to projects: a new text column "location" in the database with the default value "Riverside district". Return it from the functions that read projects, and show it on each project card of the home page, under the title, as "Location: ...". Then update the live app.</p>
</blockquote>

<p class="mt-4">এজেন্ট প্রথমে দেখায় সে কী করতে যাচ্ছে। <strong>Confirm &amp; Apply চাপার আগে কিছুই বদলায় না।</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="পরিকল্পিত পরিবর্তনের তালিকা, Confirm & Apply সহ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">তারপর সে কোড বদলে লাইভ অ্যাপ হালনাগাদ করে। এই পরিবর্তনে ডাটাবেসে একটি নতুন কলাম লেগেছে: এজেন্ট এটি প্রজেক্টে একটি ছোট SQL ফাইল হিসেবে লিখেছে, এবং নতুন সংস্করণ অনলাইনে যাওয়ার আগে Think4Ever সেই ফাইল আপনার ডাটাবেসে চালিয়েছে। এর জন্য কিছু টাইপ বা পেস্ট করতে হয়নি। এই উদাহরণে দুই মিনিটের কিছু বেশি লেগেছে।</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="ডেভেলপার এজেন্ট জানায় পরিবর্তন সম্পন্ন ও লাইভ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">পরিবর্তনসহ অ্যাপ, তার ঠিকানায়:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="প্রতিটি প্রজেক্ট কার্ডে লোকেশন দেখানো লাইভ অ্যাপ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">অনলাইনে তোলার কথা না বলে পরিবর্তন চাইলে এজেন্ট শুধু কোড বদলায়। পরে <strong>Update the app</strong> দিয়ে অনলাইনে তুলুন।</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 7: অ্যাপ টেস্ট করুন</h2>

<p class="mt-4">একই চ্যাটে জিজ্ঞেস করুন:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: open the home page and check that each of the three project cards shows "Location: Riverside district". Then open the page /admin and check that the dashboard shows the total raised and the recent donations.</p>
</blockquote>

<p class="mt-4">টেস্টার এজেন্ট আপনার পাবলিশ করা অ্যাপ নিজস্ব ব্রাউজারে খোলে, মানুষের মতো ক্লিক করে দেখে এবং কী কাজ করে আর কী করে না তা জানায়। যে সমস্যা পায় তা একটি ইস্যু হিসেবে সংরক্ষিত হয়, যা আপনি ডেভেলপার এজেন্টকে দিতে পারেন।</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="টেস্টার এজেন্ট লাইভ অ্যাপে ক্লিক করে ফলাফল জানায়" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">টেস্টার অনলাইনে থাকা অ্যাপে কাজ করে, তাই টেস্টের আগে পরিবর্তন পাবলিশ করুন।</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 8: চালু, বন্ধ ও হালনাগাদ</h2>

<p class="mt-4">সবকিছু একটি উইন্ডো <strong>Publish App</strong>-এ। Dev Mode-এ এটি <strong>Run</strong> মেনুতে; Design Mode-এ <strong>MCP &amp; Tools</strong>-এর অধীনে।</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>আপনি চান</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>এটি করুন</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">অ্যাপ চালু করা (অনলাইনে তোলা)</td>
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong> চাপুন</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">কোডের পরিবর্তন অনলাইনে তোলা</td>
<td class="py-3 px-4 text-gray-800"><strong>Update the app</strong> চাপুন, অথবা এজেন্টকে বলুন: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">অ্যাপ বন্ধ করা</td>
<td class="py-3 px-4 text-gray-800"><strong>Take offline</strong> চাপুন</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">বন্ধের পর আবার চালু করা</td>
<td class="py-3 px-4 text-gray-800">কানেকশন স্ট্রিং আবার পেস্ট করে <strong>Publish</strong> চাপুন। ঠিকানা মনে রাখা হয়, এবং আপনার রেকর্ড আপনার ডাটাবেসেই আছে</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ফাইলের আগের অবস্থায় ফেরা</td>
<td class="py-3 px-4 text-gray-800"><strong>Versions</strong> চেপে পছন্দের সংস্করণ বেছে নিন</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">হালনাগাদ কেন শেষ হয়নি দেখা</td>
<td class="py-3 px-4 text-gray-800">উইন্ডো কারণ দেখায়। <strong>Show the build log</strong> পুরো লগ খোলে</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">নিজের ডোমেইন ব্যবহার</td>
<td class="py-3 px-4 text-gray-800"><strong>Your own domain</strong>-এর নিচে লিখে <strong>Connect</strong> চাপুন</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ডাটাবেস বা অন্য সার্ভিসের কী বদলানো</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, তারপর <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> আগে জিজ্ঞেস করে। ঠিকানা প্রায় আধ মিনিটের মধ্যে সাড়া দেওয়া বন্ধ করে। আপনার প্রজেক্ট, কোড এবং ডাটাবেসের রেকর্ড অক্ষত থাকে।</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Take the app offline ডায়ালগ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">অ্যাপ আবার চালু করতে কানেকশন স্ট্রিং পেস্ট করে <strong>Publish</strong> চাপুন। Think4Ever কানেকশন স্ট্রিং রাখে না, তাই আরেকবার চায়; ঠিকানা মনে রাখা হয়।</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="আবার পাবলিশের জন্য প্রস্তুত, Versions বোতামসহ Publish App উইন্ডো" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">এটি কীভাবে কাজ করে পড়ুন <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening ডকুমেন্টেশনে</a>।</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">সচরাচর জিজ্ঞাসিত প্রশ্ন</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anything কখন বন্ধ হচ্ছে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (আগের Create) 2027 সালের 4 জানুয়ারি তার হোস্টিং বন্ধ করছে এবং 2027 সালের 4 মার্চ যা এক্সপোর্ট করা হয়নি তা মুছে ফেলবে। তার আগে আপনার অ্যাপ এক্সপোর্ট করুন।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার Anything অ্যাপ সরাতে কী লাগবে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything থেকে অ্যাপের এক্সপোর্ট (একটি ZIP ফাইল), Neon-এ আপনার নিজের একটি Postgres ডাটাবেস (ফ্রি হলেই চলবে), এবং একটি Think4Ever অ্যাকাউন্ট।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার রেকর্ড কি অ্যাপের সঙ্গে আসে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>হ্যাঁ। Think4Ever Anything-এর ডাটাবেস এক্সপোর্ট থেকে আপনার অ্যাপের রেকর্ড আপনার নিজের ডাটাবেসে বসায়। অ্যাপে অ্যাকাউন্ট থাকলে সে সাইন-ইনের টেবিলও তৈরি করে।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>একটি Anything অ্যাপ পাবলিশ করতে কত সময় লাগে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Publish চাপার পর প্রায় এক মিনিট। Think4Ever আগে আপনার ডাটাবেসের ঠিকানা যাচাই করে, পেজ ও ফাংশন বিল্ড করে, অ্যাপকে HTTPS সহ একটি ঠিকানা দেয় এবং পাবলিশ করা অ্যাপকে জিজ্ঞেস করে তা চালু হয়েছে কি না ও তার ডাটাবেস সাড়া দিচ্ছে কি না।</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">অন্যান্য AI অ্যাপ বিল্ডারের সঙ্গে Think4Ever তুলনা করুন</a></p>
</section>
