---
title: "কীভাবে: আপনার Rocket.new অ্যাপ Think4Ever-এ সরাবেন"
seoTitle: 'Rocket.new বন্ধ হচ্ছে: অ্যাপ Think4Ever-এ সরান'
date: '2026-12-03'
description: "Rocket.new 2026 সালের 31 ডিসেম্বর বন্ধ হচ্ছে। আপনার Rocket.new কোড এক্সপোর্ট করুন, HTTPS সহ Think4Ever-এ পাবলিশ করুন, আপনার Supabase ডেটা রাখুন, তারপর অ্যাপ বদলান, টেস্ট করুন ও চালান।"
seoDescription: 'Rocket.new 31 ডিসেম্বর 2026-এ বন্ধ হচ্ছে। কোড এক্সপোর্ট করুন, HTTPS সহ Think4Ever-এ পাবলিশ করুন, Supabase ডেটা রাখুন, তারপর অ্যাপ বদলান ও চালান।'
author: 'Sunil'
category: "মাইগ্রেশন"
readTime: "10 মিনিটের পড়া"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ওভারভিউ</h2>

<p class="mt-4">Rocket.new 2026 সালের 31 ডিসেম্বর বন্ধ হচ্ছে। তারা ব্যবহারকারীদের ওই তারিখের আগে কোড ও ডেটা ডাউনলোড করে নিতে বলেছে এবং নতুন প্ল্যান বিক্রি বন্ধ করেছে (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>)। 31 ডিসেম্বরের পরে আপনার অ্যাপ Rocket-এ অনলাইন থাকবে, এমন ভরসা করবেন না। Rocket-এ অ্যাপ বানিয়ে থাকলে তার আগেই একটি নতুন ঠিকানা দরকার।</p>

<p class="mt-4">Think4Ever আপনার কাছে থাকা কোড নিয়ে তা আবার অনলাইনে তোলে, সাধারণত এক থেকে দুই মিনিটে। কিছুই নতুন করে তৈরি হয় না: <strong>আপনি কোড আনেন, Publish চাপেন, এবং আপনার অ্যাপ নতুন ঠিকানায় HTTPS সহ চলে</strong>। অ্যাপ ডেটা Supabase-এ রাখলে তা আপনার নিজের Supabase প্রজেক্টেই থাকে এবং একই ডেটা নিয়ে কাজ করে।</p>

<p class="mt-4">অ্যাপ অনলাইনে এলে আপনি সহজ ভাষায় বলে বলে তা তৈরি করে যেতে পারেন। ডেভেলপার এজেন্ট কোড বদলে লাইভ অ্যাপ হালনাগাদ করে, টেস্টার এজেন্ট একজন দর্শকের মতো তা যাচাই করে, এবং Think4Ever আপনার কোডকে একটি <strong>জীবন্ত ব্লুপ্রিন্টে</strong> রূপান্তর করতে পারে: আপনার অ্যাপের প্রতিটি স্ক্রিন, বিজনেস ফ্লো, রুল ও ডেটা অবজেক্টের ম্যাপ।</p>

<p class="mt-4">এই গাইডে তিনটি পথ আছে। আপনার অ্যাপের জন্য মানানসইটি বেছে নিন:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>পথ 1: আপনার Rocket অ্যাপে ডাটাবেস নেই।</strong> একটি সাইট, স্টোরফ্রন্ট বা ল্যান্ডিং পেজ। আপনি কোড আনেন ও Publish চাপেন। যুক্ত করার মতো কোনো অ্যাকাউন্ট নেই, দেওয়ার মতো কিছুও নেই।</li>
<li><strong>পথ 2: আপনার Rocket অ্যাপ Supabase ডাটাবেস ব্যবহার করে।</strong> আপনি কোড আনেন, এক ক্লিকে আপনার Supabase অ্যাকাউন্ট যুক্ত করেন এবং Publish চাপেন। আপনার ডেটা সরে না।</li>
<li><strong>পথ 3: আনার মতো কোড নেই, অথবা আপনি নতুন করে শুরু করতে চান।</strong> অ্যাপটি নিজের ভাষায় বর্ণনা করুন। Think4Ever তা ডিজাইন করে, Next.js ও Supabase-এ তৈরি করে এবং অনলাইনে তোলে।</li>
</ul>

<p class="mt-4">তিনটি পথই একই জায়গায় শেষ হয়: একটি অনলাইন অ্যাপ, যা আপনি এক উইন্ডো থেকে বদলাতে, টেস্ট করতে, বন্ধ ও চালু করতে পারেন। সেই অংশ তিন পথের পরে একবারই বর্ণিত।</p>

<p class="mt-4"><strong>শেষ সপ্তাহের জন্য অপেক্ষা করবেন না।</strong> পরে সরালেও এখনই Rocket থেকে আপনার কোড এক্সপোর্ট করুন। Think4Ever Rocket-এর সঙ্গে যুক্ত নয়; Rocket-এ যারা অ্যাপ বানিয়েছেন তাদের অ্যাপ চালু রাখতে সাহায্য করতে আমরা এই গাইড লিখেছি।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">শুরুর আগে: Rocket থেকে আপনার কোড বের করুন</h2>

<p class="mt-4">Think4Ever আপনার অ্যাপের কোড দুই রূপের যেকোনোটিতে ইমপোর্ট করে:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>একটি ZIP</strong>, আপনার Rocket প্রজেক্ট থেকে ডাউনলোড করা।</li>
<li><strong>একটি GitHub রিপোজিটরি</strong>, Rocket-এ GitHub sync চালু করে থাকলে। পাবলিক বা ব্যক্তিগত, দুটোই চলে।</li>
</ul>

<p class="mt-4">31 ডিসেম্বরের আগে এর যেকোনো একটি ব্যবহার করুন। পারলে GitHub sync ব্যবহার করুন: Rocket-এর ZIP-এ ডাটাবেস সেটআপের কিছু অংশ বাদ পড়তে পারে, এবং আপলোড করা ফাইল অবশ্যই .zip হতে হবে। কিছু বাদ পড়লে Think4Ever কী তা জানায় এবং ঠিক করা গেলে কীভাবে তা বলে। Rocket-এ কোড ডাউনলোড ও GitHub sync পেইড প্ল্যানের ফিচার। Rocket-এর ফ্রি প্ল্যানে থেকে এক্সপোর্ট করতে না পারলে <strong>পথ 3</strong> অনুসরণ করে বরং আপনার অ্যাপ বর্ণনা করুন।</p>

<p class="mt-4">অ্যাপ Supabase ব্যবহার করলে ডাটাবেস থেকে আপনাকে কিছু এক্সপোর্ট করতে হয় না। ডাটাবেস, আপনার ব্যবহারকারী ও ফাইল ইতিমধ্যে আপনার নিজের Supabase প্রজেক্টে আছে, এবং অ্যাপ Think4Ever থেকে আবার তার সঙ্গে যুক্ত হয়।</p>

<p class="mt-4">তারপর <a href="/bn/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-এ Think4Ever-এর জন্য সাইন আপ করুন। ফ্রি প্ল্যান, Think Free, কোনো প্ল্যাটফর্ম ফি নেই এবং এতে 500 ক্রেডিট আছে। আপনার রাখা প্রতিটি প্রকল্প প্রতি মাসে ৯০ ক্রেডিট ব্যবহার করে। Think Free-তে একটি প্রকল্প বিনা খরচে অন্তর্ভুক্ত।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">পথ 1: ডাটাবেসহীন Rocket অ্যাপ</h2>

<p class="mt-4">যে অ্যাপ সার্ভারে কোনো ডেটা রাখে না তার জন্য: একটি সাইট, স্টোরফ্রন্ট, ল্যান্ডিং পেজ। এই উদাহরণে একটি কেক শপের সাইট সরানো হয়েছে। ইমপোর্ট থেকে অনলাইন পর্যন্ত কয়েক মিনিট লাগে, এবং যুক্ত করার মতো কোনো অ্যাকাউন্ট নেই।</p>

<p class="mt-4"><strong>Think4Ever নিজে যা করে:</strong> Rocket-এর এক্সপোর্ট শনাক্ত করে, একটি ঠিকানা প্রস্তাব করে ও তা খালি কি না যাচাই করে, অ্যাপ বিল্ড করে, HTTPS সহ ঠিকানা দেয় এবং অনলাইনে তোলে।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 1: কোড আনুন</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Analyze existing code বেছে নিন।</strong> <strong>Create New Project</strong> চাপুন। প্রথম স্ক্রিনে <strong>Analyze existing code</strong> বেছে নিন।</li>
<li><strong>কোড কোথা থেকে আসবে বেছে নিন:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, অথবা ব্যক্তিগতের জন্য <strong>Connect a repository</strong>।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="কোড কোথা থেকে আসবে বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>রিপোজিটরির ঠিকানা পেস্ট করুন, অথবা ZIP বেছে নিয়ে Import চাপুন।</strong> ইমপোর্টে কয়েক সেকেন্ড লাগে।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="রিপোজিটরি বা ZIP ইমপোর্ট করুন" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 2: পাবলিশ করুন</h3>

<p class="mt-4">কোড ঢোকার পর <strong>Publish App</strong> উইন্ডো নিজে থেকে খোলে। সে আগেই জানে কী পেয়েছে: Rocket থেকে আসা একটি Next.js অ্যাপ। ঠিকানার একটি নাম বসানো আছে; ইচ্ছা হলে বদলান। ঘরের নিচের লাইন সঙ্গে সঙ্গে জানায় ঠিকানাটি খালি কি না।</p>

<p class="mt-4"><strong>Other settings</strong> আপনার অ্যাপ যেসব সার্ভিস ব্যবহার করতে পারে তাদের কী-র জন্য, যেমন অ্যানালিটিক্স। অ্যাপ ব্যবহার না করলে ঘর খালি রাখুন। <strong>Publish</strong> চাপুন।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="ঠিকানার নামসহ Publish App উইন্ডো" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">উইন্ডো প্রতিটি ধাপ দেখায়। এক থেকে দুই মিনিট লাগে। উইন্ডো বন্ধ করতে পারেন; পাবলিশিং চলতে থাকে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="পাবলিশিংয়ের অগ্রগতি, ধাপে ধাপে" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 3: আপনার অ্যাপ অনলাইনে</h3>

<p class="mt-4">উইন্ডো ঠিকানা দেখায়। <strong>Open</strong> অ্যাপ খোলে, <strong>Copy</strong> ঠিকানা কপি করে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="অ্যাপ অনলাইনে" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="নতুন ঠিকানায় কেক শপ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Rocket থেকে সরানো কেক শপ, নতুন ঠিকানায়।</figcaption>
</figure>

<p class="mt-4">আপনার অ্যাপ সরানো হয়েছে। এটি বদলাতে, টেস্ট করতে বা বন্ধ ও চালু করতে নিচের <strong>সরানোর পর</strong> অংশে যান। পরে অ্যাপকে ডেটা সংরক্ষণ করতে হলে, যেমন একটি কন্টাক্ট ফর্মের জন্য, ডেভেলপার এজেন্টকে বলুন: সে Supabase প্রস্তাব করবে, এবং তারপর থেকে অ্যাপ পথ 2-এর মতো কাজ করে।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">পথ 2: Supabase ডাটাবেসসহ Rocket অ্যাপ</h2>

<p class="mt-4">যে Rocket অ্যাপ তার ডেটা Supabase-এ রাখে তার জন্য। এটি নতুন ঠিকানা থেকে একই ডেটা নিয়ে কাজ চালিয়ে যায়। এই উদাহরণে একটি টাস্ক ম্যানেজার সরানো হয়েছে।</p>

<p class="mt-4"><strong>আপনার ডেটা সরে না।</strong> আপনার ডাটাবেস, ব্যবহারকারী ও ফাইল আপনার নিজের Supabase প্রজেক্টেই থাকে। সরানোয় এর কিছুই বদলায় না।</p>

<p class="mt-4"><strong>Think4Ever নিজে যা করে:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Rocket-এর এক্সপোর্ট এবং অ্যাপের কী লাগে তা শনাক্ত করে।</li>
<li>আপনার Supabase প্রজেক্টের ঠিকানা ও কী বসায়। কপি করার কিছু নেই, চালানোর মতো SQL-ও নেই।</li>
<li>সেখানে থাকা টেবিল ও ডেটা যেমন আছে তেমনই রাখে।</li>
<li>অ্যাপ বিল্ড করে, HTTPS সহ ঠিকানা দেয় এবং অনলাইনে তোলে।</li>
<li>পরে কোনো পরিবর্তনে নতুন টেবিল বা কলাম লাগলে হালনাগাদের সময় আপনার Supabase প্রজেক্টে তা যোগ করে।</li>
</ul>

<p class="mt-4"><strong>যা লাগবে:</strong> আপনার অ্যাপের কোড (Rocket-এর ZIP, বা তার GitHub রিপোজিটরি) এবং আপনার অ্যাপ যে Supabase অ্যাকাউন্ট ইতিমধ্যে ব্যবহার করে সেটি। Supabase-এ আপনাকে একবার সাইন ইন করতে হয়।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 1: কোড আনুন</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Create New Project</strong> চাপুন। প্রথম স্ক্রিনে <strong>Analyze existing code</strong> বেছে নিন।</li>
<li>কোড কোথা থেকে আসবে বেছে নিন: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, অথবা ব্যক্তিগতের জন্য <strong>Connect a repository</strong>।</li>
<li>ফাইল বেছে নিয়ে <strong>Import</strong> চাপুন। ইমপোর্টে কয়েক সেকেন্ড লাগে।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="অ্যাপের কোড ইমপোর্ট করুন" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 2: Supabase যুক্ত করুন ও পাবলিশ করুন</h3>

<p class="mt-4">কোড ঢোকার পর <strong>Publish App</strong> উইন্ডো নিজে থেকে খোলে। প্রথম লাইন বলে সে কী পেয়েছে: Rocket থেকে আসা, Supabase সহ একটি Next.js অ্যাপ।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>ঠিকানা বেছে নিন।</strong> একটি নাম আগে থেকেই বসানো; ইচ্ছা হলে বদলান। ঘরের নিচের লাইন সঙ্গে সঙ্গে জানায় ঠিকানাটি খালি কি না।</li>
<li><strong>Connect Supabase চাপুন।</strong> একটি Supabase উইন্ডো খোলে। চাইলে সাইন ইন করুন, আপনার অর্গানাইজেশন বেছে <strong>Authorize</strong> চাপুন। উইন্ডো নিজে থেকে বন্ধ হয়।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Publish App উইন্ডো থেকে Supabase যুক্ত করুন" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">যে অর্গানাইজেশনে আপনার অ্যাপের প্রজেক্ট আছে সেটি বেছে নিন। Supabase একবারে একটি অর্গানাইজেশনের অ্যাক্সেস দেয়। অন্যটি বেছে ফেললে উইন্ডো তা বলে এবং <strong>Connect again</strong> দেয়।</p>

<p class="mt-4">উইন্ডো এখন আপনার Supabase প্রজেক্ট দেখায়। এর ঠিকানা ও কী আপনার জন্য বসানো, এবং অ্যাপের টেবিল জায়গামতো পাওয়া গেছে। অর্গানাইজেশনে একাধিক Supabase প্রজেক্ট থাকলে এই অ্যাপ যেটি ব্যবহার করে সেটি বেছে নিন।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase প্রজেক্ট যুক্ত, টেবিল পাওয়া গেছে" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> আপনার অ্যাপ অন্য যেসব সার্ভিস ব্যবহার করতে পারে তাদের কী-র জন্য। অ্যাপ ব্যবহার না করলে ঘর খালি রাখুন।</li>
<li><strong>Publish চাপুন।</strong> উইন্ডো প্রতিটি ধাপ দেখায়। এক থেকে দুই মিনিট লাগে। উইন্ডো বন্ধ করতে পারেন; পাবলিশিং চলতে থাকে।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Supabase সহ অ্যাপ পাবলিশ করা হচ্ছে" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 3: আপনার অ্যাপ অনলাইনে</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="টাস্ক ম্যানেজার অনলাইনে" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="নতুন ঠিকানায় টাস্ক ম্যানেজার" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">আগের ডেটাসহ টাস্ক ম্যানেজার, নতুন ঠিকানায়।</figcaption>
</figure>

<p class="mt-4">Supabase আপনি একবারই যুক্ত করেন। পরের অ্যাপ আনলে শুধু জিজ্ঞেস করে কোন Supabase প্রজেক্ট ব্যবহার করবে।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">পথ 3: বর্ণনা থেকে নতুন করে শুরু</h2>

<p class="mt-4">যে Rocket ব্যবহারকারীর এক্সপোর্ট করার মতো কোড নেই, বা যিনি অ্যাপ পরিষ্কারভাবে নতুন করে বানাতে চান, তাঁর জন্য। আপনি অ্যাপ বর্ণনা করেন; Think4Ever তা ডিজাইন করে, Next.js ও Supabase-এ লেখে, ডাটাবেস সেটআপ করে এবং অনলাইনে তোলে। এই উদাহরণ একটি কোম্পানির ওয়ার্কশপ ডের সাইন-আপ পেজ।</p>

<p class="mt-4"><strong>যা লাগবে:</strong> একটি Supabase অ্যাকাউন্ট, তাতে একটি প্রজেক্টসহ। ফ্রি হলেই চলবে। এতে আপনাকে একবার সাইন ইন করতে হয়; সেখান থেকে কিছু কপি করার নেই, চালানোর মতো SQL-ও নেই।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 1: অ্যাপ বর্ণনা করুন</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Create New Project</strong> চাপুন। প্রথম স্ক্রিনে <strong>Design from intent</strong> বেছে নিন।</li>
<li>অ্যাপ কী করবে তা নিজের ভাষায় লিখুন। Rocket অ্যাপ নতুন করে বানালে বর্ণনা করুন সে কী করে: তার পেজ, দর্শকেরা কী করতে পারে এবং সে কী সংরক্ষণ করে।</li>
<li><strong>Where the app will run</strong>-এর নিচে <strong>Next.js + Supabase</strong> বেছে <strong>Continue</strong> চাপুন।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="অ্যাপ বর্ণনা করুন ও কোথায় চলবে বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">এই উদাহরণে ব্যবহৃত বর্ণনা:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>A sign-up app for a company workshop day. A visitor opens the page, sees the event (its name, date and place) and signs up with a form: name, email, which session they join (morning, afternoon or both) and a short note. Under the form everybody sees the list of sign-ups, newest first. A second page, Summary, shows how many people join each session and the total number of sign-ups. Nobody signs in.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 2: কয়েকটি প্রশ্নের উত্তর দিন</h3>

<p class="mt-4">সহকারী বর্ণনা পড়ে এবং যা অনির্দিষ্ট রেখেছেন তা জিজ্ঞেস করে। একটি উত্তর বেছে নিন, নিজের উত্তর যোগ করুন, অথবা <strong>Let AI decide</strong> টিক দিন। <strong>Submit Answers</strong> চাপুন।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="সহকারীর প্রশ্ন" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">তারপর সে যে রিকোয়ারমেন্ট থেকে বানাবে তা দেখায়। যা চান না তার টিক তুলে <strong>Approve &amp; Build</strong> চাপুন।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 3: ব্লুপ্রিন্ট ও স্ক্রিন ডিজাইন</h3>

<p class="mt-4">Think4Ever অ্যাপের ব্লুপ্রিন্ট তৈরি করে: তার স্ক্রিন, বিজনেস ফ্লো, ডেটা, রোল ও রুল। এটি তৈরি হওয়া দেখতে পারেন; এই উদাহরণে তিন মিনিটেরও কম লেগেছে। প্রতিটি স্ক্রিন একটি কার্ড, তার লেখা, ঘর ও বোতামসহ।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="অ্যাপের ব্লুপ্রিন্ট" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>UI Designs</strong> ট্যাব খুলে <strong>Build UI screens</strong> চাপুন।</li>
<li>একটি থিম বেছে <strong>Create Design</strong> চাপুন। স্ক্রিনগুলো শেষ হওয়ার সঙ্গে সঙ্গে ট্যাবে দেখা দেয়।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="UI Designs ট্যাবে স্ক্রিন ডিজাইন" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> সেগুলোকে একটি অ্যাপ হিসেবে খোলে যাতে ডেস্কটপ, ট্যাবলেট বা ফোনে ক্লিক করে দেখতে পারেন।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 4: অ্যাপ তৈরি করুন</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Dev Mode</strong> বোতাম চাপুন।</li>
<li><strong>What's next?</strong> উইন্ডোতে <strong>Develop the app</strong> চেপে <strong>Think4Ever Agents</strong> বেছে নিন। Think MCP Server-এর মাধ্যমে ডিজাইন Claude Code, Cursor বা Codex-কেও দিতে পারেন।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="অ্যাপ কীভাবে তৈরি হবে বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Draft plan</strong> চাপুন। প্ল্যান দেখে নিয়ে <strong>Confirm and run</strong> চাপুন।</li>
</ol>

<p class="mt-4">এজেন্টরা ব্লুপ্রিন্ট ও ডিজাইন থেকে ধাপে ধাপে পুরো অ্যাপ লেখে। এই উদাহরণে আট মিনিট লেগেছে।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ধাপ 5: পাবলিশ করুন</h3>

<p class="mt-4">অ্যাপ তৈরি হলে <strong>Publish App</strong> উইন্ডো নিজে থেকে খোলে। সে আপনার কাছে দুটি জিনিস চায়: অ্যাপের ঠিকানা এবং আপনার Supabase প্রজেক্ট। পথ 2-এর মতো <strong>Connect Supabase</strong> চাপুন, সাইন ইন করুন, অর্গানাইজেশন বেছে <strong>Authorize</strong> চাপুন।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Supabase সহ Publish App উইন্ডো" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Publish</strong> চাপুন। Think4Ever আপনার Supabase প্রজেক্টে অ্যাপের টেবিল তৈরি করে, অ্যাপ বিল্ড করে এবং অনলাইনে তোলে। এক থেকে দুই মিনিট লাগে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="নিজের ঠিকানায় ওয়ার্কশপ সাইন-আপ অ্যাপ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">নিজের ঠিকানায় ওয়ার্কশপ সাইন-আপ অ্যাপ। দর্শকেরা ফর্মে যা পাঠায় তা আপনার Supabase প্রজেক্টে সংরক্ষিত হয়।</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">সরানোর পর: আপনার অ্যাপ বদলান, টেস্ট করুন ও চালান</h2>

<p class="mt-4">এখান থেকে প্রতিটি অ্যাপ একইভাবে কাজ করে, যে পথেই আসুক না কেন।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">অ্যাপ বদলান</h3>

<p class="mt-4"><strong>Dev Mode</strong> বোতাম চাপুন। অ্যাপের ফাইল ডানে, ডেভেলপার এজেন্টের চ্যাট বামে, আর পেজের ওপরে দেখা যায় অ্যাপ কোথায় অনলাইনে আছে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="ডেভেলপার এজেন্ট চ্যাটসহ Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">নিজের ভাষায় পরিবর্তন চান। পরিবর্তনটি এবং তা অনলাইনে চান, দুটোই একই বার্তায় বলুন:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional due date to tasks: a date field labelled "Due date" in the form for a new task, saved with the task, and shown next to the task in the list. Then update the live app.</p>
</blockquote>

<p class="mt-4">এজেন্ট প্রথমে দেখায় সে কী করতে যাচ্ছে। <strong>Confirm &amp; Apply চাপার আগে কিছুই বদলায় না।</strong> তারপর সে কোড বদলে লাইভ অ্যাপ হালনাগাদ করে। একটি ছোট পরিবর্তন সাধারণত প্রায় দুই মিনিটে অনলাইনে আসে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="ডেভেলপার এজেন্ট প্রয়োগের আগে পরিবর্তন দেখায়" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">কোনো পরিবর্তনে ডাটাবেসে নতুন কলাম লাগলে হালনাগাদের সময় Think4Ever আপনার Supabase প্রজেক্টে তা যোগ করে। আপনাকে হাতে কিছু চালাতে হয় না। আপনার অ্যাপে আগে থেকে থাকা টেবিল ও ডেটা হালনাগাদে কখনও ছোঁয়া হয় না, এবং ডেটা মুছবে এমন পরিবর্তন আগে আপনাকে দেখানো হয় এবং আপনি হ্যাঁ বললে তবেই চলে।</p>

<p class="mt-4">অনলাইনে তোলার কথা না বলে পরিবর্তন চাইলে এজেন্ট শুধু কোড বদলায়। পরে <strong>Update the app</strong> দিয়ে অনলাইনে তুলুন।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">অ্যাপ টেস্ট করুন</h3>

<p class="mt-4">একই চ্যাটে জিজ্ঞেস করুন:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: add a task with a due date, check that it shows in the list with its due date, and check in the database that it was saved.</p>
</blockquote>

<p class="mt-4">টেস্টার এজেন্ট আপনার পাবলিশ করা অ্যাপ নিজস্ব ব্রাউজারে খোলে, মানুষের মতো ব্যবহার করে, ডাটাবেস দেখে এবং কী কাজ করে আর কী করে না তা জানায়। যে সমস্যা পায় তা একটি ইস্যু হিসেবে সংরক্ষিত হয়, যা আপনি ডেভেলপার এজেন্টকে দিতে পারেন।</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="টেস্টার এজেন্টের রিপোর্ট" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">টেস্টার অনলাইনে থাকা অ্যাপে কাজ করে, তাই টেস্টের আগে পরিবর্তন পাবলিশ করুন। সে শুধু আপনার অ্যাপ খোলে, এবং ডাটাবেস পড়তে পারে, বদলাতে পারে না।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">চালু, বন্ধ ও হালনাগাদ</h3>

<p class="mt-4">সবকিছু একটি উইন্ডো <strong>Publish App</strong>-এ। Dev Mode-এ এটি <strong>Run</strong> মেনুতে; Design Mode-এ <strong>MCP &amp; Tools</strong>-এর অধীনে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Run মেনুতে Publish App" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong> চাপুন। ঠিকানা একই থাকে, এবং Supabase তখনও যুক্ত; আবার কিছু দিতে হয় না</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">চলমান পাবলিশ থামানো</td>
<td class="py-3 px-4 text-gray-800">প্রগ্রেস ভিউয়ে <strong>Stop</strong> চাপুন</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">অ্যাপ অনলাইনে আছে কি না দেখা</td>
<td class="py-3 px-4 text-gray-800">Dev Mode-এর ওপরে দেখুন, অথবা এজেন্টকে জিজ্ঞেস করুন: "is my app online?"</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">অন্য সার্ভিসের কী বদলানো</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, তারপর <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> আগে জিজ্ঞেস করে। ঠিকানা প্রায় আধ মিনিটের মধ্যে সাড়া দেওয়া বন্ধ করে। আপনার প্রজেক্ট, কোড এবং Supabase-এ থাকা ডেটা অক্ষত থাকে। অ্যাপ আবার চালু করতে <strong>Publish</strong> চাপুন; ঠিকানা ও Supabase প্রজেক্ট মনে রাখা হয়।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Take offline নিশ্চিতকরণ" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">আপনার অ্যাপ বুঝুন</h3>

<p class="mt-4">Think4Ever আপনার আনা কোড পড়ে তা থেকে অ্যাপের <strong>জীবন্ত ব্লুপ্রিন্ট</strong> তৈরি করতে পারে: তার স্ক্রিন, বিজনেস ফ্লো, ডেটা, রোল ও রুল। প্রজেক্ট খুলে <strong>Analyze my codebase</strong> চাপুন। ব্লুপ্রিন্ট থেকে প্রতিটি স্ক্রিনের ডিজাইনও পেতে পারেন: <strong>UI Designs</strong> খুলে <strong>Build UI screens</strong> চাপুন। পূর্ণ ওয়াকথ্রুর জন্য দেখুন <a href="/bn/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">কীভাবে: বিদ্যমান কোডকে জীবন্ত ব্লুপ্রিন্টে রূপান্তর করবেন</a>।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">টিপস ও FAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>এখনই এক্সপোর্ট করুন।</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket ব্যবহারকারীদের 31 ডিসেম্বরের আগে কোড ও ডেটা ডাউনলোড করে নিতে বলেছে। পরে সরালেও এখনই আপনার কোড বের করে নিন।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>"update the live app" বলুন।</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>পরিবর্তন ও তা পাবলিশের অনুরোধ একই বার্তায় দিন, এজেন্ট দুটোই করে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>টেস্টের আগে পাবলিশ করুন।</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>টেস্টার এজেন্ট সবসময় অনলাইনে থাকা অ্যাপে কাজ করে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever কি Rocket-এর সঙ্গে যুক্ত?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। Rocket 2026 সালের 31 ডিসেম্বর বন্ধ হওয়ার ঘোষণা দিয়েছে, এবং এর ব্যবহারকারীদের অ্যাপ সরাতে সাহায্য করতে আমরা এই গাইড লিখেছি।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার ডেটা কি সরে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। অ্যাপ Supabase ব্যবহার করলে আপনার ডাটাবেস, ব্যবহারকারী ও ফাইল আপনার নিজের Supabase প্রজেক্টেই থাকে। Think4Ever অ্যাপকে তার সঙ্গে যুক্ত করে এবং বিদ্যমান টেবিল ও ডেটা যেমন আছে তেমনই রাখে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ব্যক্তিগত রিপোজিটরি কি ইমপোর্ট করা যায়?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>হ্যাঁ। <strong>Connect a repository</strong> বেছে নিন, অথবা Rocket থেকে ডাউনলোড করা ZIP আপলোড করুন।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার অ্যাপ কোন ঠিকানা পায়?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>thinkapp.ai-তে আপনার পছন্দের একটি নাম, HTTPS সহ, যেমন <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>। <strong>Your own domain</strong>-এর নিচে নিজের ডোমেইনও যুক্ত করতে পারেন।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার Rocket অ্যাপে ডাটাবেস ছিল না, পরে যোগ করতে চাইলে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>ডেভেলপার এজেন্টকে আপনার যা দরকার তা বলুন, যেমন বার্তা সংরক্ষণ করা একটি কন্টাক্ট ফর্ম। সে Supabase প্রস্তাব করবে, এবং তারপর থেকে অ্যাপ পথ 2-এর মতো কাজ করে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমি Rocket-এর ফ্রি প্ল্যানে ছিলাম, কোড এক্সপোর্ট করতে পারছি না। তবুও কি সরানো যায়?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>হ্যাঁ। পথ 3 অনুসরণ করুন: আপনার অ্যাপ কী করে তা বর্ণনা করুন, এবং Think4Ever Next.js ও Supabase-এ আবার তা ডিজাইন ও তৈরি করে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>এর খরচ কত?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>কোনো প্ল্যাটফর্ম ফি নেই। Think Free $0 এবং এতে আছে 500 ক্রেডিট, একটি প্রজেক্ট, আর আপনি নিজের AI কী আনেন। একাধিক অ্যাপ সরালে Think New ক্রেডিট প্যাক শুরু $25-এ 500 ক্রেডিটের জন্য, সর্বোচ্চ ১০টি প্রজেক্টসহ, এবং আপনি শুধু যা ব্যবহার করেন তার জন্য দেন। আপনার রাখা প্রতিটি প্রকল্প প্রতি মাসে 90 ক্রেডিট ব্যবহার করে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমি কি Claude Code বা Cursor দিয়ে তৈরি চালিয়ে যেতে পারি?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>হ্যাঁ। Think MCP Server-এর মাধ্যমে সেগুলো আপনার প্রজেক্টে যুক্ত করুন। বাহ্যিক টুল আপনার নিজের সাবস্ক্রিপশনে চলে এবং Think4Ever ক্রেডিট ব্যবহার করে না।</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>অ্যাপ সরাতে প্রস্তুত?</strong> <a href="/bn/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-এ বিনামূল্যে শুরু করুন, <strong>Analyze existing code</strong> বেছে নিন এবং 31 ডিসেম্বরের আগে আপনার Rocket অ্যাপ নিয়ে আসুন।</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">সচরাচর জিজ্ঞাসিত প্রশ্ন</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket.new কখন বন্ধ হচ্ছে, এবং আমি এখনও কী করতে পারি?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new 2026 সালের 31 ডিসেম্বর বন্ধ হচ্ছে। তারা ব্যবহারকারীদের ওই তারিখের আগে কোড ও ডেটা ডাউনলোড করে নিতে বলেছে এবং নতুন প্ল্যান বিক্রি বন্ধ করেছে। 31 ডিসেম্বর পর্যন্ত আপনি এখনও কোড এক্সপোর্ট করতে পারবেন; তারপর আপনার অ্যাপ Rocket-এ অনলাইন থাকবে, এমন ভরসা করবেন না।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket.new থেকে আমার কোড কীভাবে বের করব?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>আপনার Rocket প্রজেক্ট থেকে একটি ZIP ডাউনলোড করুন, অথবা GitHub sync ব্যবহার করে রিপোজিটরি, পাবলিক বা ব্যক্তিগত, ইমপোর্ট করুন। GitHub sync নিরাপদ পছন্দ, কারণ Rocket-এর ZIP-এ ডাটাবেস সেটআপের কিছু অংশ বাদ পড়তে পারে। Rocket-এ কোড ডাউনলোড ও GitHub sync পেইড প্ল্যানের ফিচার; ফ্রি প্ল্যানে বরং আপনার অ্যাপ বর্ণনা করুন (পথ 3)।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>সরালে কি আমার Supabase ডেটা হারাব?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। ডাটাবেস, আপনার ব্যবহারকারী ও ফাইল ইতিমধ্যে আপনার নিজের Supabase প্রজেক্টে আছে। অ্যাপ Think4Ever থেকে আবার তার সঙ্গে যুক্ত হয়, তাই আপনার ডেটা সরে না এবং একই ডেটা নিয়ে কাজ করে।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>সরাতে কত সময় লাগে, এবং আমার অ্যাপ কি নতুন করে তৈরি হয়?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>সাধারণত এক থেকে দুই মিনিট। কিছুই নতুন করে তৈরি হয় না: আপনি কোড আনেন, Publish চাপেন, এবং আপনার অ্যাপ নতুন ঠিকানায় HTTPS সহ চলে।</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">অন্যান্য AI অ্যাপ বিল্ডারের সঙ্গে Think4Ever তুলনা করুন</a></p>
</section>
