---
title: "কীভাবে: ভাইব-কোডেড অ্যাপ্লিকেশন প্রোডাকশন-রেডি করবেন"
date: '2026-10-15'
seoTitle: "ভাইব-কোডেড অ্যাপ প্রোডাকশন-রেডি করার উপায় (চেকলিস্ট)"
description: "নিরাপত্তা, কনফিগারেশন, নির্ভরযোগ্যতা, ডেটা ও ডিপ্লয়মেন্টের জন্য একটি AI-নির্মিত অ্যাপ অডিট করুন এবং লঞ্চের আগে যা অনুপস্থিত তা ঠিক করুন।"
category: "ডেভেলপমেন্ট"
readTime: "6 মিনিটের পড়া"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">কারণ আগে থেকেই জানেন? ধাপে ধাপে নির্দেশনায় যান &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">কেন ভাইব-কোডেড অ্যাপ এন্টারপ্রাইজের জন্য প্রস্তুত নয়</h2>

<p>Lovable ও Emergent-এর মতো AI অ্যাপ বিল্ডার কয়েক ঘণ্টায় একটি আইডিয়াকে কার্যকর অ্যাপে রূপ দিতে পারে। সেই গতি আসে <strong>হ্যাপি পাথ</strong> তৈরি থেকে: যে ফ্লোতে প্রতিটি ব্যবহারকারী ঠিকঠাক আচরণ করে, প্রতিটি সার্ভিস সাড়া দেয় এবং ট্রাফিক কম থাকে। এন্টারপ্রাইজ অ্যাপ্লিকেশনকে অপব্যবহার, ব্যর্থ নির্ভরতা ও ট্রাফিক স্পাইক সহ্য করতে হয়, এবং উত্তরাধিকারসূত্রে যে ইঞ্জিনিয়াররা তা পান তাদের কাছে রক্ষণাবেক্ষণযোগ্য থাকতে হয়।</p>

<p class="mt-4">ডেমো দ্রুত চালু করতে ভাইব-কোডেড অ্যাপ প্রায়ই এমন শর্টকাট নেয় যা এন্টারপ্রাইজ সিস্টেমে মানায় না:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>ফ্রন্ট এন্ড সরাসরি ডাটাবেসের সঙ্গে কথা বলে।</strong> ব্রাউজার সরাসরি ডেটা পড়ে ও লেখে, শুধু ডাটাবেসের রো-লেভেল রুল দিয়ে সুরক্ষিত। বিজনেস লজিক কার্যকর করতে, পারমিশন যাচাই করতে বা ইনপুট ভ্যালিডেট করতে কোনো সার্ভার স্তর নেই।</li>
<li><strong>আস্থা থাকে ব্রাউজারে।</strong> পরিচয়, রোল বা দাম ক্লায়েন্টের দেওয়া, তাই ব্যবহারকারী তা বদলাতে পারে।</li>
<li><strong>সিক্রেট ও সেটিং হার্ডকোড করা।</strong> API কী কোডে বসে থাকে, আর কনফিগারেশন পরিবেশ অনুযায়ী আলাদা করা নেই।</li>
<li><strong>ব্যর্থতা সামলানো হয় না।</strong> রিট্রাই, ফলব্যাক বা বন্ধুত্বপূর্ণ এরর নেই, আর স্ট্যাক ট্রেস ব্যবহারকারীর কাছে ফাঁস হয়।</li>
<li><strong>কী ঘটছে কেউ দেখতে পায় না।</strong> স্ট্রাকচার্ড লগ, এরর ট্র্যাকিং বা মেট্রিক নেই।</li>
<li><strong>এটি একজন ব্যবহারকারীর জন্য তৈরি।</strong> অ্যাপ একাধিক সার্ভারে চললে ইন-মেমরি স্টেট ভেঙে পড়ে, আর তালিকায় পেজিনেশন নেই।</li>
<li><strong>প্রোডাকশনে যাওয়ার পথ নেই।</strong> ভার্সনযুক্ত ডাটাবেস মাইগ্রেশন, CI পাইপলাইন, ব্যাকআপ, টেস্ট বা রানবুক নেই।</li>
</ul>

<p class="mt-4">বিল্ডারদের নিজস্ব প্রি-পাবলিশ স্ক্যান সাহায্য করে, কিন্তু সেগুলো একটি প্ল্যাটফর্মের নিরাপত্তা সেটিং যাচাই করে। বিস্তৃত এন্টারপ্রাইজ রিকোয়ারমেন্ট তারা কভার করে না: কনফিগারেশন, নির্ভরযোগ্যতা, ডেটা, অবজার্ভেবিলিটি, পারফরম্যান্স, ডিপ্লয়মেন্ট, টেস্টিং ও গোপনীয়তা।</p>

<p class="mt-4"><strong>Think4Ever প্রোডাকশন হার্ডেনিং</strong> এই ফাঁক বন্ধ করে। এটি যেকোনো কোডবেস, তা Lovable, Emergent, কোডিং এজেন্ট বা প্রচলিত টিম থেকে আসুক, একটি প্রোডাকশন-রেডিনেস চেকলিস্টের বিপরীতে অডিট করে। আপনি পান একটি স্কোর, প্রতিটি ফাইন্ডিংয়ের উদ্ধৃত প্রমাণ, এবং কিছু বদলানোর আগে আপনার অনুমোদিত ফিক্স।</p>

<p class="mt-4">আরও পড়ুন: <a href="/bn/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">প্রোটোটাইপ থেকে প্রোডাকশনে</a> এবং <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">প্রোডাকশন হার্ডেনিং ডকুমেন্টেশন</a>।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">প্রোডাকশন হার্ডেনিং কী যাচাই করে</h2>

<p>রিভিউ নয়টি স্তম্ভ কভার করে। প্রতিটির নিজস্ব রিভিউয়ার এজেন্ট ও একগুচ্ছ চেক আছে।</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">স্তম্ভ</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">চেক</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">ভাইব-কোডেড অ্যাপে সাধারণ ফাঁক</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">নিরাপত্তা</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">শিথিল রো-লেভেল সিকিউরিটি, সার্ভার-সাইড অথরাইজেশন নেই, দুর্বল সেশন, উন্মুক্ত সিক্রেট, রেট লিমিটিং বা সিকিউরিটি হেডার নেই</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">ডেটা ও ডাটাবেস</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">ভার্সনযুক্ত মাইগ্রেশন নেই, সীমাহীন কানেকশন, অনুপস্থিত কনস্ট্রেইন্ট ও ইনডেক্স, ব্যাকআপ নেই</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">অবজার্ভেবিলিটি</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">স্ট্রাকচার্ড লগিং, কোরিলেশন ID, এরর ট্র্যাকিং বা মেট্রিক নেই</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">নির্ভরযোগ্যতা ও এরর হ্যান্ডলিং</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">অসামলানো এক্সেপশন, ফাঁস হওয়া স্ট্যাক ট্রেস, নির্ভরতা ব্যর্থ হলে কোনো ফলব্যাক নেই</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">পারফরম্যান্স ও স্কেলেবিলিটি</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">ইনস্ট্যান্স জুড়ে ভেঙে পড়া ইন-মেমরি স্টেট, পেজিনেশনহীন তালিকা, N+1 কোয়েরি, রিকোয়েস্টে ধীর কাজ</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">বিল্ড, ডিপ্লয় ও অপারেশন</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">পিন না করা রানটাইম, CI পাইপলাইন নেই, সিক্রেট বসানো রুট হিসেবে চলা কনটেইনার, রানবুক নেই</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">কনফিগারেশন ও এনভায়রনমেন্ট</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">হার্ডকোড করা প্যারামিটার, অযাচাই করা এনভায়রনমেন্ট ভেরিয়েবল, কনফিগারেশন ড্রিফট</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">টেস্টিং ও কোয়ালিটি</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">অটোমেটেড টেস্ট কভারেজ সামান্য বা নেই</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">গোপনীয়তা ও কমপ্লায়েন্স</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">ব্যক্তিগত ডেটা ন্যূনতমকৃত বা এনক্রিপ্টেড নয়, মোছার পথ নেই, সংবেদনশীল কাজের অডিট ট্রেইল নেই</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">প্রতিটি স্তম্ভের নিজস্ব চেকলিস্ট আছে, একটি ID, চেকের চাহিদা ও ডিফল্ট তীব্রতাসহ। Security স্তম্ভ সবচেয়ে বড়:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Security স্তম্ভের চেকলিস্ট (SEC-01 থেকে SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">নয়টি স্তম্ভের সব চেকলিস্ট <strong>Full checklist</strong> ট্যাবে আছে।</p>

<p class="mt-4">প্রতিটি চেক চারটি ফলাফলের একটি পায়, তার যুক্তি এবং যে ফাইল ও লাইন-পরিসরের ওপর ভিত্তি করে তা সহ:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> চেক পূরণ হয়েছে।</li>
<li><strong>Warning:</strong> আংশিক ফাঁক, তীব্রতাসহ।</li>
<li><strong>Failed:</strong> স্পষ্ট ফাঁক, তীব্রতাসহ।</li>
<li><strong>Not applicable:</strong> চেকটি আপনার স্ট্যাকে প্রযোজ্য নয়, যেমন ক্লায়েন্টের কাছে উন্মুক্ত কোনো ডাটাবেস না থাকলে রো-লেভেল সিকিউরিটি।</li>
</ul>

<p class="mt-6"><strong>Production Readiness Score</strong> হলো প্রযোজ্য চেকের মধ্যে যেগুলো পাস করে তার অনুপাত, warning অর্ধেক গণ্য হয়, A থেকে E গ্রেডে:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">তীব্রতা স্কোর বদলায় না। এটি ঠিক করে কোন ক্রমে জিনিসগুলো ঠিক করবেন।</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="প্রোডাকশন রেডিনেস গ্রেডিং স্কেল (A থেকে E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>ব্লগের উদাহরণ:</strong> Lovable-এ তৈরি একটি React মেসেজিং অ্যাপ, <strong>Natter</strong> (86টি ফাইল), ছয় মিনিটেরও কম সময়ে রিভিউ হয়েছে এবং পেয়েছে <strong>57, গ্রেড D</strong>। সবচেয়ে জরুরি ফাইন্ডিং ছিল ব্যবহারকারীর পরিচয় পুরোপুরি ব্রাউজারের দেওয়া, তাই যেকোনো ব্যবহারকারী অন্যের ছদ্মবেশ নিতে পারত। অ্যাপটির ডাটাবেস ছিল না বলে রো-লেভেল সিকিউরিটিতে মনোযোগী স্ক্যান কিছুই পেত না।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Natter-এর প্রোডাকশন হার্ডেনিং রিভিউ" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">ধাপে ধাপে</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">ধাপ 1: একটি হার্ডেনিং প্রজেক্ট শুরু করুন</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever অনবোর্ডিং স্ক্রিনে (<em>"What do you need to understand or change?"</em>) <strong>Production hardening &rarr; Harden a project</strong> বেছে নিন।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="অনবোর্ডিং স্ক্রিনে Production hardening বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Bring in the codebase in one of three ways:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> সোর্স-কন্ট্রোল অ্যাকাউন্ট যুক্ত না করে একটি লোকাল প্রজেক্ট ব্যবহার করুন</li>
<li><strong>Public GitHub URL:</strong> একটি পাবলিক রিপোজিটরি লিংক পেস্ট করে ব্রাঞ্চ বেছে নিন</li>
<li><strong>Connect a repository:</strong> ক্রেডেনশিয়ালসহ একটি GitHub, GitLab, Bitbucket, Git বা SVN রিপোজিটরি অথরাইজ করুন</li>
</ul>
<p class="mt-2">Lovable বা Emergent অ্যাপের জন্য এটি যে GitHub রিপোজিটরিতে সিঙ্ক হয় তা যুক্ত করুন, অথবা কোডটি ZIP হিসেবে এক্সপোর্ট করুন।</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="হার্ডেন করার জন্য কোডবেস নিয়ে আসুন" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">ধাপ 2: Think4Ever-কে সিস্টেম ম্যাপ করতে দিন</h3>

<p>Think4Ever টেক স্ট্যাক শনাক্ত করে এবং প্রজেক্টের কনসেপ্ট তৈরি করে: বিজনেস ফ্লো (প্রতিটি ধাপের রোল, স্ক্রিন ও ডেটাসহ), রোল ও পারমিশন, এবং ডেটা অবজেক্ট। চেকগুলোর গ্রেড এই ম্যাপের বিপরীতে দেওয়া হয়, ফলে রিভিউ বোঝে অ্যাপ কী করার কথা, শুধু কোড দেখতে কেমন তা নয়। ম্যাপ শেষ না হওয়া পর্যন্ত রিভিউ অপেক্ষা করে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="আপনার কোডবেস থেকে কনসেপ্ট তৈরি" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">ধাপ 3: রিভিউ চালান</h3>

<p>প্রতিটি স্তম্ভের জন্য একটি রিভিউয়ার এজেন্ট তার চেকগুলো ধরে ধরে কাজ করে। প্রতিটি এজেন্ট কনসেপ্ট সারাংশ, ফাইল ট্রি এবং ডিপেনডেন্সি ম্যানিফেস্ট, Dockerfile, CI কনফিগারেশন, README ও এন্ট্রি পয়েন্টের মতো মূল ফাইল পড়ে, আর আরও সোর্স ফাইল চাইতে পারে। অগ্রগতি লাইভ হালনাগাদ হয়, এবং চলার সময় আপনি উইন্ডো বন্ধ করতে পারেন।</p>

<p class="mt-4">রিভিউ <strong>সোর্স কোডের একটি স্ট্যাটিক পাঠ</strong>। এটি আপনার অ্যাপ বিল্ড, চালানো বা টেস্ট করে না। <code>.env</code> ফাইলের মান রিভিউয়ারদের কাছ থেকে লুকানো থাকে, তারা শুধু ভেরিয়েবলের নাম দেখে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="প্রোডাকশনের জন্য আপনার কোডবেস রিভিউ" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">ধাপ 4: রিপোর্ট পড়ুন</h3>

<p>রিপোর্টের হেডারে দেখা যায় স্কোর ও গ্রেড, প্রতিটি স্ট্যাটাসে চেকের সংখ্যা, সবচেয়ে জরুরি সমস্যার সহজ ভাষার সারাংশ, শনাক্ত হওয়া স্ট্যাক, স্ক্যান করা ফাইলের সংখ্যা এবং ব্যবহৃত মডেল। failed, warning, passed বা not-applicable চেক দেখাতে <strong>Report Filters</strong> ব্যবহার করুন। প্রতিটি ফলাফল যে ফাইল ও লাইনের ওপর ভিত্তি করে তা উদ্ধৃত করে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="প্রোডাকশন রেডিনেস স্কোর ও ফাইন্ডিংয়ের সারাংশ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">আপনার টিম বা অডিটরদের জন্য রিপোর্ট এক্সপোর্ট করতে <strong>PDF</strong> ব্যবহার করুন। আগের রান রিভিউ ইতিহাসে থাকে।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="পূর্ণ রিভিউ রিপোর্ট ও Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">ধাপ 5: ফাইন্ডিং ঠিক করুন</h3>

<p>প্রতিটি failed চেক এবং critical ও high-তীব্রতার warning, একবারে সর্বোচ্চ 12টি, ঠিক করতে <strong>Fix findings</strong> ক্লিক করুন, অথবা একটি ফাইন্ডিংয়ের জন্য <strong>Fix this check</strong>। তারপর বেছে নিন কে কাজ করবে:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Fix findings ক্লিক করুন" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="কীভাবে ফাইন্ডিং ঠিক করবেন বেছে নিন" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever ডেভেলপার এজেন্ট</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">আপনার নিজের কোডিং এজেন্ট</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">কীভাবে</td>
<td class="p-3 border border-gray-200">Think4Ever-এর ভেতরে DEV মোডে চলে</td>
<td class="p-3 border border-gray-200">ফিক্স অনুরোধ Claude Code, Cursor বা Codex-এ কপি করুন</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">নিয়ন্ত্রণ</td>
<td class="p-3 border border-gray-200">একটি প্ল্যান দেখায় যাতে তৈরি, বদল বা মোছা প্রতিটি ফাইল এবং প্রতিটি পরিবর্তন কোন চেক ঠিক করে তা তালিকাভুক্ত। আপনি <strong>Confirm &amp; Apply</strong> ক্লিক না করা পর্যন্ত কিছুই বদলায় না</td>
<td class="p-3 border border-gray-200">আপনার টুল নিজের অনুমোদন নিয়মে আপনার লোকাল কপি এডিট করে</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">খরচ</td>
<td class="p-3 border border-gray-200">Think4Ever ক্রেডিট ব্যবহার করে</td>
<td class="p-3 border border-gray-200">আপনার নিজের সাবস্ক্রিপশন ব্যবহার করে, Think4Ever ক্রেডিট নয়</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">ফলাফল সংরক্ষণ</td>
<td class="p-3 border border-gray-200">ওয়ার্কস্পেস ফাইলে লেখে। <strong>Version Control</strong> থেকে কমিট ও পুশ করুন</td>
<td class="p-3 border border-gray-200">রিভিউ আবার চালানোর আগে ঠিক করা কোড Think4Ever-এ আবার ইমপোর্ট করুন</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="পরিকল্পিত পরিবর্তন রিভিউ করুন ও Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">বাহ্যিক টুলের জন্য ফিক্স অনুরোধে থাকে ফাইন্ডিং, প্রমাণ, সুপারিশ এবং পূর্ণ ফলাফল ও গ্রেডিং রুল আনার Think MCP কল।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">ধাপ 6: প্রতিটি রিলিজের আগে আবার চালান</h3>

<p>প্রতি দফা ফিক্সের পর এবং প্রতিটি রিলিজের আগে <strong>Run again</strong> ক্লিক করুন। নতুন রান আপনার ফিক্স যাচাই করে এবং রিগ্রেশন ধরে, যেমন ফিরে আসা সিক্রেট বা সরে যাওয়া অথরাইজেশন চেক। আপনি REST API (<code>POST /v1/projects/{id}/hardening/run</code>) বা MCP-র মাধ্যমেও রান শুরু করতে পারেন, যেমন একটি CI পাইপলাইন থেকে।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">প্রোডাকশনে যাওয়ার প্রস্তাবিত পথ</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>আপনার বিল্ডারের নিজস্ব সিকিউরিটি স্ক্যান চালান, যেমন Lovable-এর প্রি-পাবলিশ চেক।</li>
<li>নয়টি স্তম্ভ জুড়ে Think4Ever দিয়ে অ্যাপ হার্ডেন করুন।</li>
<li>প্রতিটি রিলিজের আগে Think4Ever রিভিউ আবার চালান।</li>
<li>বড় রিলিজের আগে একটি পেনিট্রেশন টেস্ট চালান।</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>এটি কি আমার বিল্ডারের বিল্ট-ইন স্ক্যানের বিকল্প?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। সেটি ব্যবহার চালিয়ে যান। প্রোডাকশন হার্ডেনিং শুধু নিরাপত্তা নয়, নয়টি স্তম্ভই কভার করে এবং যেকোনো উৎসের কোডে কাজ করে।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>রিপোর্টটি কি SOC 2 সার্টিফিকেশন?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। এটি কী যাচাই হয়েছে ও কী পাওয়া গেছে তার প্রমাণ, যা SOC 2 ও GDPR রিভিউয়ে সাহায্য করে, কিন্তু স্বাধীন অডিটরের প্রত্যয়ন নয়।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>এটি কি পেনিট্রেশন টেস্টের বিকল্প?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। এটি অ্যাপ না চালিয়ে সোর্স কোড পড়ে। বড় রিলিজের আগে একটি পেনিট্রেশন টেস্ট চালান।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমার কোডের কী হয়?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>রিভিউ শুধু আপনার Think4Ever ওয়ার্কস্পেসে ইমপোর্ট করা কপি পড়ে। এটি কখনও আপনার কম্পিউটার বা মূল রিপোজিটরির সঙ্গে যুক্ত হয় না। রিভিউয়াররা একটি সারাংশ, ফাইল ট্রি ও ফাইলের একটি সীমিত সেট দেখে, <code>.env</code> মান লুকানো থাকে। 400 KB-এর বড় ফাইল কখনও পড়া হয় না।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>আমাকে কি সবকিছু Think4Ever-এর ভেতরেই ঠিক করতে হবে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>না। আপনি ফাইন্ডিং Claude Code, Cursor বা Codex-কে পাঠিয়ে নিজের পরিবেশে Think4Ever ক্রেডিট ব্যবহার না করে ঠিক করতে পারেন। আপনার টুল যুক্ত করতে দেখুন <a href="/bn/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">কীভাবে: Think-এ ডিজাইন, Claude-এ কোড</a>।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>ঠিক করার পর কি স্কোর বাড়বে?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>রিভিউ আবার চালান। প্রতিটি রান নিজস্ব স্কোর ও রায়সহ সংরক্ষিত থাকে, ফলে আপনি অগ্রগতি ট্র্যাক করতে ও রিগ্রেশন ধরতে পারেন।</p>
</div>
</details>
</div>
</section>

</div>
