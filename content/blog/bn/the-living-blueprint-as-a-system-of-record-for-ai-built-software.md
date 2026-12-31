---
title: "কনটেক্সট মানেই উদ্দেশ্য নয়: AI-নির্মিত সফটওয়্যারের সিস্টেম অফ রেকর্ড হিসেবে জীবন্ত ব্লুপ্রিন্ট"
seoTitle: 'কনটেক্সট মানেই উদ্দেশ্য নয়: জীবন্ত ব্লুপ্রিন্ট'
description: "একটি জীবন্ত, অনুমোদিত ব্লুপ্রিন্ট কীভাবে AI কোডিং এজেন্টের পরিপূরক, এবং কোড সার্চ ও স্বয়ংক্রিয়ভাবে তৈরি রিপো উইকি থেকে এটি কেন আলাদা: AI-নির্মিত সফটওয়্যারের জীবন্ত ডকুমেন্টেশন।"
seoDescription: 'জীবন্ত, অনুমোদিত ব্লুপ্রিন্ট কীভাবে AI কোডিং এজেন্টের পরিপূরক, আর কোড সার্চ ও স্বয়ংক্রিয় রিপো উইকি থেকে কেন আলাদা: AI-নির্মিত সফটওয়্যারের জীবন্ত ডকুমেন্টেশন।'
date: "20 অক্টোবর, 2026"
readTime: "8 মিনিটের পড়া"
category: "আর্কিটেকচার"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">কনটেক্সট মানেই উদ্দেশ্য নয়: AI-নির্মিত সফটওয়্যারের সিস্টেম অফ রেকর্ড হিসেবে জীবন্ত ব্লুপ্রিন্ট</h2>
<p class="text-lg font-medium text-gray-700 mb-6">একটি জীবন্ত, অনুমোদিত ব্লুপ্রিন্ট কীভাবে AI কোডিং এজেন্টের পরিপূরক, এবং কোড সার্চ ও স্বয়ংক্রিয়ভাবে তৈরি রিপোজিটরি উইকি থেকে এটি কেন ভিন্ন ক্যাটাগরির। একে ভাবুন AI-নির্মিত সফটওয়্যারের জীবন্ত ডকুমেন্টেশন হিসেবে</p>

<p>AI কোড সস্তা করেছে। কোড সঠিক করেনি।</p>

<p class="mt-4">একজন ডেভেলপার এখন Claude Code বা Cursor-কে অর্ডার স্ক্রিনে ডিসকাউন্ট ফিচার চাইতে পারেন এবং এক সেশনে একটি কার্যকর এন্ডপয়েন্ট, একটি UI ও টেস্ট পেয়ে যান। কঠিন অংশ সরে গেছে। প্রশ্নটি আর &ldquo;আমরা কি এটা লিখতে পারি?&rdquo; নয়, বরং &ldquo;আমরা কি এটাই বানাতে সম্মত হয়েছিলাম, এটি কি বাকি সিস্টেমের সঙ্গে খাপ খায়, আর শিপ করা নিরাপদ তা কি আমরা প্রমাণ করতে পারি?&rdquo; কোডিং এজেন্ট কাজ করে তার সেশনে যা আছে তা থেকে। মানুষ প্রত্যেকে সিস্টেমের নিজের অংশটুকু দেখে। কারও কাছেই সিস্টেম কেমন হওয়ার কথা তার একটি শেয়ার করা, অনুমোদিত রেকর্ড নেই।</p>

<p class="mt-4">সেই রেকর্ডকেই Think4Ever বলে <strong>জীবন্ত ব্লুপ্রিন্ট</strong>। এই লেখায় ব্যাখ্যা করা হয়েছে এতে কী আছে, ডেলিভারি টিমের প্রতিটি পার্সোনা এটি দিয়ে কী করে, টিমগুলো ইতিমধ্যে যেসব কোডিং এজেন্ট ব্যবহার করে তাতে এটি কীভাবে যুক্ত হয়, এবং Sourcegraph ও DeepWiki-এর মতো কোড ইন্টেলিজেন্স টুল থেকে এটি কেন ভিন্ন ক্যাটাগরির, যদিও তিনটিই একটি কোডবেস নিয়ে প্রশ্নের উত্তর দিতে পারে।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">জীবন্ত ব্লুপ্রিন্ট কী</h2>
<p>প্রতিটি Think4Ever প্রজেক্ট একই সংযুক্ত, রিভিউযোগ্য আর্টিফ্যাক্টের সেট তৈরি করে, তা শুরু হোক ব্যবসায়িক উদ্দেশ্যের একটি বাক্য থেকে (<strong>Design from intent</strong>) বা একটি বিদ্যমান রিপোজিটরি থেকে (<strong>Analyze existing code</strong>)। পাঁচটি পরিবারে তেরোটি আর্টিফ্যাক্ট আছে:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">পরিবার</th>
<th class="px-6 py-3 border border-gray-200">আর্টিফ্যাক্ট</th>
<th class="px-6 py-3 border border-gray-200">যে প্রশ্নের মীমাংসা করে</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">উদ্দেশ্য</td>
<td class="px-6 py-4 border border-gray-200">রিকোয়ারমেন্ট, কনসেপ্ট ম্যাপ, ফাংশনাল আর্কিটেকচার</td>
<td class="px-6 py-4 border border-gray-200">আমরা কী বানাচ্ছি, এবং কার জন্য?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">আচরণ</td>
<td class="px-6 py-4 border border-gray-200">বিজনেস ফ্লো, বিজনেস রুল, রোল ও পারমিশন</td>
<td class="px-6 py-4 border border-gray-200">এটি কীভাবে কাজ করা উচিত, এবং কী সবসময় সত্য থাকতে হবে?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">কাঠামো</td>
<td class="px-6 py-4 border border-gray-200">ডেটা অবজেক্ট, ইন্টিগ্রেশন ম্যাপ ও API, টেকনিক্যাল আর্কিটেকচার ও ডায়াগ্রাম</td>
<td class="px-6 py-4 border border-gray-200">এটি কী দিয়ে তৈরি, এবং ডেটা কোথায় যায়?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">অভিজ্ঞতা</td>
<td class="px-6 py-4 border border-gray-200">UI ডিজাইন</td>
<td class="px-6 py-4 border border-gray-200">মানুষ কী দেখবে?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">ডেলিভারি ও নিশ্চয়তা</td>
<td class="px-6 py-4 border border-gray-200">রিকোয়ারমেন্ট ডকুমেন্ট, রোডম্যাপ ও বিল্ড প্ল্যান, প্রোডাকশন রেডিনেস রিপোর্ট</td>
<td class="px-6 py-4 border border-gray-200">আমরা কী শিপ করব, কোন ক্রমে, এবং তা কি প্রস্তুত?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">তিনটি বৈশিষ্ট্য একে ডকুমেন্টেশনের চেয়ে বেশি কিছু করে তোলে:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>এটি অনুমোদিত, শুধু জেনারেট করা নয়।</strong> রিকোয়ারমেন্ট ThinkBrain আপনার উদ্দেশ্য ও উত্তর থেকে তৈরি করে, তারপর মানুষ তা রিভিউ করে, ছাঁটাই করে ও অনুমোদন করে। বিজনেস রুল সহজ ভাষায় এবং একটি সংক্ষিপ্ত এক্সপ্রেশনে লেখা হয়, সঙ্গে টাইপ, তীব্রতা ও লঙ্ঘনে আচরণ। &ldquo;Username is the unique business key&rdquo;-র মতো একটি রুলে থাকে <code>!exists(user, user.username)</code> এক্সপ্রেশন, রেজিস্ট্রেশন ও প্রোফাইল ফ্লোর সঙ্গে লিংক, এবং ভাঙলে 400 রিজেকশনের নির্দেশ। এটি এমন কিছু যাতে একজন বিজনেস ওনার সই করতে পারেন আর একজন টেস্টার চালাতে পারেন।</li>
<li><strong>এটি সংযুক্ত।</strong> কনসেপ্ট ব্লক স্ক্রিন, ফ্লো, ডেটা অবজেক্ট ও রুলের সঙ্গে লিংক করা। একটি ব্লক বদলালে কোড লেখার আগেই দেখতে পাবেন কোন ফ্লো, রুল ও অবজেক্ট প্রভাবিত হয়।</li>
<li><strong>এটি দুই দিকেই জীবন্ত।</strong> কোড থেকে শুরু করলে যে সিস্টেমের কখনও ব্লুপ্রিন্ট ছিল না তার ব্লুপ্রিন্ট উদ্ধার হয়। উদ্দেশ্য থেকে শুরু করলে কোডের আগেই ব্লুপ্রিন্ট তৈরি হয়। যেভাবেই হোক, বাইরে কোড বদলের পর রিস্ক্যান করলে ব্লুপ্রিন্ট আবার তালে ফেরে, আর রিকোয়ারমেন্ট ডকুমেন্ট এক Rebuild-এ বর্তমান অবস্থা থেকে নতুন করে তৈরি হয়।</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Concept Ready সামারি: একটি AI রিটায়ারমেন্ট প্ল্যানারের জন্য উদ্দেশ্যের একটি অনুচ্ছেদ থেকে 75টি ব্লুপ্রিন্ট আইটেম তৈরি হয়েছে" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Concept Ready সামারি: একটি AI রিটায়ারমেন্ট প্ল্যানারের জন্য উদ্দেশ্যের একটি অনুচ্ছেদ থেকে 75টি ব্লুপ্রিন্ট আইটেম তৈরি হয়েছে।</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">একটি ব্লুপ্রিন্ট, ছয়টি পার্সোনা</h2>
<p>একই আর্টিফ্যাক্ট একেবারে ভিন্ন ভিন্ন মানুষের কাজে লাগে। তফাত শুধু প্রথম ক্লিকে।</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">ডেভেলপার: &ldquo;প্রতিটি এজেন্টকে আপনার প্রোডাক্ট বারবার বোঝানো বন্ধ করুন।&rdquo;</h3>
<p>ডেভেলপারের কষ্ট প্রতিটি এজেন্ট সেশনের প্রথম বিশ মিনিট: ডেটা মডেল, রুল ও স্ক্রিন নতুন করে বর্ণনা করা, তারপর এজেন্ট স্কিমা উদ্ভাবন করলে বা কলার ভাঙলে তাকে ধরা। MCP-র মাধ্যমে ব্লুপ্রিন্ট যুক্ত থাকলে এজেন্ট আন্দাজ না করে কনসেপ্ট, ডেটা অবজেক্ট, রুল ও পরিকল্পিত UI তুলে আনে। উত্তরাধিকারসূত্রে পাওয়া রিপোজিটরিতে ডেভেলপার কোড পড়ার আগে ব্লক সামারি ও বিজনেস ফ্লো পড়েন।</p>
<p class="mt-2 text-sm text-gray-500"><strong>প্রথমে খোলেন:</strong> কনসেপ্ট ম্যাপ ও সামারি, ডেটা অবজেক্ট, বিজনেস রুল, UI ডিজাইন। <strong>ফলাফল:</strong> কম বারবার প্রম্পট ও রিওয়ার্ক, স্কিমা উদ্ভাবন বন্ধ করা এজেন্ট, এবং তাদের পরিচিত এডিটরেই দ্রুততর অনবোর্ডিং।</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">আর্কিটেক্ট ও টেক লিড: &ldquo;আপনার আর্কিটেকচার প্রতিটি এজেন্টের ওপর কার্যকর।&rdquo;</h3>
<p>দশটি এজেন্ট সমান্তরালে কোড লিখলে আর্কিটেকচার এক সেশন করে ড্রিফট করে, আর একবার আঁকা ডায়াগ্রাম পরের স্প্রিন্টেই পুরোনো। ব্লুপ্রিন্ট ERD, API কন্ট্রাক্ট, ইন্টিগ্রেশন ম্যাপ ও নামযুক্ত রুলকে এমন সত্যের উৎস করে যা প্রতিটি এজেন্ট পড়ে। পরিবর্তন অনুমোদনের আগে ব্লুপ্রিন্টে প্রভাব যাচাই হয়, আর প্রতিটি রিলিজের আগে প্রোডাকশন হার্ডেনিং চলে।</p>
<p class="mt-2 text-sm text-gray-500"><strong>প্রথমে খোলেন:</strong> টেকনিক্যাল আর্কিটেকচার, ডেটা অবজেক্ট, ইন্টিগ্রেশন ম্যাপ, কনসেপ্ট ম্যাপ। <strong>ফলাফল:</strong> ডকুমেন্ট করার বদলে কার্যকর করা আর্কিটেকচার, এবং লেগেসি সিস্টেমের নিরাপদতর রিফ্যাক্টরিং ও আধুনিকীকরণ।</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">প্রোডাক্ট ও বিজনেস ম্যানেজার: &ldquo;উদ্দেশ্য অনুমোদন করুন। জানুন তা তৈরি হয়েছে।&rdquo;</h3>
<p>রিকোয়ারমেন্ট স্লাইড, টিকিট ও কোডের মধ্যে ড্রিফট করে, আর যা শিপ হলো তা অনুমোদিতের সঙ্গে মেলে কি না যাচাইয়ের উপায় প্রায় থাকে না। ম্যানেজাররা সহজ ভাষায় কাজ করেন: উদ্দেশ্য, সফলতা ও ব্যর্থতার পথসহ ফ্লো, তীব্রতাসহ রুল, এবং ক্লিক করা যায় এমন UI প্রিভিউ। তারা ধাপে ধাপে বিল্ড প্ল্যান অনুমোদন করেন, আর প্রতিটি রুল যে কোড নিয়ন্ত্রণ করে সেখানে ট্রেস করা হয়।</p>
<p class="mt-2 text-sm text-gray-500"><strong>প্রথমে খোলেন:</strong> রিকোয়ারমেন্ট, বিজনেস ফ্লো, বিজনেস রুল, UI ডিজাইন। <strong>ফলাফল:</strong> যা শিপ হয় তা অনুমোদিতের সঙ্গে মেলে, দেরিতে কম চমক।</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, নিরাপত্তা, রিস্ক ও কমপ্লায়েন্স: &ldquo;শুধু ডিফ নয়, সিস্টেম রিভিউ করুন।&rdquo;</h3>
<p>রিভিউয়ারদের ক্রমশ এমন AI-নির্মিত কোডে সাইন-অফ করতে বলা হচ্ছে যা কেউ ডকুমেন্ট করেনি। ব্লুপ্রিন্ট তাদের দেয় এমন বিজনেস ফ্লো যার ব্যর্থতার পথ তৈরি টেস্ট আউটলাইন, এমন রুল যার লঙ্ঘনের আচরণই প্রত্যাশিত ফলাফল, একবারে একটি রোল পরীক্ষা করার রোল-ও-পারমিশন ম্যাট্রিক্স, ডেটা ফ্লো ও সিকিউরিটি ডায়াগ্রাম, এবং তীব্রতা অনুযায়ী সাজানো ফাইন্ডিংসহ একটি রেডিনেস রিপোর্ট।</p>
<p class="mt-2 text-sm text-gray-500"><strong>প্রথমে খোলেন:</strong> বিজনেস ফ্লো, বিজনেস রুল, রোল ও পারমিশন, রেডিনেস রিপোর্ট। <strong>ফলাফল:</strong> রিভিউ ও অডিটের প্রমাণ, এবং যে কোড তারা লেখেননি তাতে দৃশ্যমানতা।</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">বিজনেস লিডার: &ldquo;নিয়ন্ত্রণ না হারিয়ে AI ডেভেলপমেন্ট স্কেল করুন।&rdquo;</h3>
<p>CIO, CTO ও CFO-রা AI টুল ও আউটসোর্সড ডেলিভারিতে অর্থ দেন, আউটপুট সুসঙ্গত বা নিরাপদ কি না তার স্পষ্ট ধারণা ছাড়াই, আর সিস্টেমের জ্ঞান আটকে থাকে মানুষ, ভেন্ডর ও চ্যাট ইতিহাসে। ব্লুপ্রিন্ট টিম, ভেন্ডর ও এজেন্ট জুড়ে একটি নিয়ন্ত্রিত রেকর্ড। লিডাররা প্রতিটি রিলিজ ক্যান্ডিডেটে রেডিনেস স্কোর ও গ্রেড দেখেন, Concept Summary পড়েন, এবং বাজেটের পরে নয়, আগেই রোডম্যাপ ধাপ চান।</p>
<p class="mt-2 text-sm text-gray-500"><strong>প্রথমে খোলেন:</strong> প্রোডাকশন রেডিনেস রিপোর্ট, রিকোয়ারমেন্ট ডকুমেন্ট, রোডম্যাপ ধাপ। <strong>ফলাফল:</strong> নিয়ন্ত্রণসহ AI বিনিয়োগের রিটার্ন, এবং কোম্পানির কাছেই থাকা জ্ঞান।</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">কনসাল্টিং ও ডেলিভারি পার্টনার: &ldquo;বুঝুন, এনকোড করুন, তৈরি করুন, পরিচালনা করুন।&rdquo;</h3>
<p>পার্টনাররা প্রতিটি এনগেজমেন্টে ডিসকভারি পুনরাবৃত্তি করে এবং অ্যাডভাইজরি ও ডেলিভারি টিমের মধ্যে কনটেক্সট হারায়। ব্লুপ্রিন্ট দিয়ে তারা প্রথম সপ্তাহেই ক্লায়েন্টের বিদ্যমান সিস্টেম ম্যাপ করে, স্লাইডে নয়, ব্লুপ্রিন্টে পরিসর সম্মত করে, এবং কোডের সঙ্গে ব্লুপ্রিন্ট ও পুনর্গঠিত স্পেক হস্তান্তর করে।</p>
<p class="mt-2 text-sm text-gray-500"><strong>প্রথমে খোলেন:</strong> ফাংশনাল আর্কিটেকচার, রিকোয়ারমেন্ট ডকুমেন্ট, বিল্ড প্ল্যান। <strong>ফলাফল:</strong> ফলাফল হিসেবে বিক্রি করা পুনরাবৃত্তিযোগ্য পদ্ধতি, ক্লায়েন্টের কাছে জ্ঞান হস্তান্তরসহ।</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">একটি পরিবর্তন, প্রতিটি পার্সোনা লুপে</h3>
<p class="text-sm leading-relaxed text-gray-700">পার্সোনারা একটি পরিবর্তনে মিলিত হয়। একজন সেলস অপারেশনস ম্যানেজার একটি রুল অনুমোদন করেন: 15%-এর বেশি ডিসকাউন্টের যেকোনো অর্ডারে সেলস ম্যানেজারের অনুমোদন লাগবে, এবং অনুমোদন অর্ডারের বিপরীতে লগ হবে। সপ্তাহ পরে একজন ডেভেলপার Claude Code-কে API-র মাধ্যমে দেওয়া পার্টনার অর্ডারের জন্য বাল্ক ডিসকাউন্ট যোগ করতে বলেন; এজেন্ট Think MCP-র মাধ্যমে রুলটি পড়ে। তার প্রস্তাব API পাথে স্বয়ংক্রিয়ভাবে 25% পর্যন্ত ডিসকাউন্ট দেয়, তাই Think4Ever দ্বন্দ্বটি চিহ্নিত করে এবং প্রাইসিং API, অর্ডার স্ক্রিন, অনুমোদনের নোটিফিকেশন ও টেস্টে তার প্রভাব দেখায়। আর্কিটেক্ট প্রভাব রিভিউ করে, সংশোধন করে ও অনুমোদন দেন। লিডার ও সিকিউরিটি রেকর্ডে সিদ্ধান্ত দেখেন, আর রিলিজের আগে হার্ডেনিং আবার চলে। কিছুই নতুন করে বোঝাতে হয়নি, আর অননুমোদিত কিছু শিপ হয়নি।</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ব্লুপ্রিন্ট কীভাবে Claude Code ও Cursor-এর পরিপূরক</h2>
<p>Think4Ever কোডিং এজেন্টকে প্রতিস্থাপন করতে চায় না। Claude Code উত্তর দেয় &ldquo;এই কোড কীভাবে লিখব?&rdquo; Think4Ever উত্তর দেয় &ldquo;এই সিস্টেম কেমন হওয়া উচিত?&rdquo; দুটি যুক্ত হয় Model Context Protocol-এর মাধ্যমে, যে ওপেন স্ট্যান্ডার্ড <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> ও <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> দুটোই বাহ্যিক টুল ও ডেটা সোর্সের সঙ্গে যুক্ত হতে ব্যবহার করে [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>]।</p>

<p class="mt-4"><strong>কৌশল।</strong> আপনি <em>MCP &amp; Tools</em>-এর মাধ্যমে একবার আপনার এজেন্টকে একটি প্রজেক্টের সঙ্গে যুক্ত করেন। তারপর Think MCP যেকোনো MCP ক্লায়েন্টকে ব্লুপ্রিন্ট পরিবেশন করে: Claude Code, Cursor, Codex, Windsurf ও আরও। এজেন্ট কনসেপ্ট, ফ্লো, রুল, ডেটা অবজেক্ট ও স্ক্রিন কাঠামোবদ্ধ ডেটা হিসেবে পড়ে। বাহ্যিক এজেন্ট আপনার নিজের সাবস্ক্রিপশনে চলে এবং Think4Ever ক্রেডিট ব্যবহার করে না।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP যেকোনো MCP ক্লায়েন্টকে ব্লুপ্রিন্ট পরিবেশন করে" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP যেকোনো MCP ক্লায়েন্টকে ব্লুপ্রিন্ট পরিবেশন করে।</figcaption>
</figure>

<p><strong>বাস্তবে কী বদলায়।</strong> একটি নথিভুক্ত Claude Code সেশনে ডেভেলপার এজেন্টকে লোকালি UI বানাতে বলেছিলেন। এজেন্ট কিছুই ডিজাইন করেনি: সে পেজ মার্কআপ, একটি গ্লোবাল স্টাইলশিট ও একটি লিখিত ডিজাইন কন্ট্রাক্টসহ কাঠামোবদ্ধ ডেটা হিসেবে 21টি সম্পূর্ণ স্ক্রিন তুলে এনে localhost-এ একটি নেভিগেট করা যায় এমন অ্যাপ পেয়েছে। এরপর সার্ভার মেথড চাইলে সে 23-এনটিটির একটি ERD ও নামযুক্ত বিজনেস রুল তুলে এনে সেগুলোর বিপরীতে কোড করেছে, নতুন করে বোঝানো ছাড়াই। এই সেশনের একটি সংক্ষিপ্ত, সিমুলেটেড সংস্করণ দেখুন: <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">একটি স্পেক, প্রতিটি এজেন্ট: Think4Ever ও MCP-র মাধ্যমে এজেন্টিক ডেভেলপার ইকোসিস্টেম একীভূতকরণ</a>।</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">প্রতিটি টুল কোথায় সবচেয়ে শক্তিশালী</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">বিষয়</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever জীবন্ত ব্লুপ্রিন্ট</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">কোড লেখা, রিফ্যাক্টর ও টেস্ট করা</td>
<td class="px-6 py-4 border border-gray-200">প্রাথমিক</td>
<td class="px-6 py-4 border border-gray-200">যে স্পেকের বিপরীতে তৈরি করতে হবে তা জোগায়</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">প্রোডাক্টের স্মৃতি</td>
<td class="px-6 py-4 border border-gray-200">প্রতিটি সেশনে একটি নতুন কনটেক্সট, সঙ্গে ডেভেলপারের লেখা ইনস্ট্রাকশন ফাইল: Claude Code-এর জন্য <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a>, Cursor-এর জন্য <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">প্রতিটি এজেন্ট ও মানুষের শেয়ার করা একটি স্থায়ী, রিভিউ করা মডেল</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">কারা পড়তে ও বদলাতে পারে</td>
<td class="px-6 py-4 border border-gray-200">ডেভেলপার</td>
<td class="px-6 py-4 border border-gray-200">ডেভেলপার, আর্কিটেক্ট, ম্যানেজার, QA, নিরাপত্তা, লিডার, পার্টনার</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">বিজনেস রুল ও অ্যাকসেপ্টেন্স ক্রাইটেরিয়া</td>
<td class="px-6 py-4 border border-gray-200">প্রম্পট বা কোডে যা আছে</td>
<td class="px-6 py-4 border border-gray-200">নামযুক্ত, অনুমোদিত রুল, তীব্রতা ও লঙ্ঘনের আচরণসহ</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">কাজের পরিকল্পনা</td>
<td class="px-6 py-4 border border-gray-200">প্রতি টাস্কে এজেন্টের প্ল্যান</td>
<td class="px-6 py-4 border border-gray-200">রোডম্যাপ ধাপ অনুযায়ী একটি বিল্ড প্ল্যান, যার প্রতিটি ধাপে পেজ, API, ডেটা, এজেন্ট ও লক্ষ্য স্ক্রিনের নাম আছে; নিশ্চিত না হওয়া পর্যন্ত কিছুই চলে না</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">রিলিজ রেডিনেস</td>
<td class="px-6 py-4 border border-gray-200">এজেন্টের লেখা টেস্ট</td>
<td class="px-6 py-4 border border-gray-200">9টি স্তম্ভে 39টি চেক, A থেকে E স্কোর, এবং Fix findings MCP-র মাধ্যমে আপনার এজেন্টের কাছে ফেরত যায়</td>
</tr>
</tbody>
</table>
</div>

<p>লুপ দুই দিকেই চলে। হার্ডেনিং ফাইন্ডিং <em>Fix findings</em>-এর মাধ্যমে Claude Code বা Cursor-এ যায়। Think4Ever-এর বাইরে বদলানো কোড রিস্ক্যান হয়, ফলে ব্লুপ্রিন্ট হালনাগাদ থাকে। টিমগুলো পছন্দের এডিটর, এজেন্ট ও মডেল রাখে; সেগুলো বদলালেও ব্লুপ্রিন্ট ধ্রুবক থাকে।</p>

<p class="mt-4"><strong>গাইড থেকে একটি ব্যবহারিক পরামর্শ:</strong> পরিকল্পিত UI-র বিপরীতে স্ক্রিন ধরে ধরে তৈরি করুন। যে টিম UI ডিজাইন এড়িয়ে যায়, তারা কোডিং টুলকে স্ক্রিন উদ্ভাবন করতে দেয়, আর সেটা চোখে পড়ে।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">কোড সার্চ ও রিপোজিটরি উইকি থেকে এটি কীভাবে আলাদা</h2>
<p>Sourcegraph ও DeepWiki ভালো প্রোডাক্ট, এবং বাস্তব প্রশ্নের উত্তর দেয়। কোন প্রশ্নের, তা স্পষ্ট করা জরুরি।</p>

<p class="mt-4"><strong>Sourcegraph</strong> একটি এন্টারপ্রাইজ কোড সার্চ ও কোড ইন্টেলিজেন্স প্ল্যাটফর্ম। এর <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise প্ল্যানে</a> আছে &ldquo;search and navigation across your entire codebase,&rdquo; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> (&ldquo;an agentic code search tool that understands natural language questions about your codebase&rdquo;), &ldquo;large-scale code changes across many repositories and code hosts&rdquo;-এর জন্য <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>, এবং একটি <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP সার্ভার</a> যা <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex ও <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a>-এর মতো এজেন্টকে ইনস্ট্যান্সের কোড সার্চের সঙ্গে যুক্ত করে, সিঙ্গল-টেন্যান্ট ক্লাউড বা সেলফ-হোস্টেড ডিপ্লয়মেন্টসহ, বছরে $16K থেকে [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]। প্রশ্ন যদি হয় &ldquo;এই ফাংশন 4,000 রিপোজিটরির কোথায় কোথায় ডাকা হয়?&rdquo; বা &ldquo;এই API কল সর্বত্র বদলাও,&rdquo; Sourcegraph তার জন্যই তৈরি।</p>

<p class="mt-4"><strong>DeepWiki</strong>, Cognition (Devin-এর পেছনের টিম) থেকে, <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">2025 সালের মে মাসে চালু হয়েছে</a> &ldquo;turn any public GitHub repo into up-to-date documentation you can talk to, for free&rdquo; হিসেবে [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]। <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Devin-এর ডকুমেন্টেশন</a> অনুযায়ী এটি &ldquo;automatically generates architecture diagrams, documentation, and links to source code&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]। এর <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP সার্ভার</a> এজেন্টদের তিনটি টুল দেয় (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> ও <code>ask_question</code>) এবং পাবলিক রিপোজিটরির জন্য বিনামূল্যে; প্রাইভেট রিপোজিটরি যায় Devin অ্যাকাউন্টের মাধ্যমে [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]। প্রশ্ন যদি হয় &ldquo;এই রিপোজিটরি দ্রুত বুঝতে সাহায্য করো,&rdquo; DeepWiki-কে হারানো কঠিন।</p>

<p class="mt-6">দুটিই <strong>কনটেক্সট ইঞ্জিন</strong>। এরা বিদ্যমান কোড পড়ে এবং তা খুঁজে আনে বা সংক্ষেপ করে। জীবন্ত ব্লুপ্রিন্ট <strong>উদ্দেশ্যের সিস্টেম অফ রেকর্ড</strong>। পার্থক্য দেখা যায় পাঁচটি জায়গায়।</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>বর্ণনামূলক বনাম নির্দেশমূলক।</strong> একটি কনটেক্সট ইঞ্জিন বলে কোড কী করে। ব্লুপ্রিন্ট আরও বলে সিস্টেম কী করার কথা, যারা দায়বদ্ধ তাদের অনুমোদনসহ। কোড যখন স্বয়ংক্রিয়ভাবে 25% পর্যন্ত পার্টনার ডিসকাউন্ট অনুমোদন করে, অথচ অনুমোদিত রুল ম্যানেজারের সই ছাড়া 15% সীমা বেঁধে দেয়, কনটেক্সট ইঞ্জিন বিশ্বস্তভাবে 25% জানায়। ব্লুপ্রিন্ট দ্বন্দ্বটি চিহ্নিত করে।</li>
<li><strong>উদ্ভূত বনাম মালিকানাধীন।</strong> কোড থেকে তৈরি উইকি কোড থেকেই আবার তৈরি হয়; কোড এখনও প্রতিফলিত করেনি এমন সিদ্ধান্ত সে ধারণ করতে পারে না। ব্লুপ্রিন্ট আর্টিফ্যাক্ট বিজনেস ওনার, আর্কিটেক্ট ও নিরাপত্তা দ্বারা রিভিউ, এডিট ও অনুমোদিত হয়, এবং কোড বদলালেও টিকে থাকে।</li>
<li><strong>শুধু ব্রাউনফিল্ড বনাম দুই দিকেই।</strong> কোড ইন্টেলিজেন্সের কোড লাগে। ব্লুপ্রিন্ট শুরু হতে পারে উদ্দেশ্যের একটি অনুচ্ছেদ থেকে, এক লাইন কোড থাকার আগেই (রিটায়ারমেন্ট-প্ল্যানার উদাহরণে: 23টি কনসেপ্ট ব্লক, 20টি ডেটা অবজেক্ট, 11টি বিজনেস ফ্লো, 9টি বিজনেস রুল, 8টি ইন্টিগ্রেশন ও 4টি রোল), অথবা একটি বিদ্যমান রিপোজিটরি থেকে। দুটিই একই মডেলে এসে পৌঁছায়।</li>
<li><strong>ডেভেলপার দর্শক বনাম প্রতিটি রোল।</strong> সার্চ রেজাল্ট ও কোড-সংযুক্ত উইকি ইঞ্জিনিয়ারদের জন্য লেখা। ব্লুপ্রিন্ট একই সিস্টেম উপস্থাপন করে অ্যানালিস্টের জন্য ফ্লো হিসেবে, বিজনেস ওনারের জন্য রুল হিসেবে, নিরাপত্তার জন্য পারমিশন ম্যাট্রিক্স হিসেবে, ইঞ্জিনিয়ারের জন্য ERD হিসেবে এবং লিডারের জন্য রেডিনেস গ্রেড হিসেবে।</li>
<li><strong>উত্তর বনাম গভর্নেন্স।</strong> কনটেক্সট ইঞ্জিন একটি প্রশ্নের উত্তর দিতে বা একটি পরিবর্তন করতে সাহায্য করে। ব্লুপ্রিন্ট পরিবর্তনের চারপাশের ধাপগুলো যোগ করে: এক্সিকিউশনের আগে দেখানো প্রভাব, এজেন্ট চলার আগে অনুমোদিত বিল্ড প্ল্যান, এবং রিলিজের আগে এক্সপোর্টযোগ্য প্রমাণসহ একটি প্রোডাকশন রেডিনেস গেট।</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Sourcegraph ও DeepWiki কলামগুলো ওপরে উদ্ধৃত ভেন্ডর পেজের সারসংক্ষেপ [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], 19 অক্টোবর 2026 তারিখে যাচাই করা। &ldquo;No&rdquo; মানে সেই পেজগুলো এমন কোনো সক্ষমতা বর্ণনা করে না।</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">মাত্রা</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever জীবন্ত ব্লুপ্রিন্ট</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">শুরুর বিন্দু</td>
<td class="px-6 py-4 border border-gray-200">বিদ্যমান কোড, এন্টারপ্রাইজ স্কেলে</td>
<td class="px-6 py-4 border border-gray-200">একটি বিদ্যমান রিপোজিটরি</td>
<td class="px-6 py-4 border border-gray-200">ব্যবসায়িক উদ্দেশ্য বা বিদ্যমান কোড</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">মূল আউটপুট</td>
<td class="px-6 py-4 border border-gray-200">সার্চ রেজাল্ট, কোড গ্রাফ, বড় পরিসরের এডিট</td>
<td class="px-6 py-4 border border-gray-200">জেনারেট করা উইকি, ডায়াগ্রাম, সোর্স-লিংকযুক্ত Q&amp;A</td>
<td class="px-6 py-4 border border-gray-200">13টি সংযুক্ত আর্টিফ্যাক্ট: রিকোয়ারমেন্ট, ফ্লো, রুল, রোল, ডেটা, আর্কিটেকচার, UI, প্ল্যান, রেডিনেস</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">সত্যের উৎস</td>
<td class="px-6 py-4 border border-gray-200">কোড</td>
<td class="px-6 py-4 border border-gray-200">কোড</td>
<td class="px-6 py-4 border border-gray-200">অনুমোদিত উদ্দেশ্য, কোডের সঙ্গে সিঙ্কে রাখা</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">বিজনেস রুল</td>
<td class="px-6 py-4 border border-gray-200">খুঁজলে কোডে পাওয়া যায়</td>
<td class="px-6 py-4 border border-gray-200">কোডে থাকলে ব্যাখ্যা করা হয়</td>
<td class="px-6 py-4 border border-gray-200">প্রথম-শ্রেণির, অনুমোদিত, তীব্রতা ও লঙ্ঘনের আচরণসহ</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">প্রাথমিক ব্যবহারকারী</td>
<td class="px-6 py-4 border border-gray-200">ডেভেলপার, প্ল্যাটফর্ম টিম</td>
<td class="px-6 py-4 border border-gray-200">ডেভেলপার</td>
<td class="px-6 py-4 border border-gray-200">প্রতিটি ডেলিভারি রোল</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">MCP-র মাধ্যমে এজেন্টকে পরিবেশন করে</td>
<td class="px-6 py-4 border border-gray-200">হ্যাঁ</td>
<td class="px-6 py-4 border border-gray-200">হ্যাঁ</td>
<td class="px-6 py-4 border border-gray-200">হ্যাঁ</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">পরিবর্তনের আগে অনুমোদন ও প্রভাব</td>
<td class="px-6 py-4 border border-gray-200">না</td>
<td class="px-6 py-4 border border-gray-200">না</td>
<td class="px-6 py-4 border border-gray-200">হ্যাঁ</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">রিলিজ রেডিনেস গেট</td>
<td class="px-6 py-4 border border-gray-200">না</td>
<td class="px-6 py-4 border border-gray-200">না</td>
<td class="px-6 py-4 border border-gray-200">39টি চেক, 9টি স্তম্ভ, A থেকে E গ্রেড</td>
</tr>
</tbody>
</table>
</div>

<p>MCP-র মাধ্যমে এজেন্টকে কনটেক্সট পরিবেশন এখন সাধারণ, আর ব্লুপ্রিন্ট একে অনন্য দাবি করে না। যা যোগ করে তা হলো, এজেন্ট যে কনটেক্সট পায় সেটি ব্যবসা অনুমোদিত কনটেক্সট।</p>

<p class="mt-4">এই টুলগুলো একসঙ্গেও খাপ খায়। একটি এন্টারপ্রাইজ বিশাল কোড এস্টেটে খুঁজতে Sourcegraph ব্যবহার করতে পারে, ওপেন-সোর্স ডিপেনডেন্সিতে দিশা পেতে DeepWiki, আর যে প্রোডাক্ট তারা বানায় ও বদলায় তার নিয়ন্ত্রিত স্পেক হিসেবে জীবন্ত ব্লুপ্রিন্ট। সার্চ বলে কী আছে। ব্লুপ্রিন্ট বলে কী থাকা উচিত, এবং শিপ করার আগে পার্থক্য যাচাই করে।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">জীবনচক্র জুড়ে এটি কেমন দেখায়</h2>
<p>ব্লুপ্রিন্ট ডিজাইন-ধাপের এমন ডেলিভারেবল নয় যা তাকে তুলে রাখা হয়। বেশিরভাগ আর্টিফ্যাক্ট বিল্ড, টেস্ট ও পরিবর্তনের সময়ও কাজ করে যায়।</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">মুহূর্ত</th>
<th class="px-6 py-3 border border-gray-200">জীবন্ত ব্লুপ্রিন্ট ছাড়া</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever-এর আর্টিফ্যাক্ট নিয়ে</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">কিক-অফ</td>
<td class="px-6 py-4 border border-gray-200">স্লাইড ও টিকিটে রিকোয়ারমেন্ট, প্রতিটি টিম ভিন্নভাবে ব্যাখ্যা করে</td>
<td class="px-6 py-4 border border-gray-200">অনুমোদিত লক্ষ্য, রোল, এপিক ও স্টোরি, যা থেকে পরের প্রতিটি আর্টিফ্যাক্ট উদ্ভূত হয়</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">ডিজাইন রিভিউ</td>
<td class="px-6 py-4 border border-gray-200">একবার আঁকা ডায়াগ্রাম, পরের স্প্রিন্টে পুরোনো</td>
<td class="px-6 py-4 border border-gray-200">কনসেপ্ট, ফ্লো, ডেটা ও স্ক্রিন একসঙ্গে তৈরি এবং সংযুক্ত রাখা</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">এজেন্ট সেশন</td>
<td class="px-6 py-4 border border-gray-200">প্রতিটি সেশনের প্রথম অংশ ডেটা মডেল ও রুল নতুন করে বর্ণনায় কাটে</td>
<td class="px-6 py-4 border border-gray-200">এজেন্ট MCP-র মাধ্যমে স্কিমা, রুল ও স্ক্রিন তুলে আনে এবং সেগুলোর বিপরীতে তৈরি করে</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">টেস্টিং</td>
<td class="px-6 py-4 border border-gray-200">যে কোড লেখা হয়েছে তা থেকে রিভার্স-ইঞ্জিনিয়ার করা টেস্ট কেস</td>
<td class="px-6 py-4 border border-gray-200">অনুমোদিত ফ্লো ও রুল লঙ্ঘনের পথ থেকে নেওয়া টেস্ট কেস</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">রিলিজ</td>
<td class="px-6 py-4 border border-gray-200">আত্মবিশ্বাসের ভিত্তিতে গো/নো-গো</td>
<td class="px-6 py-4 border border-gray-200">রেডিনেস স্কোর, গ্রেড ও র‍্যাঙ্ক করা ফাইন্ডিং, সমাধান এজেন্টদের হাতে</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">পরিবর্তন ও অনবোর্ডিং</td>
<td class="px-6 py-4 border border-gray-200">কোড পড়ুন, যারা বাকি আছে তাদের জিজ্ঞেস করুন</td>
<td class="px-6 py-4 border border-gray-200">সামারি ও ফ্লো পড়ুন, ব্লুপ্রিন্টে প্রভাব যাচাই করুন, তাল মেলাতে রিস্ক্যান করুন</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">ডিজাইন আর্টিফ্যাক্ট গাইডের দুটি উদাহরণ বিষয়টি মূর্ত করে:</p>

<div class="space-y-4">
<p><strong>কোড থেকে ব্লুপ্রিন্ট উদ্ধার।</strong> পাবলিক OpenAPI Petstore, ডিজাইন ডকুমেন্টবিহীন একটি Spring Boot API, GitHub থেকে ইমপোর্ট করা হয়েছিল (26টি ফাইল)। Think4Ever উদ্ধার করেছে 10টি স্ক্রিন, 10টি বিজনেস ফ্লো, 11টি বিজনেস রুল, 6টি ডেটা অবজেক্ট, 4টি রোল ও 4টি মডিউল। &ldquo;Session token expires one hour after issue&rdquo;-এর মতো রুল সহজ ভাষায় বেরিয়েছে, বিজনেস ওনারের নিশ্চিত বা সংশোধন করার জন্য প্রস্তুত। সোর্স রিপোজিটরি বদলানো হয়নি।</p>

<p><strong>প্রমাণের ভিত্তিতে রিলিজ গেট করা।</strong> Natter, Lovable দিয়ে তৈরি একটি React মেসেজিং অ্যাপ, দেখতে সম্পূর্ণ মনে হয়েছিল। রেডিনেস রিভিউ ছয় মিনিটেরও কম সময়ে 86টি ফাইল পড়ে এটিকে 57, গ্রেড D স্কোর দিয়েছে। সবচেয়ে বড় ফাইন্ডিং ছিল সার্ভার-সাইড অথরাইজেশন অনুপস্থিত: পরিচয় ক্লায়েন্টের দেওয়া, তাই যেকোনো ব্যবহারকারী যে কারও ছদ্মবেশ নিতে পারত। ফাইন্ডিংটি প্রোডাকশনে না গিয়ে Fix findings-এর মাধ্যমে একটি এজেন্টের কাছে গেছে।</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Natter-এর প্রোডাকশন রেডিনেস রিপোর্ট: 86টি ফাইল, স্কোর 57, গ্রেড D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Natter-এর প্রোডাকশন রেডিনেস রিপোর্ট: 86টি ফাইল, স্কোর 57, গ্রেড D।</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">শুরু করা</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>আপনার এন্ট্রি পয়েন্ট বেছে নিন।</strong> নতুন প্রোডাক্টের জন্য উদ্দেশ্য থেকে শুরু করুন, অথবা বিদ্যমানটির জন্য <em>Analyze existing code</em>-কে একটি রিপোজিটরি ও ব্রাঞ্চের দিকে নির্দেশ করুন।</li>
<li><strong>রিভিউ ও অনুমোদন করুন।</strong> যাদের দায়িত্ব তাদের সঙ্গে রিকোয়ারমেন্ট, ফ্লো ও রুল ধরে ধরে দেখুন। বিজনেস ওনারের সঙ্গে রুলগুলো জোরে পড়ুন; এগুলোই সবচেয়ে বেশি অনুক্ত থেকে যাওয়া সিদ্ধান্ত।</li>
<li><strong>আপনার এজেন্ট যুক্ত করুন।</strong> একবার Claude Code, Cursor বা Codex-এ Think MCP যোগ করুন, এবং কোড লেখার আগে এজেন্টকে কনসেপ্ট, স্কিমা ও রুল তুলে আনতে বলুন।</li>
<li><strong>রিলিজ গেট করুন।</strong> Production Hardening চালান, ব্যর্থ চেক আপনার এজেন্টের কাছে ফেরত পাঠান, এবং রিকোয়ারমেন্ট ডকুমেন্ট আবার তৈরি করুন যাতে স্পেক শিপ হওয়া জিনিসের সঙ্গে মেলে।</li>
</ol>

<p class="mt-6">প্রতিটি ধাপ ও পার্সোনার স্ক্রিনশটসহ পূর্ণ ওয়াকথ্রু আছে <a href="/bn/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">ডিজাইন আর্টিফ্যাক্ট গাইডে</a>।</p>

<p class="mt-4 font-semibold text-gray-800">AI এজেন্ট কোড লেখে। জীবন্ত ব্লুপ্রিন্ট তাকে সুসঙ্গত ও নিয়ন্ত্রিত রাখে।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">সূত্র</h2>
<p class="text-xs text-gray-400 mb-4">ভেন্ডর পেজ 19 অক্টোবর 2026 তারিখে যাচাই করা হয়েছে।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/bn/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Putting the blueprint to work (design artifacts guide)</a>&rdquo; &mdash; <a href="/bn/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
