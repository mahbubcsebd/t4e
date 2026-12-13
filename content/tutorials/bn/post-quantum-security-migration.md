---
title: "NSA জাতীয় নিরাপত্তা সিস্টেম রক্ষায় অবিলম্বে পোস্ট-কোয়ান্টাম ক্রিপ্টোগ্রাফিতে স্থানান্তরের পরামর্শ দিয়েছে"
seoTitle: "পোস্ট-কোয়ান্টাম সিকিউরিটি মাইগ্রেশন: NSA PQC পরামর্শে করণীয়"
date: '2026-12-07'
description: "আপনার কোডে কোন ক্রিপ্টোগ্রাফি কোয়ান্টাম কম্পিউটার ভেঙে দেয় তা খুঁজে বের করুন, কী বদলাতে হবে ও কখন তা দেখুন, এবং মূল কোডের পাশে পরিবর্তিত কোড পান।"
author: 'Sunil'
category: "নিরাপত্তা"
readTime: "8 মিনিটের পড়া"
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">সূত্র: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSA প্রেস বিজ্ঞপ্তি: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA জাতীয় নিরাপত্তা সিস্টেমের (NSS) মালিক, অপারেটর ও ভেন্ডরদের পোস্ট-কোয়ান্টাম ক্রিপ্টোগ্রাফিতে (PQC) স্থানান্তর অবিলম্বে ত্বরান্বিত করার পরামর্শ দিচ্ছে। আধুনিকায়নে দেরি সংবেদনশীল তথ্য ঝুঁকিতে ফেলে, খরচ বাড়ায় এবং গুরুত্বপূর্ণ মিশন সিস্টেমে ব্যাঘাত ঘটায়।</p>
<p class="mt-4">ফ্রন্টিয়ার SI কোম্পানিগুলো বর্তমানে ব্যবহৃত কিছু ক্রিপ্টোগ্রাফিক সিস্টেমের নিরাপত্তায় প্রভাব ফেলে এমন সাম্প্রতিক আবিষ্কার দায়িত্বশীলভাবে প্রকাশ করতে মার্কিন সরকারের সঙ্গে কাজ করেছে। কোয়ান্টাম কম্পিউটিং নিয়ে বিদ্যমান উদ্বেগের পাশাপাশি এই হুমকি সংবেদনশীল তথ্য সুরক্ষাকারী ক্রিপ্টোগ্রাফিক সিস্টেমের জন্য উল্লেখযোগ্য ঝুঁকি তৈরি করে। NSS, গুরুত্বপূর্ণ অবকাঠামো এবং আধুনিক প্রযুক্তির প্রায় প্রতিটি ক্ষেত্র নিরাপদ যোগাযোগ ও বিশ্বস্ত সিস্টেমের জন্য ক্রিপ্টোগ্রাফির ওপর নির্ভরশীল। প্রতিপক্ষরা ইতিমধ্যেই এনক্রিপ্টেড তথ্য জমা করছে, সক্ষমতা এলে ডিক্রিপ্ট করার জন্য।</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">ওপরের লেখাটি NSA-র প্রেস বিজ্ঞপ্তি থেকে উদ্ধৃত। Think4Ever NSA-র সঙ্গে যুক্ত নয় এবং NSA কর্তৃক অনুমোদিতও নয়।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever-এ পোস্ট-কোয়ান্টাম সিকিউরিটি মাইগ্রেশন</h2>

<p class="mt-4">আপনার কোডে কোন ক্রিপ্টোগ্রাফি কোয়ান্টাম কম্পিউটার ভেঙে দেয় তা খুঁজে বের করুন, কী বদলাতে হবে ও কখন তা দেখুন, এবং প্রতিটি পরিবর্তনের কারণসহ মূল কোডের পাশে পরিবর্তিত কোড পান।</p>

<p class="mt-4">RSA, Diffie-Hellman এবং প্রতিটি এলিপ্টিক-কার্ভ অ্যালগরিদম যেকোনো কী সাইজে একটি বড় কোয়ান্টাম কম্পিউটার ভাঙতে পারে। আজ রেকর্ড করা ট্রাফিক ও ফাইল পরে ডিক্রিপ্ট করা যেতে পারে, এবং সিগনেচার পরে জাল করা যেতে পারে। এগুলোর বদলের স্ট্যান্ডার্ড প্রকাশিত হয়েছে (কী এক্সচেঞ্জের জন্য ML-KEM, সিগনেচারের জন্য ML-DSA ও SLH-DSA), এবং NIST তারিখ ঠিক করেছে: ক্লাসিক্যাল অ্যালগরিদম 2030-এর পর অবমূল্যায়িত এবং 2035-এর পর অননুমোদিত।</p>

<p class="mt-4">মাইগ্রেশন একটি কোডবেস ও তার সেটিং পড়ে চারটি প্রশ্নের উত্তর দেয়:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>ক্রিপ্টোগ্রাফি কোথায় ব্যবহৃত হয়, ফাইল ও লাইনসহ?</li>
<li>এর কোনটি কোয়ান্টাম কম্পিউটার ভাঙে, আর কোনটি আজই দুর্বল?</li>
<li>আপনার ভাষা ও লাইব্রেরিতে প্রতিটি ব্যবহারের বদলে কী আসে?</li>
<li>পরিবর্তনের পর কোড কেমন দেখায়?</li>
</ul>

<p class="mt-4">এটি তিন ধাপে কাজ করে। একটি স্ক্যান প্রতিটি রেফারেন্স তালিকাভুক্ত করে; একই কোড সবসময় একই তালিকা দেয়। এরপর রিভিউয়ার এজেন্টরা ফাইন্ডিংয়ের আশপাশের কোড পড়ে এবং তালিকা যা দেখাতে পারে না তা লিখে রাখে: প্রতিটি কী কী রক্ষা করে, অপর প্রান্তে কে আছে, কী আর খাপ খাবে না। শেষে, আপনার অনুরোধে কনভার্সন এজেন্টরা কোড বদলায়। <strong>আপনি না বলা পর্যন্ত আপনার ওয়ার্কস্পেসে হাত পড়ে না।</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 1: চালু করুন</h2>

<p class="mt-4">মাইগ্রেশন একটি ঐচ্ছিক সক্ষমতা এবং চালু না করা পর্যন্ত বন্ধ থাকে। প্রজেক্ট তালিকা খুলে <strong>API Keys &amp; Usage</strong>-এ যান এবং <strong>Additional capabilities</strong> কার্ডটি খুঁজুন। <strong>Post-Quantum Security Migration</strong> চালু করুন। সেটিং সঙ্গে সঙ্গে সংরক্ষিত হয় এবং আপনার অ্যাকাউন্টের অন্তর্ভুক্ত থাকে।</p>

<p class="mt-4">এই মুহূর্ত থেকে মাইগ্রেশন দুই জায়গায় দেখা যায়: প্রজেক্ট তৈরির সময় একটি পথ হিসেবে, এবং প্রতিটি প্রজেক্টের ভেতরে <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>-এ।</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Post-Quantum Security Migration চালু থাকা Additional capabilities কার্ড" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 2: নতুন প্রজেক্ট দিয়ে শুরু করুন</h2>

<p class="mt-4">একটি প্রজেক্ট তৈরি করুন। শুরুর স্ক্রিন জিজ্ঞেস করে আপনি কী করতে চান; <strong>Migration assessment</strong> বেছে নিন। কার্ডে আপনার চালু করা মাইগ্রেশনগুলোর নাম থাকে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Migration assessment পথসহ নতুন প্রজেক্টের শুরুর স্ক্রিন" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">এরপর বলুন কোড কোথা থেকে আসছে: একটি GitHub রিপোজিটরি, একটি ZIP ফাইল, অথবা আপনার নিজের ভার্সন কন্ট্রোল। GitHub-এর জন্য ঠিকানা ও ব্রাঞ্চ পেস্ট করে বোতাম চাপুন।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="GitHub ঠিকানা ও ব্রাঞ্চসহ কোড সোর্স ধাপ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">আপনাকে আর কিছু করতে হবে না। কোড ইমপোর্ট হয়, প্রজেক্ট তা পড়ে ব্লুপ্রিন্ট তৈরি করে, এবং তারপর মাইগ্রেশন অ্যাসেসমেন্ট ডিফল্ট পছন্দ নিয়ে নিজে থেকেই শুরু হয়। স্ক্যান শেষ হলে উইন্ডো খোলে এবং রিভিউয়াররা কাজ করার সঙ্গে সঙ্গে ভরে ওঠে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="ইমপোর্টের পর নিজে থেকে শুরু হওয়া মাইগ্রেশন অ্যাসেসমেন্ট" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 3: অথবা আপনার বিদ্যমান প্রজেক্টে শুরু করুন</h2>

<p class="mt-4">যে প্রজেক্টে ইতিমধ্যে কোড আছে, সেখানে <strong>MCP &amp; Tools</strong> খুলে <strong>Quality</strong> গ্রুপে <strong>Migration Assessment</strong> বেছে নিন।</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="MCP and Tools-এর Quality গ্রুপে Migration Assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">প্রথম রানের আগে উইন্ডো দুটি বিষয় জিজ্ঞেস করে। <strong>Policy</strong> হলো যে নিয়মসেটের বিপরীতে কোড যাচাই হয়। কর্তৃপক্ষগুলো একমত নয়, তাই আপনি একটি বেছে নেন:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (ডিফল্ট): ML-KEM-768 ও ML-DSA-65, হাইব্রিড কী এক্সচেঞ্জ; AES-128 ও SHA-256 গ্রহণযোগ্য থাকে।</li>
<li><strong>CNSA 2.0</strong>, মার্কিন জাতীয় নিরাপত্তা সিস্টেমের জন্য: শুধু ML-KEM-1024 ও ML-DSA-87, AES-256, SHA-384।</li>
<li><strong>European profile</strong>: একটি পোস্ট-কোয়ান্টাম অ্যালগরিদম সবসময় একটি ক্লাসিক্যালের সঙ্গে একত্রে ব্যবহৃত হয়।</li>
</ul>

<p class="mt-4">দ্বিতীয়টি হলো <strong>ডেটা কত দিন গোপন থাকতে হবে</strong>, যা কোড থেকে পড়া যায় না। ডেটা দশ বছর পরেও সংবেদনশীল থাকলে আজ রেকর্ড করা ট্রাফিকই প্রধান ঝুঁকি এবং কী এক্সচেঞ্জ আগে আসে। না জানলে ডিফল্ট রেখে দিন।</p>

<p class="mt-4"><strong>Start the assessment</strong> চাপুন। কয়েক মিনিট লাগে এবং আপনার কোডে কিছুই বদলায় না।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="দুটি পছন্দ ও শুরুর বোতামসহ প্রথম রানের আগের উইন্ডো" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 4: ফলাফল পড়ুন</h2>

<p class="mt-4">বাম পাশে রায়। সংখ্যাটি 0 থেকে 100 স্কেলে প্রস্তুতি এবং অক্ষরটি গ্রেড; পাশে আছে আনুমানিক প্রচেষ্টা এবং রানের জন্য বেছে নেওয়া পছন্দগুলো। রঙিন টাইলগুলো যা পাওয়া গেছে তা সাজায় সেটি কতটা সরাতে হবে সেই অনুযায়ী, হালকা থেকে ভারী:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> স্ট্যান্ডার্ড পোস্ট-কোয়ান্টাম বা হাইব্রিড অ্যালগরিদম, এবং যে রানটাইমে তা আগে থেকেই আছে।</li>
<li><strong>Not affected:</strong> সিমেট্রিক সাইফার ও হ্যাশ। ইনভেন্টরি সম্পূর্ণ রাখতে এগুলো তালিকাভুক্ত, কিন্তু প্রস্তুতির হিসাবে ধরা হয় না।</li>
<li><strong>Tests &amp; docs:</strong> টেস্ট, উদাহরণ ও ডকুমেন্টেশন। প্রোডাক্ট কোড থেকে আলাদা রাখা।</li>
<li><strong>Waits:</strong> পাবলিক ওয়েব সার্টিফিকেট, চূড়ান্ত স্ট্যান্ডার্ডহীন প্রোটোকল, হার্ডওয়্যার, থার্ড-পার্টি কোড। পাওয়া ও তালিকাভুক্ত, বদলানো হয় না।</li>
<li><strong>Settings:</strong> একটি নির্দিষ্ট কার্ভ তালিকা, TLS ভার্সন সীমা। একটি লাইন বদলায় বা চলে যায়।</li>
<li><strong>Upgrade:</strong> রানটাইম বা লাইব্রেরির নতুন রিলিজে আগে থেকেই পোস্ট-কোয়ান্টাম সাপোর্ট আছে।</li>
<li><strong>Replace:</strong> সিগনেচার ও কী এগ্রিমেন্ট, যার একটি স্ট্যান্ডার্ড সমতুল্য আছে।</li>
<li><strong>Weak today:</strong> পুরোনো প্রোটোকল ভার্সন, ভাঙা হ্যাশ, ছোট কী, কোডের সঙ্গে রাখা কী। কোয়ান্টাম কম্পিউটারের কী হবে তা নির্বিশেষে এগুলো আগে আসে।</li>
<li><strong>Redesign:</strong> পাবলিক-কী এনক্রিপশন ও কী র‍্যাপিং। সরাসরি বদলি নেই; ডিজাইন বদলায়।</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="বামে রায় ও ডানে মডিউলসহ সম্পূর্ণ অ্যাসেসমেন্ট" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 5: একই ফাইন্ডিংয়ের তিনটি দৃশ্য</h2>

<p class="mt-4"><strong>Quantum status</strong> দেখায় যা পাওয়া গেছে তার কতটা কোয়ান্টাম কম্পিউটার ভাঙে, কতটা আজই দুর্বল এবং কতটা ইতিমধ্যে নিরাপদ।</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Quantum status কার্ড" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> একই ফাইন্ডিং উদ্দেশ্য অনুযায়ী সাজায়: সংযোগ, সংরক্ষিত ডেটা, সিগনেচার, টোকেন, কী ও সার্টিফিকেট, লাইব্রেরি।</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="What it protects কার্ড" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> সেগুলোকে বেছে নেওয়া পলিসির ক্যালেন্ডারে বসায়। কী এক্সচেঞ্জ ও এনক্রিপশন আগে আসে, কারণ আজ রেকর্ড করা ডেটা পরে ডিক্রিপ্ট করা যায়; সিগনেচার তারপর; যার এখনও স্ট্যান্ডার্ড নেই তা শেষে। এই কার্ডগুলোর যেকোনো লাইনে ক্লিক করুন, ডানের তালিকায় শুধু মিলে যাওয়া ফাইন্ডিং দেখাবে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: বেছে নেওয়া পলিসির তারিখের বিপরীতে ফাইন্ডিং" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 6: লাইব্রেরি, প্ল্যান ও সাইজ</h2>

<p class="mt-4"><strong>Libraries and tools</strong> পাওয়া প্রতিটি ক্রিপ্টো লাইব্রেরি, রানটাইম ও সার্ভারের নাম দেয় এবং বলে কীসে তার পোস্ট-কোয়ান্টাম সাপোর্ট আসে: প্রায়ই একটি ভার্সন নম্বর।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and tools, প্রতিটির কী হয়ে যাবে সহ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> কাজ সাজায়: যা আজ দুর্বল তা সরান, আপগ্রেড করুন ও সেটিং মুক্ত করুন, কী এক্সচেঞ্জ ও সিগনেচার বদলান, পাবলিক-কী এনক্রিপশন নতুন করে ডিজাইন করুন, টেস্ট ও ডকুমেন্টেশন সঙ্গে আনুন। শেষ ধাপ, সার্টিফিকেট, হার্ডওয়্যার ও সরবরাহকারী, কোডের বাইরে ঠিক হয়।</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="What it protects ও What comes when কার্ড" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">পোস্ট-কোয়ান্টাম কী ও সিগনেচার যেগুলোর বদলে আসে তার চেয়ে অনেক বড়। <strong>How much larger keys and signatures become</strong> টেবিলটি সংখ্যা দেয়, যাতে ডাটাবেস কলাম, টোকেন ও বাফার তার বিপরীতে যাচাই করা যায়।</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="পলিসির তারিখসহ What comes when কার্ড" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 7: মডিউল ও ফাইন্ডিং</h2>

<p class="mt-4">ডান পাশে কোডবেসের মডিউলগুলো তালিকাভুক্ত, সবচেয়ে কঠিনটি আগে। রিভিউয়ারের নোট পড়তে একটি খুলুন: মডিউল ক্রিপ্টোগ্রাফি দিয়ে কী করে, কোডে পাওয়া ঝুঁকি ফাইল ও লাইনসহ, এবং কাজের ক্রম।</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="একটি খোলা মডিউল: ফাইল ও লাইনসহ ঝুঁকি, এবং করণীয়" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What was found</strong> ট্যাবটি পূর্ণ ইনভেন্টরি। প্রতিটি এন্ট্রি দেখায় এটি কী, কী হয়ে যাবে, কতবার আছে এবং কোথায়। নাম দিয়ে খুঁজুন, গ্রুপ বা মডিউল দিয়ে ফিল্টার করুন, অথবা তিনটি দৃশ্যের একটি থেকে এখানে আসুন।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, ক্যালেন্ডারের একটি লাইনে ফিল্টার করা" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 8: কোড বদলান</h2>

<p class="mt-4">রায়ের নিচে <strong>Convert the code</strong> বোতাম আছে। কনভার্সন প্রথমে ঠিক করে যার ওপর একাধিক ফাইল নির্ভর করে, যেমন নতুন কী ফরম্যাট ও কোন ফাইল তা সংজ্ঞায়িত করে। তারপর প্রতি ফাইলে একটি এজেন্ট পরিবর্তন করে, এবং শেষ পাসে যাচাই হয় বদলানো ফাইলগুলো এখনও একসঙ্গে খাপ খায় কি না।</p>

<p class="mt-4"><strong>Converted code</strong> ট্যাব ফলাফল দেখায়। ওপরে পুরো প্রজেক্টের জন্য নেওয়া সিদ্ধান্ত। বামে ফাইলগুলো; ডানে মূল ও পরিবর্তিত সংস্করণ পাশাপাশি।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: পুরো প্রজেক্টের সিদ্ধান্ত, ফাইল ও তুলনা" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="মূল ও পরিবর্তিত কোড পাশাপাশি" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">তুলনার ওপরে প্রতিটি পরিবর্তন তার কারণসহ তালিকাভুক্ত, এবং রিভিউ নোট বলে কী মানুষের জন্য রাখা হয়েছে ও কেন।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="প্রতিটি পরিবর্তন তার কারণসহ, এবং রিভিউ নোট" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">এ পর্যন্ত আপনার ওয়ার্কস্পেস বদলায়নি। যেকোনো সংস্করণ ZIP হিসেবে ডাউনলোড করুন, অথবা বদলানো ফাইলগুলো ওয়ার্কস্পেসে বসাতে <strong>Use the converted code</strong> চাপুন। <strong>Put the original back</strong> তা পূর্বাবস্থায় ফেরায়।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">ধাপ 9: সঙ্গে নিয়ে যান</h2>

<p class="mt-4">হেডারের <strong>PDF</strong> বোতাম পুরো অ্যাসেসমেন্ট রিপোর্ট হিসেবে দেয়। প্ল্যানের নিচে <strong>Take the inventory with you</strong> দুটি ফাইল দেয়: প্রতিটি এন্ট্রির ফাইল ও লাইনসহ CycloneDX ফরম্যাটে একটি ক্রিপ্টোগ্রাফি বিল অফ ম্যাটেরিয়ালস, এবং একই ইনভেন্টরি স্প্রেডশিট হিসেবে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Libraries and tools টেবিল, টোকেন ও রানটাইম সারি" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">অন্য পলিসির বিপরীতে কোড যাচাই করতে <strong>Assess again with other choices</strong>-এর নিচে সেটি বেছে <strong>Run again</strong> চাপুন। আগের অ্যাসেসমেন্ট নিচের তালিকায় থাকে।</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Libraries and tools টেবিল, প্রথম সারিগুলো" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">এটি কী কভার করে এবং কী আপনার ওপর ছেড়ে দেয়</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>এটি প্রজেক্টের সোর্স কোড ও সেটিং পড়ে। বন্ধ থার্ড-পার্টি প্রোডাক্ট, হার্ডওয়্যার মডিউল বা লাইভ নেটওয়ার্ক ট্রাফিকের ভেতরে দেখে না।</li>
<li>পাবলিক ওয়েব সার্টিফিকেট আপাতত ক্লাসিক্যালই থাকে: কোনো পাবলিক সার্টিফিকেট অথরিটি ওয়েব সার্ভারের জন্য পোস্ট-কোয়ান্টাম সার্টিফিকেট ইস্যু করে না। আপনার নিজের অথরিটির সার্টিফিকেট সরানো যায়।</li>
<li>SAML, WebAuthn, DNSSEC ও Kerberos-এর চূড়ান্ত পোস্ট-কোয়ান্টাম স্ট্যান্ডার্ড নেই। এগুলো পাওয়া ও তালিকাভুক্ত হয়, বদলানো হয় না।</li>
<li>যেখানে কোনো ভাষা বা লাইব্রেরির রিলিজ করা পোস্ট-কোয়ান্টাম সাপোর্ট নেই, সেখানে ফলাফল একটি নোট, পরিবর্তন নয়।</li>
<li>যখন এক্সচেঞ্জের অপর পক্ষ প্রজেক্টে নেই (একজন পার্টনার, অন্য টিম, একটি ডিভাইস), কোড থেকে যায় এবং একটি নোট বলে কাকে আগে সরতে হবে।</li>
<li>বদলানো কোড লাইভে যাওয়ার আগে যেকোনো পরিবর্তনের মতোই রিভিউ করুন, রিভিউ নোট দিয়ে শুরু করে।</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">কী যাচাই হয়</h2>

<p class="mt-4">দশটি গ্রুপে চৌষট্টিটি চেক:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>কোডে পাবলিক-কী অ্যালগরিদম:</strong> RSA, Diffie-Hellman, এলিপ্টিক কার্ভ; কার্ভ ও কী সাইজ; প্রতিটি ব্যবহার কীসের জন্য।</li>
<li><strong>সিমেট্রিক সাইফার, হ্যাশ, র‍্যান্ডমনেস:</strong> দুর্বল সাইফার ও হ্যাশ, মোড, কী-র জন্য র‍্যান্ডম সোর্স।</li>
<li><strong>কোডে আগে থেকে থাকা পোস্ট-কোয়ান্টাম:</strong> প্রি-স্ট্যান্ডার্ড Kyber ও Dilithium, প্যারামিটার সেট, হাইব্রিড কীভাবে তৈরি।</li>
<li><strong>প্রোটোকল ও টোকেন:</strong> TLS ভার্সন ও গ্রুপ, SSH, VPN, JWT, SAML, ই-মেইল ও ফাইল এনক্রিপশন।</li>
<li><strong>সেটিং, অবকাঠামো, ডিপেনডেন্সি:</strong> ওয়েব সার্ভার, ডাটাবেস, মেইল সার্ভার, ক্লাউড কী, কনটেইনার, লাইব্রেরি ভার্সন।</li>
<li><strong>রিপোজিটরিতে কী ও সার্টিফিকেট:</strong> কী ফাইল, কী কমান্ড, কোডে লেখা কী, কী র‍্যাপিং।</li>
<li><strong>এক্সপোজার ও অগ্রাধিকার:</strong> এখন রেকর্ড-পরে ডিক্রিপ্ট, পরে জাল, বেছে নেওয়া পলিসির তারিখ।</li>
<li><strong>পরিবর্তন কী ভাঙবে:</strong> ফিল্ড ও বাফার সাইজ, কুকিতে টোকেন, সংরক্ষিত ডেটা, অন্য পক্ষ, হার্ডওয়্যার।</li>
<li><strong>আবার বদলানোর সক্ষমতা:</strong> এক জায়গায় অ্যালগরিদমের নাম, ডেটার সঙ্গে সংরক্ষিত অ্যালগরিদম মার্কার।</li>
<li><strong>পথে পাওয়া পুরোনো দুর্বলতা:</strong> ছোট কী, পুরোনো TLS, SHA-1, সিগনেচারহীন টোকেন।</li>
</ul>

<p class="mt-8 text-gray-600"><strong>আপনার কোড যাচাই করতে প্রস্তুত?</strong> <a href="/bn/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>-এ বিনামূল্যে শুরু করুন, <strong>Post-Quantum Security Migration</strong> চালু করুন এবং আপনার প্রথম অ্যাসেসমেন্ট চালান।</p>
</section>
