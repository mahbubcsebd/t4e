---
title: "কীভাবে: আপনার Emergent অ্যাপ Think4Ever-এ সরিয়ে Production Hardening রিপোর্ট তৈরি করবেন"
seoTitle: "Emergent অ্যাপ Think4Ever-এ সরান: Production Hardening"
date: '2026-12-09'
description: "Emergent দিয়ে তৈরি অ্যাপ Think4Ever-এ আনুন। নিজের MongoDB ডাটাবেস যুক্ত করুন, HTTPS-এ পাবলিশ করুন, তারপর আসল ব্যবহারকারী আসার আগে Production Hardening রিভিউ চালান।"
author: 'Sunil'
category: "মাইগ্রেশন"
readTime: "11 মিনিটের পড়া"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ওভারভিউ</h2>

<p class="mt-4">Emergent দিয়ে তৈরি অ্যাপ এখন আপনি Think4Ever-এ আনতে পারেন। এটি একটি ওয়েব অ্যাপ, যাতে নিজস্ব সার্ভার ও একটি MongoDB ডাটাবেস আছে। <strong>আপনি কোড আনেন, নিজের একটি ডাটাবেসের ঠিকানা দেন এবং Publish চাপেন।</strong> প্রায় এক মিনিট পরে অ্যাপ তার নিজস্ব ঠিকানায় অনলাইনে থাকে, পেজ ও সার্ভার একসঙ্গে, এবং এরপর আপনি এখানেই তা বদলান।</p>

<p class="mt-4">এই গাইড একটি উদাহরণ অনুসরণ করে: একটি টিমের টাস্ক বোর্ড।</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>যা লাগবে:</strong> একটি GitHub রিপোজিটরিতে আপনার অ্যাপের কোড (Emergent সেখানে সংরক্ষণ করে), এবং আপনার নিজের একটি MongoDB ডাটাবেস। MongoDB Atlas-এর একটি ফ্রি ডাটাবেসই যথেষ্ট।</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever নিজে যা করে</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>শনাক্ত করে যে অ্যাপটি Emergent দিয়ে তৈরি, তার ওয়েব অংশ ও সার্ভার অংশসহ।</li>
<li>সার্ভার অংশ আসলে কোন প্যাকেজ ব্যবহার করে তা খুঁজে বের করে এবং সেগুলোই ইনস্টল করে।</li>
<li>Emergent-এ যেভাবে চলত সেভাবে সার্ভার অংশ পেজের একই ঠিকানায় চালায়।</li>
<li>ডাটাবেসের নাম বেছে নেয়, এবং অ্যাপ যে সিক্রেট দিয়ে সাইন-ইন সই করে তা তৈরি করে।</li>
<li>কিছু বিল্ড করার আগে আপনার ডাটাবেসের ঠিকানা যাচাই করে।</li>
<li>অ্যাপ বিল্ড করে, HTTPS সহ ঠিকানা দেয় এবং অনলাইনে তোলে।</li>
<li>পাবলিশ করা অ্যাপকে জিজ্ঞেস করে তার সার্ভার অংশ চালু হয়েছে কি না এবং ডাটাবেস সাড়া দিচ্ছে কি না, এবং আপনাকে জানায়।</li>
</ul>

<p class="mt-4">শুরুর আগে <a href="/bn/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-এ Think4Ever-এর জন্য সাইন আপ করুন।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">কী সরে, আর কী থেকে যায়</h2>

<p class="mt-4">আপনার অ্যাপের কিছু অংশ কোডের সঙ্গে সরে। অন্যগুলো Emergent-এ থেকে যায়, এবং আপনি সেগুলোর বদলে নিজের কিছু বসান।</p>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">অ্যাপের কোড, ওয়েব অংশ ও সার্ভার অংশ</td>
<td class="py-3 px-4 text-gray-800">আপনার Think4Ever প্রজেক্টে। এখন থেকে এখানেই বদলান।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ডাটাবেস</td>
<td class="py-3 px-4 text-gray-800">আপনার নিজের একটি MongoDB ডাটাবেস। অ্যাপ যা লাগে তা সেখানে নিজেই সেটআপ করে।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent-এ থাকা রেকর্ড ও আপলোড করা ফাইল</td>
<td class="py-3 px-4 text-gray-800">সেগুলো সেখানেই থাকে: Emergent বাইরে থেকে তার ডাটাবেসে পৌঁছাতে দেয় না। নতুন ডাটাবেস খালি শুরু হয়।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent-এর AI কী</td>
<td class="py-3 px-4 text-gray-800">এটি শুধু Emergent-এর ভেতরে কাজ করে। আপনার অ্যাপ যে AI সার্ভিস ব্যবহার করে তার একটি নিজের কী দিন; উইন্ডো বলে কোনটি।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent-এর নিজস্ব পেজের মাধ্যমে সাইন-ইন</td>
<td class="py-3 px-4 text-gray-800">সেই পেজ Emergent-এর এবং সরানো হয় না। এখানকার এজেন্টকে বলুন নিজের সাইন-ইন যোগ করতে।</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 1: Emergent থেকে কোড বের করুন</h2>

<p class="mt-4">Emergent GitHub-এর মাধ্যমে পুরো প্রজেক্ট হস্তান্তর করে। এটি একবার করতে হয়।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Emergent-এ আপনার প্রজেক্ট খুলুন। মেসেজ বক্সের নিচের বাঁ দিকের <strong>+</strong> বোতাম চেপে <strong>Save to GitHub</strong> বেছে নিন।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Save to GitHub সহ Emergent-এর + মেনু" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Emergent-কে আপনার GitHub অ্যাকাউন্ট ব্যবহারের অনুমতি দিন, একটি রিপোজিটরি বেছে নিন বা তৈরি করুন এবং <strong>Save</strong> চাপুন।</li>
</ol>

<p class="mt-4">রিপোজিটরিটি এখন আপনার GitHub অ্যাকাউন্টে। ধাপ 3-এ এর ঠিকানা লাগবে। ফাইল পছন্দ করলে GitHub-এ রিপোজিটরি খুলে <strong>Code</strong>, তারপর <strong>Download ZIP</strong> বেছে নিন।</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> Emergent-এর পেইড প্ল্যানের অংশ। ফ্রি প্ল্যানে Emergent ফাইল দেখায় কিন্তু হস্তান্তর করে না।</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 2: একটি ডাটাবেস নিন</h2>

<p class="mt-4">Emergent-এর ভেতরে অ্যাপের ডাটাবেস Emergent রাখে। এখানে অ্যাপ আপনার নিজের একটি MongoDB ডাটাবেস ব্যবহার করে। আগে থেকে একটি থাকলে তার কানেকশন স্ট্রিং নিয়ে ধাপ 3-এ যান। না থাকলে একটি ফ্রি ডাটাবেস কয়েক মিনিটে হয়:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a>-এ একটি অ্যাকাউন্ট ও ক্লাস্টার তৈরি করে <strong>Free</strong> বেছে নিন। MongoDB Atlas আপনার জন্য একটি ডাটাবেস ইউজার তৈরি করে এবং তার পাসওয়ার্ড একবারই দেখায়: সেটি রেখে দিন।</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Network Access</strong> খুলে <strong>Add IP Address</strong> চাপুন, <code>0.0.0.0/0</code> লিখে <strong>Confirm</strong> চাপুন। আপনার অ্যাপ এমন হোস্টে চলে যার কোনো নির্দিষ্ট ঠিকানা নেই, তাই ডাটাবেসকে যেকোনো জায়গা থেকে কানেকশন নিতে হয়; ইউজার নেম ও পাসওয়ার্ডই একে সুরক্ষিত রাখে।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="MongoDB Atlas-এ 0.0.0.0/0 সহ Add IP Access List Entry" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>আপনার ক্লাস্টার খুলে <strong>Connect</strong> চাপুন, <strong>Drivers</strong> বেছে নিন এবং কানেকশন স্ট্রিং কপি করুন। <code>&lt;db_password&gt;</code>-এর জায়গায় ডাটাবেস ইউজারের পাসওয়ার্ড বসান।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Drivers কানেকশন স্ট্রিং দিয়ে ক্লাস্টারে সংযোগ" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 3: কোড Think4Ever-এ আনুন</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever-এ <strong>Create New Project</strong> চাপুন। প্রথম স্ক্রিনে <strong>Analyze existing code</strong> বেছে নিন।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Analyze existing code বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>কোড কোথা থেকে আসবে তা বেছে নিন: <strong>Public GitHub URL</strong>, ব্যক্তিগতের জন্য <strong>Connect a repository</strong>, অথবা <strong>Upload a ZIP</strong>।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="কোড কোথা থেকে আসবে বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>রিপোজিটরির ঠিকানা পেস্ট করুন, অথবা ZIP বেছে নিয়ে <strong>Import</strong> চাপুন। ইমপোর্টে কয়েক সেকেন্ড লাগে।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="প্রজেক্ট ZIP হিসেবে আপলোড করুন" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 4: পাবলিশ করুন</h2>

<p class="mt-4">কোড ঢোকার পর <strong>Publish App</strong> উইন্ডো নিজে থেকে খোলে। প্রথম লাইন বলে সে কী পেয়েছে: Emergent দিয়ে তৈরি, Python সার্ভারসহ একটি React অ্যাপ, MongoDB সহ। তার নিচে উইন্ডো বলে কী সঙ্গে আসে না। সে একটি জিনিসই চায়।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="কানেকশন স্ট্রিং দেওয়ার আগে Publish App উইন্ডো" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>ঠিকানা বেছে নিন। একটি নাম আগে থেকেই বসানো; ইচ্ছা হলে বদলান। ঘরের নিচের লাইন সঙ্গে সঙ্গে জানায় ঠিকানাটি খালি কি না।</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>ধাপ 2-এর কানেকশন স্ট্রিং <strong>MongoDB connection string</strong>-এ পেস্ট করুন। এটি সরাসরি যেখানে আপনার অ্যাপ চলে সেখানে যায়; Think4Ever এটি রাখে না।</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Publish</strong> চাপুন।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="কানেকশন স্ট্রিং দেওয়া Publish App উইন্ডো" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">কিছু বিল্ড করার আগে কানেকশন স্ট্রিং দেখে নেওয়া হয়। পাসওয়ার্ড প্লেসহোল্ডার এখনও থাকলে, বা এটি Emergent তার নিজের মেশিনের ভেতরে যে ঠিকানা ব্যবহার করত সেটি হলে, উইন্ডো সঙ্গে সঙ্গে তা জানায় এবং কিছুই পাবলিশ হয় না।</p>

<p class="mt-4">উইন্ডো প্রতিটি ধাপ দেখায়। প্রায় এক মিনিট লাগে। উইন্ডো বন্ধ করতে পারেন; পাবলিশিং চলতে থাকে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="পাবলিশিংয়ের অগ্রগতি: প্রস্তুতি, পড়া, পাঠানো, বিল্ড, অনলাইন" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 5: আপনার অ্যাপ অনলাইনে</h2>

<p class="mt-4">উইন্ডো ঠিকানা দেখায়। তার নিচে Think4Ever জানায় পাবলিশ করা অ্যাপকে জিজ্ঞেস করে সে কী পেয়েছে: সার্ভার অংশ সাড়া দেয়, তার ডাটাবেসও।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="অ্যাপ অনলাইনে এবং তার সার্ভার ও ডাটাবেস সাড়া দেয়" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ডাটাবেস সাড়া না দিলে একই জায়গা বলে কেন এবং কী বদলাতে হবে, প্রায়ই ধাপ 2-এর <strong>Network Access</strong>-এর রুল, অথবা কানেকশন স্ট্রিংয়ের পাসওয়ার্ড।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="নতুন ঠিকানায় টাস্ক বোর্ড" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">নতুন ঠিকানায় অ্যাপ।</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 6: অ্যাপ বদলান</h2>

<p class="mt-4"><strong>Dev Mode</strong> বোতাম চাপুন। অ্যাপের ফাইল ডানে, ডেভেলপার এজেন্টের চ্যাট বামে, আর পেজের ওপরে দেখা যায় অ্যাপ কোথায় অনলাইনে আছে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="ডেভেলপার এজেন্টের চ্যাট ও অ্যাপের ফাইলসহ Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Emergent-এ যেমন করতেন তেমনই নিজের ভাষায় পরিবর্তন চান। পরিবর্তনটি এবং তা অনলাইনে চান, দুটোই একই বার্তায় বলুন:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a priority to tasks: Low, Normal or High. Choose it when adding a task (Normal by default), save it with the task and show it next to the owner in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">এজেন্ট প্রথমে দেখায় সে কী করতে যাচ্ছে। <strong>Confirm &amp; Apply চাপার আগে কিছুই বদলায় না।</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="এজেন্টের প্ল্যান, Confirm & Apply সহ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">তারপর সে কোড বদলে লাইভ অ্যাপ হালনাগাদ করে। এই পরিবর্তন অ্যাপের দুটি অংশই ছুঁয়েছে: সার্ভার অংশ এখন প্রতিটি টাস্কের সঙ্গে অগ্রাধিকার রাখে, আর ওয়েব অংশ তা চায় ও দেখায়। এই উদাহরণে প্রায় দুই মিনিট লেগেছে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="এজেন্ট সার্ভার অংশ ও ওয়েব অংশের পরিবর্তন জানায়" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="নতুন অগ্রাধিকার ঘরসহ টাস্ক বোর্ড" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">পরিবর্তনসহ অ্যাপ, তার ঠিকানায়।</figcaption>
</figure>

<p class="mt-4">অনলাইনে তোলার কথা না বলে পরিবর্তন চাইলে এজেন্ট শুধু কোড বদলায়। পরে <strong>Update the app</strong> দিয়ে অনলাইনে তুলুন।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 7: অ্যাপ টেস্ট করুন</h2>

<p class="mt-4">একই চ্যাটে জিজ্ঞেস করুন:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with the title "Call the supplier", owner "Anna", any due date and priority High. Check that it appears in the list with its priority, then mark it done and check that it is counted under Done.</p>
</blockquote>

<p class="mt-4">টেস্টার এজেন্ট আপনার পাবলিশ করা অ্যাপ নিজস্ব ব্রাউজারে খোলে, মানুষের মতো ক্লিক করে দেখে এবং কী কাজ করে আর কী করে না তা জানায়। যে সমস্যা পায় তা একটি ইস্যু হিসেবে সংরক্ষিত হয়, যা আপনি ডেভেলপার এজেন্টকে দিতে পারেন।</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="টেস্টার এজেন্ট লাইভ অ্যাপে ক্লিক করে ফলাফল জানায়" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">কানেকশন স্ট্রিং আবার পেস্ট করে <strong>Publish</strong> চাপুন। ঠিকানা ও ডাটাবেসের নাম মনে রাখা হয়, তাই আপনার রেকর্ড সেখানেই আছে</td>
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
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Take the app offline? নিশ্চিতকরণ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">অ্যাপ আবার চালু করতে কানেকশন স্ট্রিং পেস্ট করে <strong>Publish</strong> চাপুন। Think4Ever কানেকশন স্ট্রিং রাখে না, তাই আরেকবার চায়; ঠিকানা মনে রাখা হয়।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="অ্যাপ অফলাইনে নেওয়ার পর Publish App" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 9: এখানে যা ভিন্নভাবে কাজ করে</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>আপনার অ্যাপের সার্ভার অংশ কাজ করে যতক্ষণ সে একটি অনুরোধের উত্তর দেয়। নিজস্ব টাইমারে চালানো কোনো জব, বা খোলা রাখা কোনো লাইভ কানেকশন এখানে চলে না; অ্যাপে এমন কিছু থাকলে পাবলিশের আগে উইন্ডো তা জানায়।</li>
<li>অ্যাপ তার সার্ভারের ডিস্কে যে ফাইল সংরক্ষণ করে তা এখানে অস্থায়ী। যে আপলোড থেকে যেতে হবে তার জন্য স্টোরেজ সার্ভিস লাগে; এজেন্ট একটি যোগ করতে পারে।</li>
<li>সার্ভার অংশ চালু হওয়ার সময় যে কী পড়ে তা উইন্ডোতে আলাদা ঘর হিসেবে দেখানো হয়। পাবলিশের আগে তা দিন: এটি ছাড়া সার্ভার অংশ চালু নাও হতে পারে, এবং উইন্ডো তখন কী-র নাম বলে।</li>
</ul>

<p class="mt-4">খুব ভারী লাইব্রেরি (মেশিন লার্নিং, ব্রাউজার) বহনকারী সার্ভার অংশ এখানে চালানোর জন্য খুব বড় হতে পারে। উইন্ডো সাইজসহ তা জানায়।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 10: প্রোডাকশনের জন্য আপনার অ্যাপ হার্ডেন করুন</h2>

<p class="mt-4">আপনার অ্যাপ অনলাইনে এবং টেস্ট করা হয়েছে। আসল ব্যবহারকারীদের ঠিকানা দেওয়ার আগে দেখুন কোড তাদের জন্য প্রস্তুত কি না। Emergent আপনাকে দ্রুত একটি কার্যকর অ্যাপ দিয়েছে; Production Hardening বলে এটি নিরাপদে ও নির্ভরযোগ্যভাবে চালাতে কী লাগবে।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Production Hardening কী করে</h3>

<p class="mt-4">এটি নয়টি স্তম্ভের একটি প্রোডাকশন-রেডিনেস চেকলিস্টের বিপরীতে আপনার কোড রিভিউ করে: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; এবং Privacy &amp; Compliance। আপনি তিনটি জিনিস ফেরত পান:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>একটি Production Readiness Score ও গ্রেড,</li>
<li>প্রতিটি চেকের রায়, আপনার কোডে পাওয়া প্রমাণসহ,</li>
<li>ফিক্স অনুরোধ, যা Think4Ever-এর ডেভেলপার এজেন্ট বা আপনার নিজের কোডিং এজেন্টকে দিতে পারেন।</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Production Hardening রিপোর্ট: রেডিনেস স্কোর, শনাক্ত টেকনোলজি ও Security স্তম্ভের প্রথম চেক" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">রিপোর্ট, তার স্তম্ভ ও চেক সম্পর্কে আরও পড়ুন <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening ডকুমেন্টেশনে</a>।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 রিভিউ শুরু করুন</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever অনবোর্ডিং স্ক্রিনে <strong>Production Hardening</strong> বেছে নিন।</li>
<li>আগে যে কোড সরিয়েছেন সেটিই ইমপোর্ট করুন: পাবলিক GitHub URL পেস্ট করুন (ব্রাঞ্চ বাছতে পারেন) অথবা ZIP আপলোড করুন। Emergent আপনার জন্য যে রিপোজিটরি তৈরি করেছে তা ব্যক্তিগত হলে GitHub থেকে ZIP হিসেবে (<strong>Code → Download ZIP</strong>) ডাউনলোড করে আপলোড করুন। ব্যক্তিগত রিপোজিটরি ZIP হিসেবেই ইমপোর্ট করতে হয়।</li>
<li>Think4Ever টেক স্ট্যাক শনাক্ত করে (এই অ্যাপের জন্য, Python সার্ভার ও MongoDB সহ একটি React ওয়েব অংশ) এবং কোড বিশ্লেষণ করে বিজনেস ফ্লো, রোল ও পারমিশন এবং ডেটা অবজেক্ট ম্যাপ করে। এই ম্যাপ তৈরি হলে রিভিউ শুরু হয়।</li>
<li>প্রতিটি স্তম্ভের জন্য একটি রিভিউয়ার এজেন্ট তার চেকগুলো ধরে কাজ করে, এবং আপনি স্তম্ভ ধরে ধরে অগ্রগতি দেখতে পারেন। উইন্ডো বন্ধ করতে পারেন; রিভিউ চলতে থাকে।</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">রিভিউয়াররা কী দেখে</h3>

<p class="mt-4">প্রতিটি রিভিউয়ার কনসেপ্ট সারাংশ, টেকনোলজি প্রোফাইল, ওয়ার্কস্পেস ফাইল ট্রি এবং ডিপেনডেন্সি ম্যানিফেস্ট, Dockerfile, CI কনফিগারেশন, README ও এন্ট্রি পয়েন্টের মতো মূল ফাইল পায়। সে আরও ফাইল চাইতে পারে, আটটি করে সর্বোচ্চ তিন দফা। <code>.env</code> ফাইলের মান শুধু ভেরিয়েবলের নামে পরিণত হয়, 400 KB-এর বড় ফাইল কখনও পড়া হয় না, এবং পুরো রিপোজিটরি কখনও মডেলকে পাঠানো হয় না।</p>

<p class="mt-4">রিভিউ শুধু আপনার Think4Ever ওয়ার্কস্পেসের কোডের কপিতে কাজ করে। এটি কখনও আপনার কম্পিউটার বা মূল রিপোজিটরির সঙ্গে যুক্ত হয় না। রান সারাংশ এবং প্রতিটি রায়, প্রমাণ ও সুপারিশসহ, আপনার প্রজেক্টের সঙ্গে সংরক্ষিত হয়।</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>আপনার সিক্রেট রিভিউয়ের বাইরে থাকে।</strong> আপনার MongoDB কানেকশন স্ট্রিং Think4Ever কখনও রাখে না, এবং <code>.env</code> ফাইলের যেকোনো কী মডেলকে কিছু পাঠানোর আগে শুধু নামে নামিয়ে আনা হয়।</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 রিপোর্ট পড়ুন</h3>

<p class="mt-4">প্রতিটি চেক চারটি স্ট্যাটাসের একটিতে শেষ হয়:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>স্ট্যাটাস</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>এর মানে</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">রিভিউয়ার চেক পূরণের প্রমাণ পেয়েছে।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">আংশিক পূরণ। একটি তীব্রতা বহন করে, যা বলে কত তাড়াতাড়ি সামলাতে হবে।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">পূরণ হয়নি। একটি তীব্রতা বহন করে (চেকের ডিফল্ট, যা রিভিউয়ার নির্দিষ্ট ফাইন্ডিংয়ের জন্য সমন্বয় করতে পারে)।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">চেকটি শনাক্ত স্ট্যাকে প্রযোজ্য নয়, তাই কোনো রিভিউয়ার চলার আগেই বাদ যায়। রায় ছাড়া শেষ হওয়া চেক এরর হিসেবে নথিভুক্ত হয় এবং এখানেও তালিকাভুক্ত থাকে।</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">প্রতিটি ফলাফল যুক্তি ব্যাখ্যা করে এবং যে ফাইল ও লাইন-পরিসরের ওপর ভিত্তি করে তা উদ্ধৃত করে, যাতে আপনি কোড খুলে সমস্যা নিজে দেখতে পারেন। চেকলিস্টের ওপরের ফিল্টার ব্যবহার করে শুধু failed, warning, passed বা not-applicable চেক দেখুন। <strong>Failed</strong> দিয়ে শুরু করুন।</p>

<p class="mt-4">রিপোর্টের হেডার রানের সারাংশ দেয়: স্কোর ও গ্রেড, প্রতিটি স্ট্যাটাসে সংখ্যা, সবচেয়ে জরুরি সমস্যার সহজ ভাষার সারাংশ, রান কখন শুরু হয়ে কত সময় লেগেছে, শনাক্ত স্ট্যাক, স্ক্যান করা ফাইলের সংখ্যা এবং ব্যবহৃত মডেল ও মডেল কলের সংখ্যা।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">স্কোর কীভাবে গণনা হয়</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">ফলাফল পূর্ণসংখ্যায় রাউন্ড করা হয়। Not-applicable চেক ও রায়হীন চেক বাদ যায়, তাই ছোট অ্যাপ নেই এমন ফিচারের জন্য শাস্তি পায় না। তীব্রতা স্কোর বদলায় না; এটি শুধু ঠিক করে কোন ক্রমে ঠিক করবেন। উদাহরণস্বরূপ, 25 passed, 6 warning ও 4 failed দেয় 100 × (25 + 3) ÷ 35 = 80।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 ফাইন্ডিং ঠিক করুন</h3>

<p class="mt-4">সব একবারে অথবা একটি করে ফাইন্ডিং ঠিক করতে পারেন:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> সব failed চেক এবং critical ও high তীব্রতার warning হস্তান্তর করে, একবারে সর্বোচ্চ 12টি।</li>
<li>যেকোনো ফলাফলের পাশের <strong>Fix this check</strong> শুধু সেই একটি ফাইন্ডিং হস্তান্তর করে।</li>
</ul>

<p class="mt-4">যেভাবেই হোক, এরপর আপনি বেছে নেন কে ঠিক করবে।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">বিকল্প 1: Think4Ever-এর ডেভেলপার এজেন্ট</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>এজেন্ট প্রমাণ হিসেবে উদ্ধৃত ফাইলগুলো পড়ে।</li>
<li>কিছু বদলানোর আগে সে একটি প্ল্যান দেখায়: সে যে প্রতিটি ফাইল তৈরি, আপডেট বা মুছবে, প্রতিটি পরিবর্তন কী করে এবং কোন চেকগুলো তা ঠিক করে।</li>
<li>এগোতে <strong>Confirm &amp; Apply</strong> চাপুন, প্ল্যান বাতিল করতে <strong>Reject</strong>। আপনি নিশ্চিত না করা পর্যন্ত কিছুই বদলায় না।</li>
</ol>

<p class="mt-4">এই বিকল্প প্ল্যাটফর্ম ক্রেডিট ব্যবহার করে। এজেন্ট সরাসরি আপনার Think4Ever ওয়ার্কস্পেসের ফাইলে লেখে এবং পরে প্রজেক্টের বিদ্যমান টেস্ট বা লিন্ট থাকলে চালায়। এটি পুল রিকোয়েস্ট খোলে না বা আপনার হয়ে কমিট করে না; Version Control উইন্ডো (GitHub, GitLab বা Bitbucket) থেকে কমিট ও পুশ করুন। তারপর <strong>Publish App</strong> উইন্ডোতে <strong>Update the app</strong> চাপুন (বা এজেন্টকে পরিবর্তন অনলাইনে তুলতে বলুন) যাতে ফিক্স আপনার লাইভ ঠিকানায় পৌঁছায়।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">বিকল্প 2: আপনার নিজের কোডিং এজেন্ট (MCP)</h3>

<p class="mt-4">ফিক্স অনুরোধ Claude Code, Cursor বা Codex-এ কপি করুন। এতে আছে ফাইন্ডিং, প্রমাণ, সুপারিশকৃত ফিক্স এবং পূর্ণ ফলাফল ও গ্রেডিং রুল আনতে আপনার টুল যে thinkMCP কল ব্যবহার করতে পারে। আপনার টুল নিজের সাবস্ক্রিপশনে আপনার কোডের লোকাল কপি এডিট করে, তাই Think4Ever ক্রেডিট লাগে না।</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>গুরুত্বপূর্ণ:</strong> রিভিউ সবসময় আপনার Think4Ever ওয়ার্কস্পেসের কোডের কপি অডিট করে। লোকালি ঠিক করলে রিভিউ আবার চালানোর আগে কোড আবার ইমপোর্ট করুন বা files API দিয়ে ফেরত লিখুন। নইলে পরের রান পুরোনো কোডের গ্রেড দেবে।</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 যাচাই করুন ও হার্ডেনড রাখুন</h3>

<p class="mt-4">আলাদা কোনো যাচাই ধাপ নেই: পরের রিভিউই যাচাই। প্রতি দফা ফিক্সের পর এবং প্রতিটি রিলিজের আগে <strong>Run again</strong> চাপুন। এটি রিগ্রেশন ধরে, যেমন কোডে ফিরে আসা সিক্রেট বা সরে যাওয়া অথরাইজেশন চেক। আগের রান রিভিউ ইতিহাসে থাকে যাতে সময়ের সঙ্গে স্কোর তুলনা করতে পারেন, এবং <strong>PDF</strong> যেকোনো রিপোর্ট আপনার টিম বা গ্রাহকের সঙ্গে শেয়ারের জন্য এক্সপোর্ট করে।</p>

<p class="mt-4">Production Hardening কোড পড়ে কিন্তু অ্যাপ বিল্ড, চালানো বা টেস্ট করে না। দুটি জিনিস একে পরিপূরক করে:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>টেস্টার এজেন্ট (দেখুন অ্যাপ টেস্ট করুন) ফিক্স পাবলিশের পর লাইভ অ্যাপ পরীক্ষা করে।</li>
<li>বড় রিলিজের আগে একটি পেনিট্রেশন টেস্ট, কারণ পেন টেস্ট চলমান অ্যাপ্লিকেশনে আক্রমণ করে, যা স্ট্যাটিক রিভিউ পারে না।</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Emergent অ্যাপে কী ভালো করে দেখবেন</h3>

<p class="mt-4">রিপোর্ট পড়ার সময় এই সরানোর কিছু অংশে বাড়তি মনোযোগ দেওয়া দরকার:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ডাটাবেস।</strong> আপনার MongoDB নেটওয়ার্ক রুল <code>0.0.0.0/0</code>-এ খোলা, তাই ডাটাবেসের ইউজারনেম ও পাসওয়ার্ডই একে সুরক্ষিত রাখে। কানেকশন স্ট্রিং বা ক্রেডেনশিয়াল কীভাবে সামলানো হয় সে সম্পর্কিত যেকোনো ফাইন্ডিংকে জরুরি ধরুন।</li>
<li><strong>সাইন-ইন।</strong> Emergent-এর সাইন-ইন পেজ আপনার অ্যাপের সঙ্গে সরেনি। ডেভেলপার এজেন্টকে নিজের সাইন-ইন যোগ করতে বলে থাকলে Security ফাইন্ডিং দেখাবে রুট ও ডেটা আসলে তা দিয়ে সুরক্ষিত কি না।</li>
<li><strong>আপলোড ও ব্যাকগ্রাউন্ড কাজ।</strong> সার্ভারের ডিস্কে সংরক্ষিত ফাইল অস্থায়ী, এবং টাইমার-ভিত্তিক জব চলে না (ধাপ 9)। এসব ক্ষেত্রে Reliability ও Data ফাইন্ডিংয়ের মানে সাধারণত একটি স্টোরেজ সার্ভিস যোগ করা বা কাজ সরানো।</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">জেনে রাখুন</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>এটি আপনার প্ল্যাটফর্মের নিজস্ব সিকিউরিটি স্ক্যানের বিকল্প নয়। সেটি ব্যবহার চালিয়ে যান; Production Hardening বাকি আটটি স্তম্ভ যোগ করে এবং যেকোনো উৎসের কোডে কাজ করে।</li>
<li>রিপোর্টটি SOC 2 সার্টিফিকেশন নয়। এটি কী যাচাই হয়েছে ও কী পাওয়া গেছে তার প্রমাণ। SOC 2 একজন স্বাধীন অডিটরের প্রত্যয়ন। SEC-03, SEC-09, PRIV-01 ও PRIV-02 চেক সেই নিয়ন্ত্রণগুলো কভার করে যা SOC 2 ও GDPR রিভিউ পরীক্ষা করে।</li>
<li>স্বয়ংক্রিয় করুন। <code>agents:submit</code> স্কোপের একটি অ্যাক্সেস টোকেন দিয়ে <code>POST /v1/projects/{id}/hardening/run</code> ব্যবহার করে রান শুরু করুন (রিভিউ পড়তে <code>projects:read</code> লাগে)। টোকেন নির্দিষ্ট প্রজেক্টে সীমিত করা যায়। <code>include_instructions</code> সহ <code>get_hardening_checklist</code> API বা MCP-র মাধ্যমে চেকলিস্ট ও গ্রেডিং রুল ফেরত দেয়।</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">টিপস ও FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ফ্রি প্ল্যানে কি আমার Emergent অ্যাপ সরানো যায়?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent-এর <strong>Save to GitHub</strong> তার পেইড প্ল্যানের অংশ। ফ্রি প্ল্যানে Emergent ফাইল দেখায় কিন্তু হস্তান্তর করে না, তাই GitHub দিয়ে কোড বের করা যায় না।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার রেকর্ড ও আপলোড করা ফাইল কি সঙ্গে আসবে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। Emergent বাইরে থেকে তার ডাটাবেসে পৌঁছাতে দেয় না, তাই রেকর্ড ও আপলোড করা ফাইল সেখানেই থাকে। নতুন MongoDB ডাটাবেস খালি শুরু হয়, এবং অ্যাপ যা লাগে তা সেখানে নিজেই সেটআপ করে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ডাটাবেস কেন 0.0.0.0/0 থেকে কানেকশন নেয়?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>আপনার অ্যাপ এমন হোস্টে চলে যার কোনো নির্দিষ্ট ঠিকানা নেই, তাই ডাটাবেসকে যেকোনো জায়গা থেকে কানেকশন নিতে হয়। ডাটাবেস ইউজার নেম ও পাসওয়ার্ডই একে সুরক্ষিত রাখে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever কি আমার কানেকশন স্ট্রিং রাখে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। এটি সরাসরি যেখানে আপনার অ্যাপ চলে সেখানে যায়। সেজন্যই বন্ধের পর অ্যাপ চালু করার সময় Think4Ever আবার তা চায়।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার সাইন-ইন Emergent থেকে আসত। এখন কী করব?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent-এর সাইন-ইন পেজ Emergent-এর এবং সরানো হয় না। Think4Ever-এর ডেভেলপার এজেন্টকে নিজের সাইন-ইন যোগ করতে বলুন।</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>অ্যাপ আনতে প্রস্তুত?</strong> <a href="/bn/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-এ বিনামূল্যে শুরু করুন, <strong>Analyze existing code</strong> বেছে নিন এবং আপনার Emergent প্রজেক্ট নিয়ে আসুন।</p>
<p class="mt-6"><a href="/compare/ai-app-builders/" class="text-blue-600 hover:underline">অন্যান্য AI অ্যাপ বিল্ডারের সঙ্গে Think4Ever তুলনা করুন</a></p>
</section>
