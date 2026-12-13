---
title: "স্পেক ড্রিফট: এজেন্টিক কোডিংয়ের নীরব ব্যর্থতা"
description: "কনটেক্সট মানেই কনফর্মেন্স নয়: কেন কোডিং এজেন্টদের হারনেস হিসেবে ডিজাইন দরকার, আর Gap Analysis কীভাবে কোডকে আপনার উদ্দেশ্যের কাছে ফিরিয়ে আনে।"
date: "23 নভেম্বর, 2026"
readTime: "6 মিনিটের পড়া"
category: "প্রোডাক্ট"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>একটি কোডিং এজেন্টকে বিস্তারিত কনটেক্সট দিলে, এমনকি সম্পূর্ণ ডিজাইন দিলেও, তার মানে এই নয় যে সে আপনার উদ্দেশ্য অনুযায়ী অ্যাপ্লিকেশনটিই বানাবে। সে এমন কিছু বানাবে যা চলে, অথচ নীরবে স্পেসিফিকেশন থেকে সরে যায়। আমরা একে বলি স্পেক ড্রিফট, আর এজেন্ট নিজে থেকে আপনাকে তা জানাবে না।</p>
<p class="mt-4">এটি ধরার জন্যই আমরা বানিয়েছি think4ever Gap Analysis, আমাদের সবচেয়ে নতুন ফিচার। একটি বাস্তব প্রজেক্টে এটি কী পেয়েছে, তা এখানে।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">আমরা কী পেয়েছি</h2>
<p>আমরা একটি বাস্তব গ্রাহক প্রজেক্টকে Think MCP সার্ভারের মাধ্যমে Claude Code-এর সঙ্গে যুক্ত করেছি। সম্পূর্ণ ডিজাইন এজেন্টের পড়ার জন্য ছিল: 100-র বেশি স্ক্রিন, 34টি বিজনেস ফ্লো, 92টি বিজনেস রুল, 26টি রোল এবং 126টি ডেটা অবজেক্ট। Claude Code সেটি পড়ে ধাপে ধাপে অ্যাপটি তৈরি করেছে।</p>
<p class="mt-4">তারপর আমরা ডিজাইনের বিপরীতে কোড মেপেছি। একটি ধাপের প্রথম বিশ্লেষণে ডিজাইনের 72% কোডে পাওয়া গেছে। পরের ধাপের প্রথম বিশ্লেষণে পাওয়া গেছে 8%।</p>
<p class="mt-4">এটি দুর্বল প্রম্পট বা অনুপস্থিত স্পেকের ফল ছিল না। এজেন্টের কাছে সবকিছুই ছিল। ফাঁকগুলো এমন ধরনের যা দেখতে সম্পন্ন মনে হয়, অথচ নয়:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>মূল স্ক্রিনগুলো কাজ করলেও স্ক্রিন ও ফিল্ড অনুপস্থিত।</li>
<li>ফ্লো শুধু হ্যাপি পাথ পর্যন্ত গিয়ে থেমেছে, এক্সেপশন, অনুমোদন ও পরবর্তী ধাপ কখনও তৈরি হয়নি।</li>
<li>বিজনেস রুল প্রয়োগ করা হয়নি, যদিও সেগুলো এজেন্টের পড়া ডিজাইনেই ছিল।</li>
<li>সঠিক নামের কিন্তু খালি বডির ফাংশন, যা সারাংশে সম্পন্ন মনে হয়।</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">কেন এটা ঘটে</h2>
<p>এটি কোনো একটি টুলের ত্রুটি নয়। আজকের কোডিং এজেন্ট এভাবেই কাজ করে:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>তারা "চলছে কি না"-র জন্য অপটিমাইজ করে।</strong> কম্পাইলার, টেস্ট ও ব্রাউজার এজেন্টকে বলে কোড কাজ করছে। কিছুই বলে না যে কোড সম্পূর্ণ।</li>
<li><strong>কনটেক্সট ড্রিফট করে, তাই কোড স্পেক থেকে ড্রিফট করে।</strong> একটি বাস্তব ডিজাইন বড়। দীর্ঘ সেশনে তার কিছু অংশ এজেন্টের কার্যকরী মেমরি থেকে খসে পড়ে, আর বিশ্বাসযোগ্য অনুমান ফাঁক ভরে দেয়। কনটেক্সট ড্রিফট কারণ; স্পেক ড্রিফট ফল।</li>
<li><strong>"সম্পন্ন" নিজের ঘোষণা।</strong> কখন থামতে হবে তা এজেন্টই ঠিক করে, আর নিজের কাজের নম্বরও নিজেই দেয়।</li>
</ul>
<p class="mt-4">গতি ও কনটেক্সট মানেই কনফর্মেন্স নয়। স্পেক ড্রিফট নীরব: ডিজাইনের বিপরীতে স্বাধীন যাচাই না থাকলে "চলছে" আর "এটাই আমরা চেয়েছিলাম"-এর মধ্যকার ফাঁক ব্যবহারকারীরা খুঁজে বের না করা পর্যন্ত অদৃশ্য থাকে।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ডিজাইনই হারনেস</h2>
<p>আগে ডিজাইন করার পক্ষে এটিই সবচেয়ে জোরালো যুক্তি। ডিজাইন ছাড়া এজেন্টিক কোডিং অ্যাড হক: এজেন্ট চলতে চলতে স্ক্রিন, ডেটা ও ফ্লো উদ্ভাবন করে, আর কী অনুপস্থিত তা কেউ বলতে পারে না, কারণ কী থাকা উচিত তা কিছুই নির্ধারণ করে না।</p>
<p class="mt-4">think4ever-এ ডিজাইন থাকলে "সম্পন্ন"-র একটি সংজ্ঞা থাকে। কিন্তু ডিজাইন এজেন্টকে হাতে তুলে দিলে সে শুধু কনটেক্সট পায়। একটি হারনেসের আরও দরকার একটি ফিডব্যাক লুপ, যা ডিজাইনের বিপরীতে কোড মাপে এবং ফাঁকগুলো ফেরত পাঠায়। Gap Analysis ঠিক এটাই যোগ করে।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">পরিচিতি: think4ever Gap Analysis</h2>
<p>Gap Analysis আমাদের সবচেয়ে নতুন think4ever ফিচার। এটি দেখায় কী তৈরি হয়েছে আর কী এখনও বাকি: আপনার think4ever ডিজাইনকে প্রজেক্টের কোডের সঙ্গে তুলনা করে এবং এর প্রতিটি অংশের ওপর একটি শতাংশ বসায়।</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ডিজাইনের প্রতিটি অংশ স্কোর পায়:</strong> প্রতিটি ফিল্ড ও বোতাম পর্যন্ত স্ক্রিন, ধাপে ধাপে বিজনেস ফ্লো, ডেটা অবজেক্ট, বিজনেস রুল, API এন্ডপয়েন্ট, রোল ও আরও। লাল মানে প্রায় অনুপস্থিত, কমলা মানে আংশিক তৈরি, সবুজ মানে তৈরি।</li>
<li><strong>প্রতিটি স্কোরের কারণ আছে:</strong> কী পাওয়া গেছে, কী অনুপস্থিত, এবং কোড নিজে, ফাঁক চিহ্নিত করে।</li>
<li><strong>ফাইন্ডিং টাস্ক হয়ে যায়:</strong> "Create tasks from the findings" প্রতিটি ফাঁক টাস্ক বোর্ডে তোলে, প্রতিটি অনুপস্থিত পয়েন্টের জন্য একটি সাব-টাস্কসহ।</li>
<li><strong>এটি আপনার কোডিং এজেন্ট থেকে কাজ করে:</strong> Claude Code, Cursor বা Codex MCP-র মাধ্যমে বিশ্লেষণ শুরু করতে, ফাঁক পড়তে এবং সেগুলো ঠিক করতে পারে, যেমন "এই টাস্কের ফাঁকগুলো বন্ধ করো এবং আবার যাচাই করো।"</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">বদ্ধ লুপ</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">ডিজাইন &rarr; তৈরি &rarr; কোড ফিরিয়ে আনা &rarr; Gap Analysis &rarr; টাস্ক &rarr; ঠিক করা &rarr; আবার যাচাই</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>think4ever-এ ডিজাইন করুন:</strong> কনসেপ্ট, ফ্লো, ডেটা, রুল ও UI স্ক্রিন।</li>
<li><strong>তৈরি করুন</strong> MCP-র মাধ্যমে Claude Code দিয়ে, অথবা Cursor, Codex বা think4ever এজেন্ট দিয়ে।</li>
<li><strong>কোড ফিরিয়ে আনুন</strong> think4ever-এ এবং ডিজাইনের বিপরীতে Gap Analysis চালান।</li>
<li><strong>টাস্ক তালিকা তৈরি করুন</strong> ফাইন্ডিং থেকে।</li>
<li><strong>টাস্কগুলো Claude Code-কে দিন</strong> ঠিক করতে, তারপর ঠিক করা কোড ফিরিয়ে আনুন।</li>
<li><strong>আবার যাচাই করুন</strong> এবং যে অংশগুলো গুরুত্বপূর্ণ সেগুলো সবুজ না হওয়া পর্যন্ত পুনরাবৃত্তি করুন।</li>
</ol>
<p class="mt-4">কোডিং এজেন্ট কাজটি করে। কাজ কখন শেষ তা ঠিক করে ডিজাইন।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">বাস্তবে: একটি আসল প্রজেক্টের পুরো চক্র</h2>
<p>নিচের স্ক্রিনগুলো একটি বাস্তব গ্রাহক প্রজেক্ট থেকে নেওয়া, একটি ম্যানুফ্যাকচারিং ERP যা think4ever-এ ডিজাইন করা এবং MCP-র মাধ্যমে Claude Code দিয়ে কোড করা, এই চক্রের মধ্য দিয়ে যাচ্ছে। শনাক্তকারী তথ্য ঝাপসা করা হয়েছে।</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">ধাপ</th><th class="py-3 px-4 font-bold border-b border-gray-200">প্রথম বিশ্লেষণ</th><th class="py-3 px-4 font-bold border-b border-gray-200">ফাঁক বন্ধ করার পর</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">ধাপ 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">একদিন পরে 94%</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">ধাপ 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, তারপর দুই দিন পরে 95%</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="think4ever-এ Gap Analysis: প্রতিটি বিশ্লেষণ তারিখ ও ধাপ অনুযায়ী সংরক্ষিত, ডিজাইনের প্রতিটি অংশের স্কোরসহ।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">প্রতিটি বিশ্লেষণ তারিখ ও ধাপ অনুযায়ী সংরক্ষিত: ধাপ 3 গেছে 8% থেকে 87% এবং 95%-এ, আর ধাপ 2 গেছে 72% থেকে 94%-এ।</figcaption>
</figure>
<p class="mt-4">95%-এ ধাপের 90টি আইটেমের প্রতিটিই তৈরি হয়েছিল। তবু বিশ্লেষণ সবচেয়ে গুরুত্বপূর্ণ জিনিসটি ধরেছে: বিজনেস রুল। একটি কাট প্ল্যান নিশ্চিত করলে ডিজাইন অনুযায়ী তা লক হয়নি, আর "একটি লে-তে রঙ মেশানো যাবে না" রুলের জন্য কোডে কোনো রিজেক্ট পাথ ছিল না। এগুলো এমন ফাঁক যা ডেমো পার করে যায় কিন্তু প্রোডাকশনে ব্যর্থ হয়, আর এজেন্টের নিজের "সম্পন্ন"-বোধ এগুলোকে চিহ্নিত করেনি।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="95% Gap Analysis ফলাফল: 90টি আইটেম যাচাই করা হয়েছে, সারাংশে বাকি রুলের ফাঁকগুলো চিহ্নিত।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">95% বিশ্লেষণ: 1,100-র বেশি ফাইলের বিপরীতে 90টি আইটেম যাচাই করা হয়েছে, সারাংশে বাকি রুলের ফাঁকগুলো চিহ্নিত।</figcaption>
</figure>
<p class="mt-4">বাকি 65টি খোলা পয়েন্ট 65টি টাস্ক এবং 53টি সাব-টাস্কে পরিণত হয়েছে, কোনো এজেন্ট না চালিয়ে বা ক্রেডিট ব্যবহার না করেই। টাস্কগুলো ঠিক করার জন্য Claude Code-কে দেওয়া হয়, কোড ফিরে আসে, আর Gap Analysis আবার যাচাই করে।</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Create tasks from the findings ডায়ালগ, 65টি খোলা পয়েন্টকে 53টি সাব-টাস্কসহ 65টি টাস্কে রূপ দিচ্ছে।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: প্রতিটি ফাঁক টিম বা কোডিং এজেন্টের জন্য একটি টাস্ক হয়ে যায়।</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">মূল শিক্ষা</h2>
<p>কোডিং এজেন্টকে জিজ্ঞেস করবেন না সে আপনার উদ্দেশ্য অনুযায়ী বানিয়েছে কি না। তাকে একটি ডিজাইন দিন, তারপর প্রতিবার সেই ডিজাইনের বিপরীতে কোড মাপুন।</p>
<p class="mt-4">কোডিং এজেন্ট দ্রুত ও সক্ষম, আর MCP-র মাধ্যমে একটি ডিজাইন তাদের অনেক ভালো করে তোলে। কিন্তু পূর্ণ কনটেক্সট থাকলেও তারা নির্ভরযোগ্যভাবে উদ্দিষ্ট অ্যাপ্লিকেশন তৈরি করে না। ডিজাইন নির্ধারণ করে "সম্পন্ন" মানে কী। Gap Analysis তা মাপে, ফাঁকগুলোকে টাস্কে রূপ দেয় এবং কোড ডিজাইনের সঙ্গে না মেলা পর্যন্ত লুপ বন্ধ করে।</p>
<p class="mt-4">নিজের প্রজেক্টে think4ever Gap Analysis চেষ্টা করুন: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">আরও জানুন</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Gap Analysis ডকুমেন্টেশন</a>: কীভাবে বিশ্লেষণ চালাতে, ফলাফল পড়তে ও ফাঁক বন্ধ করতে হয়</li>
<li><a href="/bn/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">টিউটোরিয়াল: Think-এ ডিজাইন, Claude-এ কোড</a>: MCP-র মাধ্যমে Claude Code-কে আপনার think4ever ডিজাইনের সঙ্গে যুক্ত করুন</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Claude Code-এর সঙ্গে Think MCP</a>: সেটআপ ও টুল</li>
<li><a href="/bn/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">হোয়াইট পেপার: Think Design, AI কোডিং হারনেসের নতুন সংজ্ঞা</a>: কেন ডিজাইনই হারনেস</li>
<li><a href="/bn/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">think4ever-এর সঙ্গে আর্কিটেকচার-ফার্স্ট এজেন্টিক ডেভেলপমেন্ট</a></li>
<li><a href="/bn/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">ব্লুপ্রিন্টকে কাজে লাগান</a>: SDLC জুড়ে think4ever ডিজাইন আর্টিফ্যাক্ট ব্যবহার</li>
</ul>
</section>
</div>
