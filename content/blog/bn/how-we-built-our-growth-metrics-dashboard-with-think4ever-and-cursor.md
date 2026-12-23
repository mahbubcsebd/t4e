---
title: "Think4Ever ও Cursor দিয়ে আমরা কীভাবে আমাদের গ্রোথ মেট্রিক্স ড্যাশবোর্ড তৈরি করলাম"
seoTitle: 'Think4Ever ও Cursor দিয়ে আমাদের গ্রোথ ড্যাশবোর্ড'
description: "Think4Ever-এ সিস্টেম ডিজাইন করুন, Cursor-কে একটি বিল্ড ব্রিফ দিন এবং ফলাফল ডিজাইনের সঙ্গে মিলিয়ে দেখুন। দুই দিনে আমাদের অভ্যন্তরীণ গ্রোথ মেট্রিক্স ড্যাশবোর্ড এভাবেই তৈরি হয়েছে।"
seoDescription: 'Think4Ever-এ সিস্টেম ডিজাইন করুন, Cursor-কে বিল্ড ব্রিফ দিন, ফলাফল ডিজাইনের সঙ্গে মেলান। দুই দিনে আমাদের গ্রোথ মেট্রিক্স ড্যাশবোর্ড এভাবেই তৈরি।'
date: "17 নভেম্বর, 2026"
readTime: "8 মিনিটের পড়া"
category: "প্রোডাক্ট"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Think4Ever-এর প্রতিটি অভ্যন্তরীণ টুল শুরু হয় Think4Ever-এ একটি ডিজাইন হিসেবে এবং শেষ হয় একটি AI কোডিং এজেন্টের লেখা কোড হিসেবে। আমরা Think4Ever-এ সিস্টেম ডিজাইন করি, তারপর কাজের উপযোগী এজেন্টকে একটি বিল্ড ব্রিফ দিই: Codex, Claude, অথবা এই লেখায়, Cursor।</p>
<p class="mt-4">এখানে একটি বাস্তব উদাহরণ: আমাদের লিডারশিপ টিম Think4Ever কীভাবে বাড়ছে তা দেখতে যে ড্যাশবোর্ড ব্যবহার করে। এটি আমাদের <a href="/bn/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think-এ ডিজাইন, Codex-এ কোড</a> টিউটোরিয়ালের একই প্যাটার্ন অনুসরণ করে, শুধু কোড লিখেছে Cursor।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="সমাপ্ত ড্যাশবোর্ড: সব ডেটা সোর্স এক জায়গায়।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">সমাপ্ত ড্যাশবোর্ড: সব ডেটা সোর্স এক জায়গায়।</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">সমস্যা: আমাদের সংখ্যাগুলো আটটি জায়গায় ছড়ানো ছিল</h2>
<p>আমাদের গ্রোথ ডেটা আটটি টুলে ছড়িয়ে ছিল, প্রতিটি ফানেলের ভিন্ন অংশ মাপত, সংখ্যাগুলো একে অপরের সঙ্গে মিলে যেত আর সেগুলো ডিডুপ্লিকেট করার সহজ উপায় ছিল না। লিডারশিপ চেয়েছিল অ্যাকুইজিশন ও কনভার্সন কেমন চলছে, এবং কেউ বিজ্ঞাপন দেখার মুহূর্ত থেকে প্রজেক্ট তৈরি করা পর্যন্ত সবচেয়ে বড় ঘর্ষণ কোথায়, তার একটি ভিউ।</p>
<p class="mt-4">তাই আমরা একটি একক ড্যাশবোর্ড তৈরির সিদ্ধান্ত নিলাম, যা:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>প্রতি মাসের নতুন অ্যাকাউন্ট এবং বিজ্ঞাপনের ইমপ্রেশন থেকে প্রজেক্ট তৈরি পর্যন্ত পূর্ণ ফানেল ট্র্যাক করে</li>
<li>প্ল্যাটফর্ম অনুযায়ী বিজ্ঞাপন খরচ এবং চ্যানেল অনুযায়ী ল্যান্ডিং পেজ ভিজিট দেখায়</li>
<li>HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn ও Google Ads থেকে ডেটা টানে</li>
<li>কোম্পানির সিঙ্গল সাইন-অনের মাধ্যমে শুধু আমাদের টিমকে সাইন ইন করতে দেয়</li>
</ul>
<p class="mt-4">ভেতরে প্রত্যেকের তিনটি রোলের একটি থাকে:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">রোল</th><th class="py-3 px-4 font-bold border-b border-gray-200">কারা</th><th class="py-3 px-4 font-bold border-b border-gray-200">কী করতে পারে</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">যে টিম ড্যাশবোর্ড তৈরি করে</td><td class="py-3 px-4">সবকিছু: ডেটা সোর্স যুক্ত ও সিঙ্ক করা, ডেটা এডিট করা এবং লিডারশিপের জন্য মেট্রিক প্রস্তুত করা</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">লিডারশিপ এবং যাদের সংখ্যাগুলো দরকার</td><td class="py-3 px-4">প্রতিটি মেট্রিক দেখা</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">মার্কেটিং টিম</td><td class="py-3 px-4">একজন রিডার যা যা করতে পারে, সঙ্গে অ্যাড লোডার: একবার একটি বিজ্ঞাপন আপলোড করে Meta, LinkedIn ও Google Ads-এ পাবলিশ করা</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ধাপ 1: Think4Ever-এ ডিজাইন করুন</h2>
<p>আমরা কোড এডিটরে শুরু করিনি। শুরু করেছি Think4Ever-এ, Design from intent দিয়ে।</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>লক্ষ্য বর্ণনা করুন।</strong> আমরা যে মেট্রিক চাই, সেগুলোকে কীভাবে সেকশনে ভাগ করব, কারা ড্যাশবোর্ড ব্যবহার করবে এবং "সম্পন্ন" দেখতে কেমন, তা লিখে রেখেছি।</li>
<li><strong>বড় সিদ্ধান্তগুলো আগে ঠিক করুন।</strong> Think4Ever শুরুতেই খোলা প্রশ্নগুলো তুলেছে: ডেটা কত ঘন ঘন রিফ্রেশ হবে, কোন ডাটাবেস ব্যবহার করব, অ্যাক্টিভ ইউজার কীভাবে সংজ্ঞায়িত হবে এবং প্রতিটি ডেটা সোর্স কীভাবে যুক্ত হবে।</li>
<li><strong>রিকোয়ারমেন্টের প্রশ্নের উত্তর দিন।</strong> তিন দফায় আমরা মেট্রিকের সংজ্ঞা, তারিখের পরিসর ও অ্যাক্সেসের নিয়ম পাকা করেছি। যেখানে পছন্দ গুরুত্বপূর্ণ ছিল না, শুধু সেখানেই AI-কে ঠিক করতে দিয়েছি।</li>
<li><strong>ব্লুপ্রিন্ট অনুমোদন করুন।</strong> আমরা লক্ষ্য, রোল, রুল, ওয়ার্কফ্লো ও টেকনিক্যাল সিদ্ধান্ত রিভিউ করে Approve &amp; Build ক্লিক করেছি।</li>
<li><strong>স্ক্রিন রিভিউ করুন।</strong> Think4Ever সাইন-ইন থেকে টাইমলাইন নোট পর্যন্ত নয়টি স্ক্রিনই তৈরি করেছে। কোড থাকার আগেই আমরা Preview Designs-এ সেগুলো দেখেছি এবং ফাঁক ঠিক করেছি।</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="রিকোয়ারমেন্ট: কোডের আগেই সম্মত লক্ষ্য, রোল ও ফিচার।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">রিকোয়ারমেন্ট: কোডের আগেই সম্মত লক্ষ্য, রোল ও ফিচার।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Think4Ever-এ ব্লুপ্রিন্ট: ড্যাশবোর্ডের প্রতিটি স্ক্রিন ও ব্লক।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever-এ ব্লুপ্রিন্ট: ড্যাশবোর্ডের প্রতিটি স্ক্রিন ও ব্লক।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="তৈরি হওয়া নয়টি স্ক্রিন, রিভিউয়ের জন্য প্রস্তুত।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">তৈরি হওয়া নয়টি স্ক্রিন, রিভিউয়ের জন্য প্রস্তুত।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Think4Ever-এ ডিজাইন করা Data Sources স্ক্রিন।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever-এ ডিজাইন করা Data Sources স্ক্রিন।</figcaption>
</figure>
<p class="mt-4">ফল ছিল একটি একক সত্যের উৎস: প্রতিটি মেট্রিক সংজ্ঞায়িত এবং প্রতিটি স্ক্রিন সম্মত। এটিই পরের ধাপকে দ্রুত করেছে।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ধাপ 2: ডিজাইন Cursor-কে দিন</h2>
<p>ডিজাইন অনুমোদিত হওয়ার পর আমরা Cursor-কে কোড লিখতে দিয়েছি। Cursor MCP-র মাধ্যমে সরাসরি Think4Ever থেকে ডিজাইন পড়ে, তাই কপি-পেস্ট করা স্পেকে কিছু হারায় না। আমাদের <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP ডকস</a> ব্যাখ্যা করে কীভাবে Claude, Codex ও Cursor যুক্ত করবেন।</p>
<p class="mt-4"><strong>Cursor একবারই যুক্ত করুন।</strong> প্রজেক্টে MCP &amp; Tools খুলে একটি অ্যাক্সেস টোকেন তৈরি করুন। Cursor-এর MCP সেটিংসে Think4Ever সার্ভার যোগ করুন, Cursor রিস্টার্ট করুন এবং দেখুন Think4Ever টুলগুলো লোড হয়েছে কি না। ধাপগুলো আমাদের <a href="/bn/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think-এ ডিজাইন, Codex-এ কোড</a> টিউটোরিয়ালের মতোই।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="Think4Ever আপনাকে Cursor সেটআপ স্নিপেট দেয়। আপনার টোকেন শুধু একবারই দেখানো হয়।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever আপনাকে Cursor সেটআপ স্নিপেট দেয়। আপনার টোকেন শুধু একবারই দেখানো হয়।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Cursor-এ যুক্ত হওয়া Think4Ever।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor-এ যুক্ত হওয়া Think4Ever।</figcaption>
</figure>
<p class="mt-4"><strong>বিল্ড ব্রিফ কপি করুন।</strong> UI Designs-এ Build UI ক্লিক করে ব্রিফ কপি করুন। এটি এজেন্টকে বলে কোড লেখার আগে কনসেপ্ট, টেকনিক্যাল রিকোয়ারমেন্ট ও স্ক্রিন ডিজাইন লোড করতে।</p>
<p class="mt-4"><strong>খালি ফোল্ডারে শুরু করুন।</strong> আমরা Cursor-এ একটি নতুন ফোল্ডার খুলে ব্রিফ পেস্ট করেছি এবং Cursor-কে ডিজাইন টেনে আনতে দিয়েছি।</p>
<p class="mt-4">সেখান থেকে Cursor একটি Node.js ও Express অ্যাপ তৈরি করেছে, MySQL ডাটাবেস ও সাধারণ JavaScript ফ্রন্টএন্ডসহ। এটি ডেটা সোর্স যুক্ত করেছে এবং অনুমোদিত ডিজাইনের বিপরীতে প্রতিটি স্ক্রিন বানিয়েছে। বিল্ড Cursor-এ চলে, তাই Think4Ever ক্রেডিট ব্যবহার হয় না।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Think4Ever ডিজাইন থেকে ড্যাশবোর্ড তৈরি করছে Cursor।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever ডিজাইন থেকে ড্যাশবোর্ড তৈরি করছে Cursor।</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">কোড ফিরিয়ে আনা</h3>
<p>ডিজাইন ও কোড তালমিলিয়ে রাখতে আমরা Think4Ever-এর ভার্সন কন্ট্রোলের মাধ্যমে প্রজেক্টকে GitHub-এর সঙ্গে যুক্ত করেছি। Cursor থেকে একটি push এবং Think4Ever-এ একটি pull, আর Think4Ever কোড পড়ে Cursor যা তৈরি করেছে তা ম্যাপ করেছে।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="GitHub-এ ড্যাশবোর্ডের কোড।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">GitHub-এ ড্যাশবোর্ডের কোড।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="Think4Ever কোড ফেরত পড়ে এবং ডিজাইনের সঙ্গে ম্যাপ করে।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever কোড ফেরত পড়ে এবং ডিজাইনের সঙ্গে ম্যাপ করে।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="অংশগুলো কীভাবে খাপ খায়: ড্যাশবোর্ড পড়ার আগে প্রতিটি সোর্স একটি ডাটাবেসে জমা হয়।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">অংশগুলো কীভাবে খাপ খায়: ড্যাশবোর্ড পড়ার আগে প্রতিটি সোর্স একটি ডাটাবেসে জমা হয়।</figcaption>
</figure>
<p class="mt-4">Think4Ever আমাদের নিজস্ব বিল্ড রুলের বিপরীতেও কোড যাচাই করেছে। এটি চিহ্নিত করেছে যে API রুটগুলো আলাদা ফোল্ডারে না থেকে একটি সার্ভার ফাইলেই আছে। এখনকার জন্য একটি অভ্যন্তরীণ টুলে তা ঠিক আছে, আর এটি বড় হওয়ার আগে ভাগ করা উচিত কি না তা আমাদের প্রোডাকশন হার্ডেনিং রিভিউ জানাবে।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ধাপ 3: ডিজাইনের বিপরীতে যাচাই করুন</h2>
<p>যেহেতু ডিজাইন Think4Ever-এ থাকে, "কাজ কি শেষ?"-এর একটি স্পষ্ট উত্তর আছে। আমরা Cursor-কে তার কাজ ব্লুপ্রিন্টের বিপরীতে যাচাই করতে বলেছি:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>ডিজাইনের প্রতিটি স্ক্রিনের একটি পেজ আছে</li>
<li>কোডের মেট্রিক সংজ্ঞাগুলো আমাদের সম্মত সংজ্ঞার সঙ্গে মেলে</li>
<li>রোল কার্যকর: রিডাররা ডেটা এডিট বা সোর্স সিঙ্ক করতে পারে না</li>
<li>প্রতিটি চার্টের empty, loading ও error অবস্থা আছে</li>
<li>পরিষ্কার চেকআউট থেকে টেস্ট ও বিল্ড পাস করে</li>
</ul>
<p class="mt-4">কোড যখন ডিজাইন থেকে সরে গেছে, আমরা এজেন্টের সঙ্গে তর্ক করিনি। আমরা তাকে বলেছি Think4Ever থেকে প্রাসঙ্গিক স্ক্রিন ও রুল আবার লোড করে ফাঁক ঠিক করতে। কোনো পরিবর্তন চাইলে আমরা প্রথমে ডিজাইনে তা করেছি, তারপর Cursor-কে হালনাগাদ ব্রিফ থেকে আবার বানাতে বলেছি।</p>
<p class="mt-4">প্রথম প্রম্পট থেকে এমন একটি ড্যাশবোর্ড পর্যন্ত যা টিম প্রতিদিন ব্যবহার করে, লেগেছে দুই দিন, টিমের সদস্যদের সমান্তরালে করা পরিবর্তনসহ।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">একটি ডিজাইন, অনেক কোডিং এজেন্ট</h2>
<p>ড্যাশবোর্ড একবারের কাজ নয়। আমাদের তৈরি প্রতিটি অভ্যন্তরীণ টুল একই লুপ অনুসরণ করে: Think4Ever-এ ডিজাইন, কাজের উপযোগী যেকোনো AI কোডিং এজেন্ট দিয়ে বিল্ড, এবং ফলাফল ডিজাইনের বিপরীতে যাচাই।</p>
<p class="mt-4">এতে আমরা কাজের ধরন না বদলেই প্রজেক্ট অনুযায়ী এজেন্ট বেছে নিতে পারি: এডিটরে থাকতে চাইলে Cursor, দীর্ঘ স্বয়ংক্রিয় রানের জন্য Codex, আর একটি টুল রিভিউ করে তার লজিকের ফাঁক খুঁজতে Claude। বিল্ডার হিসেবে Claude Code ব্যবহার করতে আমাদের <a href="/bn/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Think-এ ডিজাইন, Claude-এ কোড</a> টিউটোরিয়াল দেখুন। ডিজাইন, রুল ও চেকলিস্ট একই থাকে।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Think4Ever-এর একটি ডিজাইন প্রতিটি কোডিং এজেন্টকে খাবার জোগায়।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever-এর একটি ডিজাইন প্রতিটি কোডিং এজেন্টকে খাবার জোগায়।</figcaption>
</figure>
<p class="mt-4">এভাবে তৈরি আমাদের অন্য টুলের মধ্যে আছে আমাদের আর্লি বিল্ডার প্রোগ্রামের একটি টুল এবং Research Hub, যা ট্র্যাক করে আমরা কী করেছি আর কী এখনও বাকি।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">আমরা কী শিখলাম</h2>
<p><strong>কোডের আগে মেট্রিক সংজ্ঞায়িত করুন।</strong> ড্যাশবোর্ডের বেশিরভাগ বাগ সংজ্ঞার বাগ। রিকোয়ারমেন্টের সময় অ্যাক্টিভ ইউজার কাকে বলে তা ঠিক করায় আমাদের রিওয়ার্ক বেঁচেছে।</p>
<p class="mt-4"><strong>প্রম্পট নয়, ডিজাইন বদলান।</strong> কিছু বদলাতে হলে Think4Ever-এ হালনাগাদ করে আবার বিল্ড করুন। ডিজাইনই সত্যের উৎস থাকে।</p>
<p class="mt-4"><strong>ব্রিফ তাজা রাখুন।</strong> ডিজাইন বদলালে বা প্রজেক্ট পাল্টালে আবার কপি করুন, নইলে এজেন্ট পুরোনো ভার্সন থেকে কাজ করে।</p>
<p class="mt-4"><strong>টোকেনকে পাসওয়ার্ডের মতো দেখুন।</strong> সেগুলো কোড ও স্ক্রিনশটের বাইরে রাখুন, আর যেটি ফাঁস হয় তা বাতিল করুন।</p>
<p class="mt-4"><strong>প্রতিটি টুল তার সেরা কাজে ব্যবহার করুন।</strong> আগের চেয়ে বেশি AI এজেন্ট আছে। কাজ হলো জানা কোনটি কোন কাজের জন্য উপযুক্ত এবং সেগুলোকে যুক্ত করা। Think4Ever সেই সংযোগ সহজ করে এবং কনটেক্সট হারিয়ে যাওয়া ঠেকায়।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">নিজে চেষ্টা করুন</h2>
<p>যে অভ্যন্তরীণ টুলটি আপনি পিছিয়ে রেখেছেন, তাদের একটি বেছে নিন। Think4Ever-এ ডিজাইন করুন, আপনার প্রিয় কোডিং এজেন্ট যুক্ত করুন এবং ব্রিফ থেকে তাকে তৈরি করতে দিন। আপনি 500 ক্রেডিটসহ <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">বিনামূল্যে শুরু</a> করতে পারেন।</p>
<p class="mt-4">ধাপে ধাপে সেটআপ চান? আমাদের টিউটোরিয়াল দেখুন, <a href="/bn/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think-এ ডিজাইন, Codex-এ কোড</a>। একই ধাপ Cursor-এর জন্যও কাজ করে।</p>
</section>
</div>
