---
title: "কীভাবে: আপনার Lovable অ্যাপ Think4Ever-এ সরিয়ে Production Hardening রিপোর্ট তৈরি করবেন"
seoTitle: "Lovable অ্যাপ Think4Ever-এ সরান: Production Hardening"
date: '2026-12-04'
description: "আপনার Lovable অ্যাপ Think4Ever-এ আনুন। ডাটাবেস, সার্ভার ফাংশন ও AI সহ বা ছাড়া HTTPS-এ পাবলিশ করুন, তারপর এখানেই পরিবর্তন চালিয়ে যান।"
author: 'Sunil'
category: "মাইগ্রেশন"
readTime: "13 মিনিটের পড়া"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ওভারভিউ</h2>

<p class="mt-4">Lovable-এ তৈরি প্রজেক্ট এখন আপনি Think4Ever-এ আনতে পারেন, এবং Think4Ever তা হোস্ট করে। <strong>আপনি কোড আনেন ও Publish চাপেন। Think4Ever সব সেটআপ করে এবং আমাদের পক্ষে আপনার অ্যাপ চালায়</strong>, নিজস্ব ঠিকানায় HTTPS সহ। এরপর আপনি Think4Ever-এর ভেতরেই কাজ চালিয়ে যান: Lovable-এ যেমন করতেন তেমনই নিজের ভাষায় পরিবর্তন চান, আর এজেন্টরা কোড বদলে লাইভ অ্যাপ হালনাগাদ করে।</p>

<p class="mt-4">Lovable অ্যাপ সরানোর দুটি পথ আছে। কোনটি আপনার, তা নির্ভর করে অ্যাপ কী করে তার ওপর:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">পথ A</span>
<p class="mt-3 text-lg font-bold text-gray-900">ডাটাবেসহীন অ্যাপ</p>
<p class="mt-2 text-sm text-gray-600">এটি সার্ভারে কোনো ডেটা রাখে না: ক্যালকুলেটর, টুল, সাইট, ল্যান্ডিং পেজ।</p>
<p class="mt-3 text-sm text-gray-800"><strong>যা লাগবে:</strong> শুধু কোড। যুক্ত করার মতো কোনো অ্যাকাউন্ট নেই, দেওয়ার মতো কিছুও নেই।</p>
<p class="mt-2 text-sm text-gray-800"><strong>অনলাইন হতে:</strong> প্রায় এক মিনিট।</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">পথ B</span>
<p class="mt-3 text-lg font-bold text-gray-900">ডাটাবেস, সার্ভার ফাংশন বা AI সহ অ্যাপ</p>
<p class="mt-2 text-sm text-gray-600">এটি ডেটা রাখে, সাইন-ইন করায়, সার্ভার ফাংশন চালায় বা Lovable-এর AI ব্যবহার করে।</p>
<p class="mt-3 text-sm text-gray-800"><strong>যা লাগবে:</strong> কোড এবং আপনার নিজের একটি Supabase প্রজেক্ট, এক ক্লিকে যুক্ত।</p>
<p class="mt-2 text-sm text-gray-800"><strong>অনলাইন হতে:</strong> প্রায় এক মিনিট। টেবিল ও ফাংশন আপনার জন্য সেটআপ হয়।</p>
</div>
</div>

<p class="mt-6">দুটি পথই একইভাবে শুরু হয়: আপনি Lovable থেকে কোড বের করে Think4Ever-এ আনেন। সেই অংশ একবারই বর্ণিত। তারপর আপনার অ্যাপের জন্য মানানসই পথ অনুসরণ করুন। দুটিই একই জায়গায় শেষ হয়: একটি অনলাইন অ্যাপ, যা আপনি এক উইন্ডো থেকে বদলাতে, টেস্ট করতে, বন্ধ ও চালু করতে পারেন।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever নিজে যা করে</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>শনাক্ত করে যে অ্যাপটি Lovable দিয়ে তৈরি, এটি কোন ধরনের Lovable প্রজেক্ট এবং কী লাগবে।</li>
<li>Lovable যেভাবে করত সেভাবে ইনস্টল ও বিল্ড করে।</li>
<li>একটি ঠিকানা প্রস্তাব করে এবং তা খালি কি না যাচাই করে।</li>
<li><strong>শুধু পথ B:</strong> ঠিকানা ও আপনার Supabase প্রজেক্টের কী বসায়, সেখানে অ্যাপের টেবিল তৈরি করে এবং সার্ভার ফাংশন যথাস্থানে রাখে। ফাংশনগুলো কোন কী পড়ে তা খুঁজে বের করে এবং শুধু সেগুলোই আপনার কাছে চায়।</li>
<li><strong>শুধু পথ B:</strong> আপনার ফাংশন Lovable-এর AI-কে যে অনুরোধ পাঠায় তার উত্তর Claude দিয়ে দেওয়ায়।</li>
<li>অ্যাপ বিল্ড করে, HTTPS সহ ঠিকানা দেয় এবং অনলাইনে তোলে।</li>
</ul>

<p class="mt-4">শুরুর আগে <a href="/bn/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-এ Think4Ever-এর জন্য সাইন আপ করুন। ফ্রি প্ল্যান, Think Free, কোনো প্ল্যাটফর্ম ফি নেই এবং এতে 500 ক্রেডিট আছে।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 1: Lovable থেকে কোড বের করুন</h2>

<p class="mt-4">Lovable Git-এর মাধ্যমে পুরো প্রজেক্ট হস্তান্তর করে। দুটি পথের জন্যই এটি একবার করতে হয়।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Lovable-এ আপনার প্রজেক্ট খুলুন। প্রজেক্টের নামসহ মেনু খুলে <strong>Settings</strong> বেছে নিন।</li>
<li><strong>Developer</strong> খুলুন, তারপর <strong>Git</strong>, এবং <strong>GitHub</strong> বেছে নিন।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovable সেটিং: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Add connection</strong> চাপুন এবং Lovable-কে আপনার GitHub অ্যাকাউন্ট ব্যবহারের অনুমতি দিন। Lovable আপনার প্রজেক্টের কোড নিয়ে একটি রিপোজিটরি তৈরি করে।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Lovable-এ GitHub-এর সঙ্গে Add connection" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">রিপোজিটরিটি এখন আপনার GitHub অ্যাকাউন্টে। পরের ধাপে এর ঠিকানা লাগবে। ফাইল পছন্দ করলে GitHub-এ রিপোজিটরি খুলে <strong>Code → Download ZIP</strong> বেছে নিন।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 2: কোড Think4Ever-এ আনুন</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever-এ <strong>Create New Project</strong> চাপুন। প্রথম স্ক্রিনে <strong>Analyze existing code</strong> বেছে নিন।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Analyze existing code বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>কোড কোথা থেকে আসবে তা বেছে নিন: <strong>Public GitHub URL</strong>, ব্যক্তিগতের জন্য <strong>Connect a repository</strong>, অথবা <strong>Upload a ZIP</strong>।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="কোড কোথা থেকে আসবে বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>রিপোজিটরির ঠিকানা পেস্ট করুন, অথবা ZIP বেছে নিয়ে <strong>Import</strong> চাপুন। ইমপোর্টে কয়েক সেকেন্ড লাগে।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="প্রজেক্ট ZIP হিসেবে আপলোড করে ইমপোর্ট করুন" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">কোড ঢোকার পর <strong>Publish App</strong> উইন্ডো নিজে থেকে খোলে। এরপর সে কী চায় তা নির্ভর করে আপনার অ্যাপের ওপর: অ্যাপ ডেটা না রাখলে <strong>পথ A</strong> দিয়ে, ডাটাবেস, সার্ভার ফাংশন বা AI থাকলে <strong>পথ B</strong> দিয়ে চালিয়ে যান।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">পথ A: ডাটাবেসহীন Lovable অ্যাপ</h2>

<p class="mt-4">এই উদাহরণে একটি নিউট্রিশন ক্যালকুলেটর সরানো হয়েছে।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">পাবলিশ করুন</h3>

<p class="mt-4"><strong>Publish App</strong> উইন্ডোর প্রথম লাইন বলে সে কী পেয়েছে: Lovable দিয়ে তৈরি একটি React অ্যাপ। ঠিকানার একটি নাম আগে থেকেই বসানো; ইচ্ছা হলে বদলান। ঘরের নিচের লাইন সঙ্গে সঙ্গে জানায় ঠিকানাটি খালি কি না। <strong>Publish</strong> চাপুন।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="ঠিকানার নামসহ Publish App উইন্ডো" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">উইন্ডো প্রতিটি ধাপ দেখায়। প্রায় এক মিনিট লাগে। উইন্ডো বন্ধ করতে পারেন; পাবলিশিং চলতে থাকে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="পাবলিশিংয়ের অগ্রগতি, ধাপে ধাপে" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">আপনার অ্যাপ অনলাইনে</h3>

<p class="mt-4">উইন্ডো ঠিকানা দেখায়। <strong>Open</strong> অ্যাপ খোলে, <strong>Copy</strong> ঠিকানা কপি করে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="অ্যাপ অনলাইনে" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="নতুন ঠিকানায় নিউট্রিশন ক্যালকুলেটর" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Lovable থেকে সরানো নিউট্রিশন ক্যালকুলেটর, নতুন ঠিকানায়।</figcaption>
</figure>

<p class="mt-4">আপনার অ্যাপ সরানো হয়েছে। এটি বদলাতে, টেস্ট করতে বা বন্ধ ও চালু করতে নিচের <strong>সরানোর পর</strong> অংশে যান।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">পথ B: ডাটাবেস, সার্ভার ফাংশন ও AI সহ Lovable অ্যাপ</h2>

<p class="mt-4">এই উদাহরণে ডেভেলপারদের ইভেন্টের তালিকা দেখানো একটি সাইট সরানো হয়েছে। এতে চারটি টেবিল, চারটি সার্ভার ফাংশন ও সাইন-ইন আছে, এবং তিনটি ফাংশন Lovable-এর AI ব্যবহার করে।</p>

<p class="mt-4"><strong>যা লাগবে:</strong> একটি Supabase অ্যাকাউন্ট, তাতে একটি নতুন, খালি প্রজেক্টসহ। ফ্রি হলেই চলবে। এতে আপনাকে একবার সাইন ইন করতে হয়। সেখান থেকে কিছু কপি করার নেই, চালানোর মতো SQL-ও নেই।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">কী সরে, আর কী থেকে যায়</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">অ্যাপের কোড</td>
<td class="py-3 px-4 text-gray-800">আপনার Think4Ever প্রজেক্টে। এখন থেকে এখানেই বদলান।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">টেবিল, রুল ও সাইন-ইন</td>
<td class="py-3 px-4 text-gray-800">আপনার নিজের Supabase প্রজেক্টে আগের মতোই তৈরি হয়।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">সার্ভার ফাংশন</td>
<td class="py-3 px-4 text-gray-800">আপনার নিজের Supabase প্রজেক্টে চলে।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable-এর AI</td>
<td class="py-3 px-4 text-gray-800">এটি শুধু Lovable-এর ভেতরে উত্তর দেয়। একই অনুরোধের উত্তর দেয় Claude, আপনার নিজের Anthropic কী দিয়ে।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable-এর ডাটাবেসে থাকা রো ও ব্যবহারকারী অ্যাকাউন্ট</td>
<td class="py-3 px-4 text-gray-800">সেগুলো সেখানেই থাকে; নতুন ডাটাবেস খালি শুরু হয়। সরানো অ্যাপে লোকজন আবার সাইন আপ করে।</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">আপনার Supabase প্রজেক্ট যুক্ত করুন</h3>

<p class="mt-4"><strong>Publish App</strong> উইন্ডোর প্রথম লাইন বলে সে কী পেয়েছে: Supabase সহ Lovable দিয়ে তৈরি একটি React অ্যাপ। উইন্ডো অ্যাপের সার্ভার ফাংশন ও তারা যে কী পড়ে তাও তালিকাভুক্ত করে।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>ঠিকানা বেছে নিন।</strong> একটি নাম আগে থেকেই বসানো; ইচ্ছা হলে বদলান। ঘরের নিচের লাইন সঙ্গে সঙ্গে জানায় ঠিকানাটি খালি কি না।</li>
<li><strong>Connect Supabase চাপুন।</strong> একটি Supabase উইন্ডো খোলে। চাইলে সাইন ইন করুন, আপনার অর্গানাইজেশন বেছে <strong>Authorize</strong> চাপুন। উইন্ডো নিজে থেকে বন্ধ হয়।</li>
<li><strong>অ্যাপের জন্য Supabase প্রজেক্ট বেছে নিন:</strong> নতুন, খালিটি। উইন্ডো সেই অর্গানাইজেশনের প্রজেক্টগুলো তালিকাভুক্ত করে।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="অ্যাপের Supabase প্রজেক্ট বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">যে অর্গানাইজেশনে আপনার প্রজেক্ট আছে সেটি বেছে নিন। Supabase একবারে একটি অর্গানাইজেশনের অ্যাক্সেস দেয়। অন্যটি বেছে ফেললে <strong>Connect again</strong> চেপে সেখানে সেই অর্গানাইজেশন বেছে নিন। Supabase একবারই যুক্ত করতে হয়: আপনার পরের অ্যাপ শুধু জিজ্ঞেস করে কোন Supabase প্রজেক্ট ব্যবহার করবে।</p>

<p class="mt-4">উইন্ডো এখন আপনার Supabase প্রজেক্ট দেখায়। এর ঠিকানা ও কী আপনার জন্য বসানো। টেবিল ও সার্ভার ফাংশন পাবলিশের সময় সেটআপ হয়।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase প্রজেক্ট যুক্ত, সার্ভার ফাংশন তালিকাভুক্ত" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">আপনার ফাংশনের কী দিন</h3>

<p class="mt-4">সার্ভার ফাংশন প্রায়ই অন্য সার্ভিসের কী পড়ে। Think4Ever আপনার ফাংশনের পড়া কী-র নাম খুঁজে বের করে, তাই শুধু সেগুলোই চাওয়া হয়। <strong>Enter the keys</strong> চাপুন।</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="আপনার ফাংশনের কী" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>আপনার দেওয়া কী সরাসরি আপনার Supabase প্রজেক্টে যায়।</strong> Think4Ever তা রাখে না।</li>
<li><strong>আপনার Anthropic কী</strong> চাওয়া হয় যখন কোনো ফাংশন Lovable-এর AI ব্যবহার করে। Lovable-এর AI শুধু Lovable-এর ভেতরে উত্তর দেয়; আপনার কী দিয়ে একই অনুরোধের উত্তর দেয় Claude। আপনার ফাংশন নতুন করে লেখা হয় না।</li>
<li><strong>অন্য কী-গুলো</strong> Lovable-এ আপনার অ্যাপের আগে থেকেই থাকা কী। এই উদাহরণে এটি ওয়েব পেজ পড়া একটি সার্ভিসের কী। আপনার অ্যাপ যেগুলো ব্যবহার করে সেগুলো দিন; যে ফাংশনের কী নেই তা কী না দেওয়া পর্যন্ত কাজ করে না।</li>
</ul>

<p class="mt-4">আগে পাবলিশ করে পরে কী দিতে পারেন: উইন্ডো তালিকাটি রাখে এবং বলে কোন কী এখনও দেওয়া হয়নি।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">পাবলিশ করুন</h3>

<p class="mt-4"><strong>Publish</strong> চাপুন। Think4Ever আপনার Supabase প্রজেক্টে টেবিল তৈরি করে, ফাংশন যথাস্থানে রাখে, অ্যাপ বিল্ড করে ও অনলাইনে তোলে। এই উদাহরণে এক মিনিটেরও কম লেগেছে। উইন্ডো বন্ধ করতে পারেন; পাবলিশিং চলতে থাকে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="পাবলিশিং: আপনার Supabase প্রজেক্টে টেবিল ও ফাংশন" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">আপনার অ্যাপ অনলাইনে</h3>

<p class="mt-4">উইন্ডো ঠিকানা, Supabase প্রজেক্ট এবং সব ফাংশন যে জায়গামতো আছে তা দেখায়।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="অ্যাপ তার Supabase প্রজেক্ট ও ফাংশনসহ অনলাইনে" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>লোকজন আপনার অ্যাপে সাইন ইন করে? Supabase-কে নতুন ঠিকানা জানান।</strong> উইন্ডো <strong>Left for you to do</strong>-তে কী দিতে হবে তা দেখায়: Supabase-এ <strong>Authentication → URL Configuration</strong> খুলে সেখানে দুটি ঠিকানা সেট করুন। এটি ছাড়া সাইন-ইন লোকজনকে পুরোনো ঠিকানায় পাঠায়।</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="নতুন ঠিকানায় ইভেন্টের সাইট" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Lovable থেকে সরানো ইভেন্টের সাইট, নতুন ঠিকানায়।</figcaption>
</figure>

<p class="mt-4">আপনার Supabase প্রজেক্টে কী সেটআপ হয়েছে তা দেখতে পারেন। অ্যাপের টেবিল:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Supabase-এ অ্যাপের টেবিল" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">এবং তার সার্ভার ফাংশন:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Supabase-এ অ্যাপের সার্ভার ফাংশন" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">সরানোর পর: আপনার অ্যাপ বদলান, টেস্ট করুন ও চালান</h2>

<p class="mt-4">এখান থেকে প্রতিটি অ্যাপ একইভাবে কাজ করে, যে পথেই আসুক না কেন।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">অ্যাপ বদলান</h3>

<p class="mt-4"><strong>Dev Mode</strong> বোতাম চাপুন। অ্যাপের ফাইল ডানে, ডেভেলপার এজেন্টের চ্যাট বামে, আর পেজের ওপরে দেখা যায় অ্যাপ কোথায় অনলাইনে আছে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="ডেভেলপার এজেন্ট চ্যাটসহ Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lovable-এ যেমন করতেন তেমনই নিজের ভাষায় পরিবর্তন চান। পরিবর্তনটি এবং তা অনলাইনে চান, দুটোই একই বার্তায় বলুন। পথ A-র নিউট্রিশন ক্যালকুলেটরের জন্য:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a short line under the title in the header: "Free for everyone. No sign-up needed." Then update the live app.</p>
</blockquote>

<p class="mt-4">এজেন্ট প্রথমে দেখায় সে কী করতে যাচ্ছে। <strong>Confirm &amp; Apply চাপার আগে কিছুই বদলায় না।</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="ডেভেলপার এজেন্ট প্রয়োগের আগে পরিবর্তন দেখায়" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">তারপর সে কোড বদলে লাইভ অ্যাপ হালনাগাদ করে। এই উদাহরণে প্রায় দুই মিনিট লেগেছে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="এজেন্ট জানায় পরিবর্তন অনলাইনে" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="শিরোনামের নিচে নতুন লাইনসহ ক্যালকুলেটর" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">পরিবর্তনসহ অ্যাপ, তার ঠিকানায়।</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">পরিবর্তনে ডাটাবেস লাগলে</h3>

<p class="mt-4">পথ B-র অ্যাপের জন্য একইভাবে কাজ করে। ইভেন্টের সাইটের জন্য:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add an optional "Organizer" text to events: save it with the event and show it on the event card when it is set. Then update the live app.</p>
</blockquote>

<p class="mt-4">এই পরিবর্তনে ডাটাবেসে একটি নতুন কলাম লাগে, তাই প্ল্যানে তার জন্য একটি ফাইল আছে। <strong>Confirm &amp; Apply</strong> চাপার আগে কিছুই বদলায় না।</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="প্ল্যানে একটি ডাটাবেস পরিবর্তন আছে" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">তারপর সে কোড বদলে লাইভ অ্যাপ হালনাগাদ করে। এই উদাহরণে এক মিনিটের কিছু বেশি লেগেছে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="পরিবর্তন সম্পূর্ণ ও পাবলিশড" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">হালনাগাদের সময় Think4Ever আপনার Supabase প্রজেক্টে কলামটি যোগ করেছে: ইভেন্টের টেবিলে একটি কলাম বেড়েছে। <strong>আপনাকে হাতে কিছু চালাতে হয় না।</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="ইভেন্টের টেবিলে একটি কলাম বেশি" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">কোনো পরিবর্তন সার্ভার ফাংশন ছুঁলে হালনাগাদের সময় সেই ফাংশন আবার যথাস্থানে বসে। বাকিগুলো যেমন আছে তেমনই থাকে। ডেটা মুছে ফেলবে এমন পরিবর্তন আগে আপনাকে দেখানো হয় এবং আপনি হ্যাঁ বললে তবেই চলে।</p>

<p class="mt-4">অনলাইনে তোলার কথা না বলে পরিবর্তন চাইলে এজেন্ট শুধু কোড বদলায়। পরে <strong>Update the app</strong> দিয়ে অনলাইনে তুলুন।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">অ্যাপ টেস্ট করুন</h3>

<p class="mt-4">একই চ্যাটে জিজ্ঞেস করুন এবং কী যাচাই করতে হবে বলুন:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: check that the line "Free for everyone. No sign-up needed." is shown under the title, then enter age 35, height 70 and weight 180 and check that the results are calculated.</p>
</blockquote>

<p class="mt-4">টেস্টার এজেন্ট আপনার পাবলিশ করা অ্যাপ নিজস্ব ব্রাউজারে খোলে, মানুষের মতো ক্লিক করে দেখে এবং কী কাজ করে আর কী করে না তা জানায়। যে সমস্যা পায় তা একটি ইস্যু হিসেবে সংরক্ষিত হয়, যা আপনি ডেভেলপার এজেন্টকে দিতে পারেন।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="টেস্টার এজেন্টের রিপোর্ট" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">টেস্টার অনলাইনে থাকা অ্যাপে কাজ করে, তাই টেস্টের আগে পরিবর্তন পাবলিশ করুন। ডাটাবেসওয়ালা অ্যাপে সে আপনার ডাটাবেস পড়তে পারে, বদলাতে পারে না।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">চালু, বন্ধ ও হালনাগাদ</h3>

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
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong> চাপুন। ঠিকানা একই থাকে, এবং পথ B-তে Supabase তখনও যুক্ত; আবার কিছু দিতে হয় না</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">অন্য সার্ভিসের কী বদলানো</td>
<td class="py-3 px-4 text-gray-800">সার্ভার ফাংশনের কী: <strong>Enter the keys</strong>। অন্য কী: <strong>Settings</strong>, তারপর <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> আগে জিজ্ঞেস করে। ঠিকানা প্রায় আধ মিনিটের মধ্যে সাড়া দেওয়া বন্ধ করে। আপনার প্রজেক্ট ও কোড অক্ষত থাকে, এবং পথ B-তে Supabase-এর টেবিল, ফাংশন ও ডেটাও।</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Take offline নিশ্চিতকরণ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">অ্যাপ আবার চালু করতে <strong>Publish</strong> চাপুন। ঠিকানা মনে রাখা হয়, Supabase প্রজেক্টও।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="একই ঠিকানায় আবার Publish" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">আপনার অ্যাপ বুঝুন</h3>

<p class="mt-4">Think4Ever আপনার আনা কোড পড়ে তা থেকে অ্যাপের <strong>জীবন্ত ব্লুপ্রিন্ট</strong> তৈরি করতে পারে: তার স্ক্রিন, বিজনেস ফ্লো, ডেটা, রোল ও রুল। প্রজেক্ট খুলে <strong>Analyze my codebase</strong> চাপুন। পূর্ণ ওয়াকথ্রুর জন্য দেখুন <a href="/bn/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">কীভাবে: বিদ্যমান কোডকে জীবন্ত ব্লুপ্রিন্টে রূপান্তর করবেন</a>।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">একটি Production Hardening রিপোর্ট তৈরি করুন</h2>

<p class="mt-4">আপনার Lovable অ্যাপ এখন Think4Ever-এ লাইভ, এবং এক উইন্ডো থেকে বদলাতে ও টেস্ট করতে পারেন। আসল ব্যবহারকারী ডাকার আগে শেষ ধাপ হলো জানা কোড প্রোডাকশন-রেডি কি না। Production Hardening রিপোর্ট ঠিক সেজন্যই।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Production Hardening কী করে</h3>

<p class="mt-4">এটি নয়টি স্তম্ভের একটি প্রোডাকশন-রেডিনেস চেকলিস্টের বিপরীতে আপনার কোড রিভিউ করে: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; এবং Privacy &amp; Compliance। এটি যেকোনো উৎসের কোডে কাজ করে: Lovable-এর মতো ভাইব-কোডিং প্ল্যাটফর্ম, কোডিং এজেন্ট বা প্রচলিত টিম। আপনি তিনটি জিনিস ফেরত পান:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">রিভিউ শুরু করুন</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever অনবোর্ডিং স্ক্রিনে <strong>Production Hardening</strong> বেছে নিন।</li>
<li>আগে যে কোড সরিয়েছেন সেটিই ইমপোর্ট করুন: পাবলিক GitHub URL পেস্ট করুন (ব্রাঞ্চ বাছতে পারেন) অথবা ZIP আপলোড করুন। ধাপ 1-এ Lovable যে রিপোজিটরি তৈরি করেছে সেটি ব্যবহার করুন। ব্যক্তিগত হলে GitHub থেকে ZIP হিসেবে (<strong>Code → Download ZIP</strong>) ডাউনলোড করে আপলোড করুন। ব্যক্তিগত রিপোজিটরি ZIP হিসেবেই ইমপোর্ট করতে হয়।</li>
<li>Think4Ever টেক স্ট্যাক শনাক্ত করে (যেমন একটি React অ্যাপ, এবং পথ B অ্যাপের জন্য Supabase) এবং কোড বিশ্লেষণ করে বিজনেস ফ্লো, রোল ও পারমিশন এবং ডেটা অবজেক্ট ম্যাপ করে। এই ম্যাপ তৈরি হলে রিভিউ শুরু হয়।</li>
<li>প্রতিটি স্তম্ভের জন্য একটি রিভিউয়ার এজেন্ট তার চেকগুলো ধরে কাজ করে, এবং আপনি স্তম্ভ ধরে ধরে অগ্রগতি দেখতে পারেন। উইন্ডো বন্ধ করতে পারেন; রিভিউ চলতে থাকে।</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">রিভিউয়াররা কী দেখে</h3>

<p class="mt-4">প্রতিটি রিভিউয়ার কনসেপ্ট সারাংশ, টেকনোলজি প্রোফাইল, ওয়ার্কস্পেস ফাইল ট্রি এবং ডিপেনডেন্সি ম্যানিফেস্ট, Dockerfile, CI কনফিগারেশন, README ও এন্ট্রি পয়েন্টের মতো মূল ফাইল পায়। সে আরও ফাইল চাইতে পারে, আটটি করে সর্বোচ্চ তিন দফা। <code>.env</code> ফাইলের মান শুধু ভেরিয়েবলের নামে পরিণত হয়, 400 KB-এর বড় ফাইল কখনও পড়া হয় না, এবং পুরো রিপোজিটরি কখনও মডেলকে পাঠানো হয় না।</p>

<p class="mt-4">রিভিউ শুধু আপনার Think4Ever ওয়ার্কস্পেসের কোডের কপিতে কাজ করে। এটি কখনও আপনার কম্পিউটার বা মূল রিপোজিটরির সঙ্গে যুক্ত হয় না। রান সারাংশ এবং প্রতিটি রায়, প্রমাণ ও সুপারিশসহ, আপনার প্রজেক্টের সঙ্গে সংরক্ষিত হয়।</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>আপনার কী রিভিউয়ের বাইরে থাকে।</strong> সার্ভার ফাংশনের জন্য আপনার দেওয়া কী সরাসরি আপনার Supabase প্রজেক্টে গেছে এবং Think4Ever তা রাখে না, আর <code>.env</code> ফাইলের যেকোনো মান মডেলকে কিছু পাঠানোর আগে শুধু নামে নামিয়ে আনা হয়।</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">রিপোর্ট পড়ুন</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ফাইন্ডিং ঠিক করুন</h3>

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

<p class="mt-4">এই বিকল্প প্ল্যাটফর্ম ক্রেডিট ব্যবহার করে। এজেন্ট সরাসরি আপনার Think4Ever ওয়ার্কস্পেসের ফাইলে লেখে এবং পরে প্রজেক্টের বিদ্যমান টেস্ট বা লিন্ট থাকলে চালায়। এটি পুল রিকোয়েস্ট খোলে না বা আপনার হয়ে কমিট করে না; Version Control উইন্ডো (GitHub, GitLab বা Bitbucket) থেকে কমিট ও পুশ করুন। তারপর <strong>Update the app</strong> চাপুন (বা এজেন্টকে পরিবর্তন অনলাইনে তুলতে বলুন) যাতে ফিক্স আপনার লাইভ ঠিকানায় পৌঁছায়। পথ B অ্যাপের জন্য, প্ল্যানের যেকোনো ডাটাবেস পরিবর্তন হালনাগাদের সময় প্রয়োগ হয়, এবং যা ডেটা মুছবে তা আগে আপনাকে দেখানো হয়।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">বিকল্প 2: আপনার নিজের কোডিং এজেন্ট (MCP)</h3>

<p class="mt-4">ফিক্স অনুরোধ Claude Code, Cursor বা Codex-এ কপি করুন। এতে আছে ফাইন্ডিং, প্রমাণ, সুপারিশকৃত ফিক্স এবং পূর্ণ ফলাফল ও গ্রেডিং রুল আনতে আপনার টুল যে thinkMCP কল ব্যবহার করতে পারে। আপনার টুল নিজের সাবস্ক্রিপশনে আপনার কোডের লোকাল কপি এডিট করে, তাই Think4Ever ক্রেডিট লাগে না।</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>গুরুত্বপূর্ণ:</strong> রিভিউ সবসময় আপনার Think4Ever ওয়ার্কস্পেসের কোডের কপি অডিট করে। লোকালি ঠিক করলে রিভিউ আবার চালানোর আগে কোড আবার ইমপোর্ট করুন বা files API দিয়ে ফেরত লিখুন। নইলে পরের রান পুরোনো কোডের গ্রেড দেবে।</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">যাচাই করুন ও হার্ডেনড রাখুন</h3>

<p class="mt-4">আলাদা কোনো যাচাই ধাপ নেই: পরের রিভিউই যাচাই। প্রতি দফা ফিক্সের পর এবং প্রতিটি রিলিজের আগে <strong>Run again</strong> চাপুন। এটি রিগ্রেশন ধরে, যেমন কোডে ফিরে আসা সিক্রেট বা সরে যাওয়া অথরাইজেশন চেক। আগের রান রিভিউ ইতিহাসে থাকে যাতে সময়ের সঙ্গে স্কোর তুলনা করতে পারেন, এবং <strong>PDF</strong> যেকোনো রিপোর্ট আপনার টিম বা গ্রাহকের সঙ্গে শেয়ারের জন্য এক্সপোর্ট করে।</p>

<p class="mt-4">Production Hardening কোড পড়ে কিন্তু অ্যাপ বিল্ড, চালানো বা টেস্ট করে না। দুটি জিনিস একে পরিপূরক করে:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>টেস্টার এজেন্ট (দেখুন অ্যাপ টেস্ট করুন) ফিক্স পাবলিশের পর লাইভ অ্যাপ পরীক্ষা করে।</li>
<li>বড় রিলিজের আগে একটি পেনিট্রেশন টেস্ট, কারণ পেন টেস্ট চলমান অ্যাপ্লিকেশনে আক্রমণ করে, যা স্ট্যাটিক রিভিউ পারে না।</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">প্রতিটি পথে কী আশা করবেন</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>পথ</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>রিপোর্ট সাধারণত কীসে মনোযোগ দেয়</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>পথ A</strong>: ডাটাবেস নেই</td>
<td class="py-3 px-4 text-gray-800">যেসব চেকে ডাটাবেস বা সার্ভার লাগে, যেমন Row Level Security, সেগুলো Not applicable চিহ্নিত হয়ে স্কোর থেকে বাদ যায়। মনোযোগ থাকবে কনফিগারেশন, বিল্ড ও ডিপ্লয়, পারফরম্যান্স এবং ফ্রন্ট-এন্ড নিরাপত্তায়।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>পথ B</strong>: Supabase, ফাংশন, AI</td>
<td class="py-3 px-4 text-gray-800">পূর্ণ চেকলিস্ট কার্যকর। আপনার অ্যাপ ব্রাউজার থেকে Supabase-এর সঙ্গে কথা বলে, তাই ক্লায়েন্টের কাছে উন্মুক্ত ডাটাবেস নিয়ে চেক, যেমন Row Level Security, প্রযোজ্য। আগে Security এবং Data &amp; Database ফাইন্ডিং পড়ুন, এবং সাইন-ইন প্রতিটি টেবিল ও সার্ভার ফাংশন কীভাবে সুরক্ষিত করে তা ভালো করে দেখুন।</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>টিপ:</strong> সাইন-ইন সম্পর্কিত ফাইন্ডিং ঠিক করার পর নিশ্চিত করুন <strong>Left for you to do</strong>-র হাতে করার ধাপটিও সেরেছেন: Supabase <strong>Authentication → URL Configuration</strong>-এ দুটি ঠিকানা সেট করা। রিভিউ আপনার কোড পড়ে, আপনার Supabase সেটিং নয়।</p>
</blockquote>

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
<span>কোন পথ আমার?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>আগে থেকে ঠিক করতে হবে না। ইমপোর্টের পর Publish App উইন্ডো বলে সে কী পেয়েছে। Supabase উল্লেখ থাকলে বা সার্ভার ফাংশন তালিকাভুক্ত থাকলে পথ B অনুসরণ করুন; নইলে পথ A।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার Lovable অ্যাপের ডেটাও কি সরে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। টেবিল, রুল ও সাইন-ইন আপনার নিজের Supabase প্রজেক্টে আবার তৈরি হয়, কিন্তু Lovable-এর ডাটাবেসের রো ও ব্যবহারকারী অ্যাকাউন্ট সেখানেই থাকে। নতুন ডাটাবেস খালি শুরু হয়, এবং সরানো অ্যাপে লোকজন আবার সাইন আপ করে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার Anthropic কী কেন লাগে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>শুধু যদি আপনার অ্যাপের ফাংশন Lovable-এর AI ব্যবহার করে। সেই AI শুধু Lovable-এর ভেতরে উত্তর দেয়। আপনার নিজের Anthropic কী দিয়ে একই অনুরোধের উত্তর দেয় Claude, এবং আপনার ফাংশন নতুন করে লেখা হয় না।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever কি আমার কী রাখে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। ফাংশনের জন্য আপনার দেওয়া কী সরাসরি আপনার Supabase প্রজেক্টে যায়। Think4Ever তা রাখে না।</p>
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
<p>পরিবর্তন ও তা পাবলিশের অনুরোধ একই বার্তায় দিন, এজেন্ট দুটোই করে। টেস্টের আগে পাবলিশ করুন: টেস্টার এজেন্ট সবসময় অনলাইনে থাকা অ্যাপে কাজ করে।</p>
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
<p>হ্যাঁ। <strong>Connect a repository</strong> বেছে নিন, অথবা রিপোজিটরি ZIP হিসেবে ডাউনলোড করে <strong>Upload a ZIP</strong> বেছে নিন।</p>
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
<p>thinkapp.ai-তে আপনার পছন্দের একটি নাম, HTTPS সহ, যেমন <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>। <strong>Your own domain</strong>-এর নিচে নিজের ডোমেইনও যুক্ত করতে পারেন।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever কি Lovable-এর সঙ্গে যুক্ত?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। Lovable-এ তৈরিকারীদের তাদের অ্যাপ Think4Ever-এ আনতে এবং এখানে কাজ চালিয়ে যেতে সাহায্য করতে আমরা এই গাইড লিখেছি।</p>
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
<p>কোনো প্ল্যাটফর্ম ফি নেই। Think Free $0 এবং এতে আছে 500 ক্রেডিট, একটি প্রজেক্ট, আর আপনি নিজের AI কী আনেন। একাধিক অ্যাপ সরালে Think New ক্রেডিট প্যাক শুরু $25-এ 500 ক্রেডিটের জন্য, সীমাহীন প্রজেক্টসহ, এবং আপনি শুধু যা ব্যবহার করেন তার জন্য দেন।</p>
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

<p class="mt-8 text-gray-600"><strong>অ্যাপ সরাতে প্রস্তুত?</strong> <a href="/bn/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-এ বিনামূল্যে শুরু করুন, <strong>Analyze existing code</strong> বেছে নিন এবং আপনার Lovable প্রজেক্ট নিয়ে আসুন।</p>
<p class="mt-6"><a href="/compare/ai-app-builders/" class="text-blue-600 hover:underline">অন্যান্য AI অ্যাপ বিল্ডারের সঙ্গে Think4Ever তুলনা করুন</a></p>
</section>
