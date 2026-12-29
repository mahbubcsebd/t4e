---
title: "কীভাবে: Think-এ ডিজাইন, Claude-এ কোড"
date: '2026-10-07'
description: "Claude Code-কে Think4Ever-এর সঙ্গে যুক্ত করে আপনার প্রজেক্ট তৈরি করা শিখুন।"
author: 'Sunil'
category: "ডেভেলপমেন্ট"
readTime: "5 মিনিটের পড়া"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ওভারভিউ</h2>
<p>Think4Ever ধারণ করে আপনার প্রজেক্টের ডিজাইন: কনসেপ্ট, রিকোয়ারমেন্ট, ফ্লো, UI স্ক্রিন ও টাস্ক। Claude Code কোড লেখে। Think MCP সার্ভার দুটিকে যুক্ত করে, ফলে Claude Code আপনার Think ডিজাইন পড়ে এবং তার বিপরীতে তৈরি করে।</p>

<p class="mt-4">এই গাইড আপনাকে দেখায় কীভাবে:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>প্রায় দুই মিনিটে একটি Claude Code প্রজেক্ট Think4Ever-এর সঙ্গে যুক্ত করবেন</li>
<li>কোড কীভাবে ও কোথায় তৈরি হবে তা বেছে নেবেন</li>
<li>একটি পাবলিক Think4Ever URL-এ অ্যাপ তৈরি, টেস্ট ও চালাবেন</li>
<li>Think4Ever ও আপনার কোড সিঙ্কে রাখবেন</li>
</ul>

<p class="mt-4">একই ধাপ MCP সমর্থনকারী যেকোনো কোডিং এজেন্টের সঙ্গে কাজ করে, যেমন Cursor বা OpenAI Codex।</p>

<p class="mt-4"><strong>কার জন্য।</strong> একটি ছোট প্রজেক্টে একা কাজ করলে শুধু Claude Code-ই যথেষ্ট হতে পারে। একাধিক ডেভেলপার একটি প্রজেক্ট শেয়ার করলে, বা এর পেছনের বিজনেস ফ্লো দেখতে ও নিয়ন্ত্রণ করতে চাইলে Claude Code-এর সঙ্গে Think4Ever ব্যবহার করুন। Think4Ever প্রজেক্টের শেয়ার করা "ব্রেন" ধরে রাখে, ফলে টিম সদস্যরা নিজেদের Claude Code সেশন থেকে সমান্তরালে কাজ করতে পারে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="অংশগুলো কীভাবে যুক্ত হয়" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">অংশগুলো কীভাবে যুক্ত হয়</figcaption>
</figure>

<p>Claude Code আপনার Think4Ever প্রজেক্ট থেকে ডিজাইন পড়ে এবং Think4Ever ওয়ার্কস্পেসে কোড লেখে, যেখানে অ্যাপ চলে।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">শুরুর আগে</h2>
<p>আপনার দরকার:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>একটি Think4Ever অ্যাকাউন্ট এবং কনসেপ্টসহ একটি প্রজেক্ট (রিকোয়ারমেন্ট, ফ্লো এবং আদর্শভাবে UI স্ক্রিন)</li>
<li>Windows বা macOS-এ ইনস্টল করা Claude Code</li>
<li>এই প্রজেক্টের জন্য আপনার কম্পিউটারে একটি খালি ফোল্ডার</li>
<li>ঐচ্ছিক: Git বা অন্য ভার্সন কন্ট্রোল সিস্টেম, যদি আপনার নিজের রিপোজিটরিতে কোড চান</li>
</ul>

<p class="mt-4"><strong>পরামর্শ:</strong> কোডিং শুরুর আগে Think4Ever-এ UI স্ক্রিন ডিজাইন করুন। ডেমো অ্যাপ এই ধাপ এড়িয়ে গিয়েছিল, তাই Claude Code নিজেই স্ক্রিন ডিজাইন করেছে। স্ক্রিন আগে Think4Ever-এ পরিকল্পিত হলে অ্যাপ সেগুলোর বিপরীতে স্ক্রিন ধরে ধরে তৈরি হয় এবং ফল অনেক ভালো দেখায়।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ধাপ 1: Claude Code-কে Think4Ever-এর সঙ্গে যুক্ত করুন</h2>
<p>প্রতি প্রজেক্টে একবার যুক্ত করতে হয়। প্রায় দুই মিনিট লাগে।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>আপনার কম্পিউটারে প্রজেক্টের জন্য একটি ফোল্ডার তৈরি করুন, একটি টার্মিনাল খুলুন, <code>cd</code> করে ভেতরে যান এবং Claude Code চালু করুন।</li>
<li>Think4Ever-এ আপনার প্রজেক্ট খুলে <strong>MCP & Tools → Claude Code</strong> বেছে নিন।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="MCP ও Tools মেনু" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Create token</strong> ক্লিক করে সঙ্গে সঙ্গে টোকেনটি কপি করুন। এটি শুধু একবারই দেখানো হয়। পরে <strong>API → Access Tokens</strong>-এর অধীনে টোকেন পরিচালনা বা বাতিল করতে পারেন।</li>
<li>একই পেজ থেকে <strong>Add the server</strong> কমান্ড কপি করুন। এটি দেখতে এমন:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="MCP Claude Code পেজ" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>কমান্ডটি আপনার টার্মিনালে পেস্ট করুন, বা Claude Code-এ পেস্ট করে তাকে চালাতে দিন। Claude Code নিশ্চিত করে যে Think4Ever MCP সার্ভার যোগ ও যুক্ত হয়েছে।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Claude Code টার্মিনাল সেটআপ" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>একই ফোল্ডারে Claude Code রিস্টার্ট করুন। নতুন MCP সার্ভারের টুল শুধু নতুন সেশনে লোড হয়। লোড হয়েছে কি না নিশ্চিত করতে <code>/mcp</code>-ও চালাতে পারেন।</li>
<li>সংযোগ যাচাই করুন। Claude Code-কে এমন কিছু জিজ্ঞেস করুন <em>"তুমি কি আমার Think4Ever প্রজেক্ট দেখতে পাচ্ছ?"</em> এটি আপনার প্রজেক্টের নাম বলবে।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Claude Code-এর সঙ্গে সংযোগ যাচাই" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">সেটআপ টিমের সঙ্গে শেয়ার করতে একই পেজ <code>--scope user</code> (প্রতিটি প্রজেক্টে উপলব্ধ) এবং রিপোতে কমিট করা যায় এমন একটি <code>.mcp.json</code> ফাইলও দেয়। আপনার টোকেন কখনও এমন ফাইলে রাখবেন না যা আপনি কমিট করেন। শেয়ার করা ফাইল টোকেনটি এনভায়রনমেন্ট ভ্যারিয়েবল থেকে পড়ুক, এবং প্রত্যেকে নিজের টোকেন তৈরি করুক।</p>

<p class="mt-4">যুক্ত হওয়ার পর Claude Code আপনার প্রজেক্ট পড়তে ও বদলাতে Think MCP টুল ব্যবহার করতে পারে:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">এলাকা</th><th class="px-6 py-3 border border-gray-200">এজেন্ট কী করতে পারে</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">প্রজেক্ট</td><td class="px-6 py-4 border border-gray-200">প্রজেক্ট তালিকা, আনা, তৈরি ও হালনাগাদ করা</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">কনসেপ্ট</td><td class="px-6 py-4 border border-gray-200">সক্রিয় কনসেপ্ট আনা, প্রযুক্তির বিকল্প তালিকা করা</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">টাস্ক</td><td class="px-6 py-4 border border-gray-200">টাস্ক তালিকা করা, একটি টাস্ক আনা</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">ফাইল</td><td class="px-6 py-4 border border-gray-200">ফাইল ট্রি আনা, ফাইল খোঁজা, ফাইলের ভেতরে খোঁজা, খুঁজে প্রতিস্থাপন করা, ফাইল মোছা</td></tr>
</tbody>
</table>
</div>

<p>প্রতিটি টুল দেখতে আপনার Think4Ever প্রজেক্টে <strong>MCP & Tools → Tools & Test</strong> খুলে <strong>List MCP tools</strong> ক্লিক করুন।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="MCP Tools তালিকা" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ধাপ 2: কীভাবে তৈরি করবেন বেছে নিন</h2>
<p>Claude Code-কে জিজ্ঞেস করুন এই প্রজেক্ট কীভাবে ডেভেলপ করা যায়, যেমন: <em>"আমাদের কী কী ডেভেলপমেন্ট বিকল্প আছে?"</em> লোকাল বা ক্লাউড বলার দরকার নেই। Think MCP সার্ভার ইতিমধ্যেই Claude Code-কে বিকল্পগুলো জানায়, আর সে আপনাকে তালিকা দেয়।</p>

<p class="mt-4">প্রতিটি পরিস্থিতিতে আপনি Think4Ever-এ ডিজাইন করেন। যা বদলায় তা হলো কে কোড তৈরি করে এবং তা কোথায় চলে।</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">পরিস্থিতি</th>
<th class="px-6 py-3 border border-gray-200">কে তৈরি করে</th>
<th class="px-6 py-3 border border-gray-200">কোথায় চলে</th>
<th class="px-6 py-3 border border-gray-200">AI ব্যবহার</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Think4Ever-এ ডিজাইন, Think4Ever-এ বিল্ড</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever এজেন্টরা (Developer, Database, Security, Test Cases ও আরও) আপনার ডিজাইন থেকে কোড লেখে</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever ক্লাউড</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever AI ক্রেডিট</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Think4Ever-এ ডিজাইন, Claude Code দিয়ে লোকালি বিল্ড</td>
<td class="px-6 py-4 border border-gray-200">Claude Code MCP-র মাধ্যমে ডিজাইন পড়ে আপনার লোকাল ফোল্ডারে অ্যাপ তৈরি করে</td>
<td class="px-6 py-4 border border-gray-200">আপনার মেশিনে। অ্যাপ সার্ভার, ডাটাবেস ও সার্ভিস আপনি লোকালি চালান (যেমন Node ও MySQL)</td>
<td class="px-6 py-4 border border-gray-200">আপনার Claude Code প্ল্যান</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Think4Ever-এ ডিজাইন, Claude Code-এর মাধ্যমে Think4Ever ক্লাউডে বিল্ড (প্রস্তাবিত)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code ডিজাইন পড়ে এবং সরাসরি আপনার Think4Ever ওয়ার্কস্পেসে কোড লেখে</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever ক্লাউড টুল: অ্যাপ সার্ভার, ডাটাবেস, সার্ভিস ও একটি পাবলিক URL</td>
<td class="px-6 py-4 border border-gray-200">আপনার Claude Code প্ল্যান</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code এগুলোর জন্য নিজস্ব নাম ব্যবহার করতে পারে। ডেমোতে সে এগুলোকে বলেছে "Develop inside Think4Ever" (পরিস্থিতি 1), "Develop locally with me" (পরিস্থিতি 2) এবং "Hybrid" (পরিস্থিতি 3)।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Claude Code ডেভেলপমেন্ট বিকল্প" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>প্রস্তাবিত: পরিস্থিতি 3।</strong> Claude Code আপনার নিজের প্ল্যানে কোডিং করে, আর Think4Ever ডিজাইন, হোস্ট করা অ্যাপ ও তার ডাটাবেস এমন এক জায়গায় রাখে যা আপনার টিম শেয়ার করে।</p>

<p class="mt-4">পরিস্থিতি 3-এর জন্য Claude Code এরপর জিজ্ঞেস করে <strong>Think4Ever-এর ভেতরে কোড কীভাবে তৈরি হবে</strong>। <strong>I write it into Think4Ever</strong> বেছে নিন। তখন Claude Code প্রতিটি ফাইল সরাসরি আপনার Think4Ever ওয়ার্কস্পেসে লেখে। অন্য বিকল্পগুলো কোডিং Think4Ever এজেন্টদের হাতে দেয়, যা পরিস্থিতি 1 এবং Think4Ever AI ক্রেডিট ব্যবহার করে।</p>

<p class="mt-4">Claude Code তবু লোকালি ফাইল লেখা শুরু করলে তাকে বলুন <em>"লোকালি নয়"</em>। সে জিজ্ঞেস করে লোকাল স্ক্যাফোল্ড মুছবে কি না এবং Think4Ever-এ লেখায় ফেরে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="কোড কীভাবে তৈরি হবে বেছে নেওয়া" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ধাপ 3: অ্যাপ তৈরি, টেস্ট ও চালান</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>ডেভেলপমেন্ট শুরু করুন।</strong> Claude Code-কে তৈরি শুরু করতে বলুন। সে আপনার Think4Ever প্রজেক্টে ফাইল লেখে, আর লেখার সঙ্গে সঙ্গে প্রজেক্টের ফাইল এক্সপ্লোরারে সেগুলো দেখা যায়।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Think4Ever-এ ফাইল দেখা দেওয়া দেখা" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>সার্ভিস চালু করুন।</strong> Claude Code-কে সার্ভিস চালু করতে বলুন। Think4Ever অ্যাপ হোস্ট করে এবং একটি পাবলিক URL দেয় যা যে কেউ খুলতে পারে। সেই URL Claude Code-এর সঙ্গে শেয়ার করুন।</li>
<li><strong>Claude Code-কে টেস্ট করতে দিন।</strong> Claude Code পাবলিক URL ব্রাউজারে খোলে, পেজ যাচাই করে এবং পাওয়া বাগ ঠিক করে। সব ডিবাগিং Claude Code-এই হয়।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="অ্যাপ টেস্ট করছে Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>ডেমো ডেটা যোগ করুন।</strong> নতুন অ্যাপ খালি থাকে। Claude Code-কে বলুন <em>"ডেমো ডেটাও যোগ করো"</em>। ডেমোতে সে ডেমো আর্টিস্ট ও কভার আর্টসহ ট্র্যাকের একটি সিড স্ক্রিপ্ট যোগ করেছে।</li>
<li><strong>Think4Ever-কেও ইস্যু ঠিক করতে দিন।</strong> Claude Code যে কোড জমা দিয়েছে তাতে Think4Ever এজেন্ট ইস্যু শনাক্ত করতে পারে। Think4Ever থেকে সেগুলো ঠিক করতে জমা দিন। এখানে দুটি এজেন্ট একই প্রজেক্টে কাজ করে।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="একসঙ্গে কাজ করছে Think4Ever ও Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>রিভিউ ও ইটারেট করুন।</strong> পাবলিক URL খুলুন, অ্যাপ দেখুন, এবং ডিজাইন বা ফিচারের যেকোনো পরিবর্তনের জন্য Claude Code-কে বলুন।</li>
</ol>

<p class="mt-4"><strong>Claude Code কতটা ভাবে তা নিয়ন্ত্রণ করুন।</strong> Claude Code-এ আপনি এফোর্ট লেভেল সেট করতে পারেন (যেমন high, medium বা max)। বেশি এফোর্ট মানে প্রতিটি ধাপে দীর্ঘতর রিজনিং এবং বেশি টোকেন ব্যবহার।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">পরামর্শ ও সমস্যা সমাধান</h2>

<p class="mt-4"><strong>Think4Ever-এ বিল্ড করতে বলার পরও Claude Code লোকালি বিল্ড করছে।</strong> Claude Code সবসময় নির্দেশ মানে না। সে প্রথমে আপনার মেশিনে বিল্ড ও টেস্ট করে তারপর Think4Ever-এ পুশ করতে পারে। এটি না চাইলে শুরুতেই স্পষ্ট বলুন: <em>"লোকালি কিছু চালাবে না। শুধু Think4Ever-এর ভেতরে বিল্ড ও চালাও।"</em> সরে গেলে মনে করিয়ে দিন।</p>

<p class="mt-4"><strong>দুটি এজেন্ট একে অপরের কোড ওভাররাইট করছে।</strong> Claude Code ও Think4Ever এজেন্টকে একই সময়ে একই ফাইল বদলাতে দেবেন না। একটি শেষ হওয়া পর্যন্ত অপেক্ষা করুন, বা অন্যটি শুরুর আগে একটি থামান।</p>

<p class="mt-4"><strong>Think4Ever-এর অ্যাপে আমার সর্বশেষ পরিবর্তন দেখা যাচ্ছে না।</strong> Claude Code হয়তো এখনও ডিপ্লয় করছে, বা লোকালি বিল্ড করে এখনও পুশ করেনি। ডিপ্লয় শেষ হওয়া পর্যন্ত অপেক্ষা করে Think4Ever-এ আবার অ্যাপ চালান।</p>

<p class="mt-4"><strong>কোড সরানোর পর লিংক লোকাল ডাটাবেসের দিকে ইঙ্গিত করছে।</strong> প্রথমে আপনার মেশিনের জন্য লেখা কোড (ডাটাবেস লিংক, কানেকশন স্ট্রিং) Think4Ever-এ চালানোর আগে হালনাগাদ করতে হয়। Claude Code-কে বলুন Think4Ever পরিবেশের জন্য সেগুলো ঠিক করতে।</p>

<p class="mt-4"><strong>কোডিংয়ের পর Think4Ever-এর কনসেপ্ট পুরোনো হয়ে গেছে।</strong> Think4Ever-কে কোডের নতুন স্ক্যান শুরু করতে বলুন। এটি প্রজেক্ট কাঠামো ও কনসেপ্ট মিলিয়ে হালনাগাদ করে।</p>

<p class="mt-4"><strong>ভার্সন কন্ট্রোল।</strong> আপনার দুটি বিকল্প: কোড লোকালি রেখে আপনার মেশিন থেকে Git বা SVN যুক্ত করা, অথবা Think4Ever-এর ভার্সন কন্ট্রোল ব্যবহার করা। আপনার টিমের উপযোগীটি বেছে নিন।</p>

<p class="mt-4"><strong>টিম হিসেবে কাজ।</strong> সতীর্থদের Think4Ever প্রজেক্টের অ্যাক্সেস দিন। প্রত্যেকে নিজের Claude Code সেশন যুক্ত করে (ধাপ 1) এবং একে অপরের কাজ না ভেঙে সমান্তরালে কাজ করে।</p>

<p class="mt-4"><strong>অন্যান্য কোডিং এজেন্ট।</strong> Cursor, OpenAI Codex ও MCP সমর্থনকারী অন্য এজেন্ট একইভাবে যুক্ত হয় এবং একই Think MCP টুল পায়।</p>
</section>

</div>