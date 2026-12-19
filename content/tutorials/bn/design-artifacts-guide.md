---
title: "ব্লুপ্রিন্টকে কাজে লাগানো"
description: "Think4Ever-এর তৈরি ডিজাইন আর্টিফ্যাক্ট SDLC ধাপ ও ভূমিকা অনুযায়ী কীভাবে ব্যবহার করবেন: রিকোয়ারমেন্ট, ফ্লো, রুল, ডেটা, আর্কিটেকচার, UI ডিজাইন ও রেডিনেস রিপোর্ট।"
seoDescription: 'Think4Ever-এর ডিজাইন আর্টিফ্যাক্ট SDLC ধাপ ও ভূমিকা অনুযায়ী ব্যবহার করুন: রিকোয়ারমেন্ট, ফ্লো, রুল, ডেটা, আর্কিটেকচার, UI ও রেডিনেস রিপোর্ট।'
category: "ডিজাইন ও বিল্ড"
readTime: "8 মিনিটের পড়া"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ওভারভিউ</h2>
<p>প্রতিটি Think4Ever প্রজেক্ট একটি জীবন্ত ব্লুপ্রিন্ট তৈরি করে: রিকোয়ারমেন্ট, ফ্লো, রুল, ডেটা, আর্কিটেকচার ও স্ক্রিন, সবই সংযুক্ত এবং রিভিউযোগ্য। <strong>এই গাইড হলো আর্টিফ্যাক্টগুলো হাতে পাওয়ার পর আপনি সেগুলো দিয়ে কী করবেন তা নিয়ে</strong>: ডেলিভারির প্রতিটি ধাপে কোনগুলো গুরুত্বপূর্ণ, কে কোনটি খুলবে, এবং তা টিমের কী বাঁচায়।</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700"><span class="font-semibold text-gray-900">ডেলিভারি পথ:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Business intent</span>
<span class="text-gray-400">বা</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Existing code</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">জীবন্ত ব্লুপ্রিন্ট</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">যেকোনো এজেন্টে বিল্ড</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">যাচাই ও হার্ডেন</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">নিরাপদে বদলান</span></div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI কোডকে সস্তা করেছে। ব্লুপ্রিন্ট তা ঠিক রাখে।</h2>

<p>কোডিং এজেন্ট তাদের সেশনে যা আছে তা থেকেই কাজ করে। মানুষ প্রত্যেকে সিস্টেমের নিজের অংশটুকু দেখে। Think4Ever-এর ডিজাইন আর্টিফ্যাক্ট সেই যৌথ রেকর্ড যা থেকে দুই পক্ষই পড়ে, তাই রিকোয়ারমেন্ট রিভিউয়ে নেওয়া সিদ্ধান্তই তিন সপ্তাহ পরে একটি এজেন্ট বিল্ড করে।</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">স্বচ্ছতা</h3>
<p class="text-sm text-gray-600">সবাই একই সিস্টেম দেখে, নিজের ভূমিকার উপযোগী দৃশ্যে: বিশ্লেষকের জন্য ফ্লো, ইঞ্জিনিয়ারের জন্য ERD, লিডারের জন্য রেডিনেস স্কোর।</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">সংগতি</h3>
<p class="text-sm text-gray-600">প্রতিটি এজেন্ট ও প্রতিটি ডেভেলপার একই রিভিউ করা স্পেক থেকে বিল্ড করে, যা MCP দিয়ে Claude Code, Cursor, Codex বা Think4Ever-এর নিজস্ব এজেন্টে আনা হয়।</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">নিয়ন্ত্রণ</h3>
<p class="text-sm text-gray-600">পরিবর্তন আগে অনুমোদিত রুল ও ফ্লোর বিপরীতে যাচাই হয়, তাই দ্বন্দ্ব প্রোডাকশনে নয়, রিভিউয়েই ধরা পড়ে।</p>
</div>
</div>

<p class="mt-4">একই আর্টিফ্যাক্ট পাওয়া যায় আপনি এক বাক্যের বিজনেস ইনটেন্ট (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) থেকে শুরু করুন বা একটি রিপোজিটরি (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>) থেকে। এ কারণেই এগুলো পুরো লাইফসাইকেলে কাজে লাগে: নতুন বিল্ড ও উত্তরাধিকারসূত্রে পাওয়া সিস্টেম একইভাবে বর্ণিত হয়।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">ব্লুপ্রিন্টে কী আছে, এবং প্রতিটি কোন প্রশ্নের উত্তর দেয়</h2>

<p>পাঁচটি পরিবারে তেরোটি আর্টিফ্যাক্ট। প্রতিটি কার্ড বলে সে কোন প্রশ্ন মেটায়, কীভাবে ব্যবহার করবেন এবং কার সবচেয়ে বেশি কাজে লাগে।</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Intent <span class="text-sm font-normal text-gray-500 ml-2">আমরা কী বানাচ্ছি, এবং কার জন্য?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Requirements</h4>
<span class="text-xs text-gray-500">tab &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;কেউ কোড লেখার আগে কি আমরা লক্ষ্যে একমত হয়েছিলাম?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> লক্ষ্য, ব্যবহারকারীর রোল, এপিক, ফিচার ও ইউজার স্টোরি, ThinkBrain আপনার উদ্দেশ্য ও উত্তর থেকে তৈরি করে, এবং আপনি অনুমোদন করেন।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> যে স্কোপ চান না তার টিক তুলুন, MVP লক করুন, এবং পরের প্রতিটি আর্টিফ্যাক্টকে একটি একক উৎস দিন যা থেকে তা উদ্ভূত।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">বিজনেস ম্যানেজার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">লিডার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span></div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Concept map</h4>
<span class="text-xs text-gray-500">tab &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;বড় অংশগুলো কী কী, এবং কীভাবে যুক্ত?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> প্রতিটি স্ক্রিন ও বিল্ডিং ব্লকের কনসেপ্ট ব্লক, মডিউল অনুযায়ী সাজানো, প্রতিটিতে সহজ ভাষার সারাংশ, ঘর, অ্যাকশন, সংযোগ ও রোডম্যাপ ধাপ।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> ডিজাইন কার্যকরীভাবে সম্পূর্ণ কি না যাচাই করুন, ডিপেন্ডেন্সি ম্যাপ করুন, এবং কোড না পড়েই কাউকে অনবোর্ড করুন।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">আর্কিটেক্ট</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ডেভেলপার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">বিজনেস ম্যানেজার</span></div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Functional architecture</h4>
<span class="text-xs text-gray-500">tab &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;এই অ্যাপ্লিকেশন আসলে শুরু থেকে শেষ পর্যন্ত কী করে?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> সব স্ক্রিন ও ফ্লো একটি অ্যাপ্লিকেশন কনসেপ্ট হিসেবে শুরু থেকে শেষ পর্যন্ত ম্যাপ করা।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> স্টেকহোল্ডারদের এক দৃশ্যে পুরো প্রোডাক্ট ঘুরিয়ে দেখান, অথবা কোড না খুলে উত্তরাধিকারসূত্রে পাওয়া অ্যাপ বুঝুন।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">বিজনেস ম্যানেজার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">আর্কিটেক্ট</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">পার্টনার</span></div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Behavior <span class="text-sm font-normal text-gray-500 ml-2">এটি কীভাবে কাজ করবে, এবং কী সবসময় সত্য থাকতে হবে?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Business flows</h4>
<span class="text-xs text-gray-500">tab &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;ব্যবহারকারী এটি করলে ধাপে ধাপে কী ঘটে?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> ট্রিগার থেকে ফলাফল পর্যন্ত প্রতিটি প্রক্রিয়া: অ্যাক্টর, নম্বরযুক্ত ধাপ, সিদ্ধান্ত, সাফল্য ও ব্যর্থতার পথ এবং স্পর্শ করা ডেটা।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> বিল্ডের আগে UX ফাঁক খুঁজে বের করুন, এবং সাফল্য ও ব্যর্থতার পথ থেকে সরাসরি টেস্ট সিনারিও বের করুন।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">বিজনেস ম্যানেজার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ডেভেলপার</span></div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Business rules</h4>
<span class="text-xs text-gray-500">tab &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;কোড নির্বিশেষে ব্যবসাকে কোন যুক্তি পরিচালনা করে?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> সহজ ভাষা ও সংক্ষিপ্ত এক্সপ্রেশন, রুলের ধরন, তীব্রতা, রোডম্যাপ ধাপ, যুক্ত অবজেক্ট/ফ্লো এবং লঙ্ঘনের আচরণ।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> ব্যবসার মালিকের সঙ্গে রিভিউ করুন, কেউ লিখে রাখেনি এমন যুক্তি ধরুন, এবং প্রস্তাবিত পরিবর্তন অনুমোদিত উদ্দেশ্যের বিপরীতে যাচাই করুন।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">বিজনেস ম্যানেজার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">সিকিউরিটি</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ডেভেলপার</span></div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Roles &amp; permissions</h4>
<span class="text-xs text-gray-500">tab &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;কে কী দেখতে ও করতে পারে?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> ব্যবহারকারীর ধরন ও অনুমোদিত অ্যাকশন, যা ফ্রন্টএন্ড ও API-র জন্য অ্যাক্সেস কন্ট্রোল লিস্ট গঠন করে।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> কোড লেখার আগেই অ্যাক্সেস ঠিক করুন, তারপর তার বিপরীতে টেস্ট ও অডিট করুন।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">সিকিউরিটি</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">আর্কিটেক্ট</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span></div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Structure <span class="text-sm font-normal text-gray-500 ml-2">এটি কী দিয়ে তৈরি, এবং ডেটা কোথায় যায়?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Data objects</h4>
<span class="text-xs text-gray-500">tab &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;এই সিস্টেমের বিশেষ্যগুলো কী কী?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> ঘর, টাইপ ও কী সহ এনটিটি, এবং সম্পর্ক (যেমন একটি পোষা প্রাণী একটি ক্যাটাগরির অন্তর্গত; প্রতিটি প্রাণীর অর্ডার)।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> প্রতিটি এজেন্টকে আসল স্কিমা দিন, যাতে কেউ নিজে একটি বানিয়ে না নেয়।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">ডেভেলপার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">আর্কিটেক্ট</span></div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Integration maps &amp; APIs</h4>
<span class="text-xs text-gray-500">tab &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;সিস্টেমের বাইরে আমরা কার সঙ্গে কথা বলি?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> বাহ্যিক সিস্টেম (পেমেন্ট, AI মডেল, আইডেন্টিটি), ডেটা বিনিময়ের বিন্দু, API এন্ডপয়েন্ট, লাইফসাইকেল ইভেন্ট ও কনফিগ।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> থার্ড-পার্টি ঝুঁকি ও চুক্তির পরিবর্তন আগেভাগে ধরুন, এবং এনভায়রনমেন্ট পরিকল্পনা করুন।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">আর্কিটেক্ট</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">সিকিউরিটি</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ডেভেলপার</span></div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Technical architecture &amp; diagrams</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;এটি কীভাবে তৈরি, এবং ডেটা কীভাবে চলে?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> সোর্স ফাইলের সঙ্গে যুক্ত স্তর অনুযায়ী কম্পোনেন্ট, এবং ডায়াগ্রাম (ERD, DFD, সিকিউরিটি, ইনফ্রা, সিকোয়েন্স, স্ট্যাক)।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> ডিজাইন সিদ্ধান্ত রিভিউ করুন, অডিটরদের ব্রিফ করুন, এবং ডায়াগ্রাম স্থায়ীভাবে কোডের সঙ্গে সমন্বিত রাখুন।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">আর্কিটেক্ট</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">সিকিউরিটি</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">লিডার</span></div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Experience <span class="text-sm font-normal text-gray-500 ml-2">মানুষ কী দেখবে?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI designs</h4>
<span class="text-xs text-gray-500">tab &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;বিল্ড করার খরচ করার আগে, এটিই কি আমাদের অনুমোদিত প্রোডাক্ট?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> প্রতিটি কনসেপ্ট ব্লকের জন্য একটি স্ক্রিন, সব স্ক্রিনের ইন্টারঅ্যাকটিভ প্রিভিউ, ডেস্কটপ/ট্যাবলেট/মোবাইল দৃশ্য, পয়েন্ট-করে-বলার এডিট।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> লুক ও ফ্লোর সাইন-অফ আগেভাগে নিন; কোডিং এজেন্টরা পরিকল্পিত UI-র বিপরীতে স্ক্রিন ধরে ধরে বিল্ড করে।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">বিজনেস ম্যানেজার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ডেভেলপার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">লিডার</span></div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Delivery &amp; assurance <span class="text-sm font-normal text-gray-500 ml-2">আমরা কী ডেলিভার করি, কোন ক্রমে, এবং তা কি প্রস্তুত?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Requirements docs</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;যে স্টেকহোল্ডার লগ ইন করবেন না তাঁকে আমি কী পাঠাব?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> Concept Summary, Functional Spec, Technical Spec ও Database Design, জীবন্ত ব্লুপ্রিন্ট থেকে পুনরায় তৈরি।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> স্পনসর, ক্লায়েন্ট ও অডিটরদের এমন আনুষ্ঠানিক স্পেক দিন যা আসলে যা বিল্ড হয়েছে তার সঙ্গে মেলে।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">লিডার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">পার্টনার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">বিজনেস ম্যানেজার</span></div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Roadmap phases &amp; build plan</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;আমরা আগে কী বানাব, আর কে বানাবে?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> ডিজাইন থেকে উদ্ভূত ধাপ, এবং রিভিউযোগ্য প্ল্যান যেখানে প্রতিটি ধাপ পেজ, API, এজেন্ট ও টার্গেট স্ক্রিনের নাম বলে।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> টুকরো টুকরো করে রিলিজ করুন, কিছু চলার আগে প্ল্যান অনুমোদন করুন, এবং ধাপে ধাপে অগ্রগতি ট্র্যাক করুন।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">বিজনেস ম্যানেজার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">আর্কিটেক্ট</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">লিডার</span></div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Production readiness report</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;আসল ব্যবহারকারীদের সামনে এটি রাখা কি নিরাপদ?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">যা আছে</strong> 9টি স্তম্ভে 39টি চেক, ফাইন্ডিং, রেডিনেস স্কোর ও A&ndash;E গ্রেডসহ, MCP-র মাধ্যমে Fix findings হ্যান্ড-অফসহ।</div>
<div><strong class="text-gray-900 block font-semibold">যেভাবে ব্যবহার করবেন</strong> রিলিজ গেট করুন, তীব্রতা অনুযায়ী ফিক্সের অগ্রাধিকার দিন, এবং কী অডিট হয়েছে তার প্রমাণ রাখুন।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center"><span class="text-xs text-gray-500 font-medium mr-1">দর্শক:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">সিকিউরিটি</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">লিডার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">আর্কিটেক্ট</span></div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">কোন আর্টিফ্যাক্ট কোন ধাপে কাজে লাগে</h2>

<p>ব্লুপ্রিন্ট কোনো ডিজাইন-ধাপের ডেলিভারেবল নয় যা তুলে রাখা হয়। বেশিরভাগ আর্টিফ্যাক্ট বিল্ড, টেস্ট ও পরিবর্তনের পুরো সময় কাজ করে।</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm"><span class="text-xs font-bold uppercase tracking-wider text-gray-500">লেজেন্ড:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">প্রাথমিক:</strong> আর্টিফ্যাক্ট এখানে সিদ্ধান্ত চালায়
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">সহায়ক:</strong> দেখা হয় বা তার বিপরীতে যাচাই হয়
</span></div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">আর্টিফ্যাক্ট</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; আবিষ্কার ও সংজ্ঞা</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; ডিজাইন</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; বিল্ড</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; টেস্ট ও যাচাই</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; রিলিজ ও হার্ডেন</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; পরিচালনা ও পরিবর্তন</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Requirements</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Concept map</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Functional architecture</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Business flows</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Business rules</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roles &amp; permissions</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Data objects</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Integration maps &amp; APIs</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Technical architecture &amp; diagrams</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI designs</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Requirements docs</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roadmap &amp; build plan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Production readiness report</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="সহায়ক"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="প্রাথমিক"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">ছয়টি মুহূর্ত যেখানে ব্লুপ্রিন্ট ফল দেয়</h2>

<p>প্রতিটি ধাপের জন্য: আপনি কোন মুহূর্তে আছেন, কোন আর্টিফ্যাক্ট খুলবেন, তা দিয়ে কী করবেন, এবং টিম বদলে কী পায়। স্ক্রিনগুলো আসল Think4Ever প্রজেক্টের; যেকোনোটিতে ক্লিক করে বড় করুন।</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">ধাপ 1 &middot; আবিষ্কার ও সংজ্ঞা</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">একটি ব্যবসায়িক উদ্দেশ্যকে সবার সই করা স্কোপে রূপ দিন</h3>
<p class="text-sm italic text-gray-600 mb-4">আপনার একটি আইডিয়া, ব্রিফ বা Jira ব্যাকলগ আছে, আর একটি ঘরভর্তি মানুষ যারা প্রত্যেকে আলাদা কিছু কল্পনা করছে।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>উদ্দেশ্যটি একটি ফলাফল হিসেবে লিখুন।</strong> &ldquo;গ্রাহকরা রিফান্ড চাইতে পারে, ম্যানেজাররা ব্যতিক্রম রিভিউ করেন, প্রতিটি সিদ্ধান্ত গ্রাহকের কাছে দৃশ্যমান থাকে।&rdquo; স্পেক থাকলে সংযুক্ত করুন বা Jira থেকে ইমপোর্ট করুন।</li>
<li>Requirements Analysis-এ <strong>ThinkBrain-এর প্রশ্নের উত্তর দিন।</strong> অনিশ্চিত হলে <em>Let AI decide</em> ব্যবহার করুন এবং তার পছন্দ পরে রিভিউ করুন।</li>
<li><strong>তৈরি হওয়া Requirements একসঙ্গে রিভিউ করুন:</strong> লক্ষ্য, রোল, এপিক, ইউজার স্টোরি। স্কোপের বাইরে যা তার টিক তুলুন, তারপর Approve &amp; Build।</li>
<li>ব্যবসার মালিকের সঙ্গে <strong>বিজনেস রুলগুলো জোরে পড়ুন।</strong> এগুলোই সেই সিদ্ধান্ত যা সবচেয়ে বেশি অনুক্ত থাকে।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700"><span class="font-bold text-[#FF7A1A] block mb-1">আপনি যা পান</span>
প্রোডাক্টের একটি অনুমোদিত, সহজ ভাষার সংজ্ঞা, যা থেকে পরের প্রতিটি আর্টিফ্যাক্ট ও প্রতিটি এজেন্ট উদ্ভূত। মতভেদ ধরা পড়ে রিভিউয়ে, স্প্রিন্ট ডেমোতে নয়।</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="অ্যাপ্লিকেশনের কী অর্জন করা উচিত তা জিজ্ঞেস করা অ্যাপ্লিকেশন ডিজাইন স্ক্রিন, একটি বিজনেস উদ্দেশ্যের বক্স ও তৈরি সমাধান ডিজাইনসহ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ফলাফল থেকে শুরু করুন।</strong> উদ্দেশ্যের বক্স, সঙ্গে শুরু করার জন্য 299টি তৈরি সমাধান ডিজাইন।</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="চেকবক্স ও Approve and Build বোতামসহ তৈরি ইউজার স্টোরির তালিকা দেখানো রিকোয়ারমেন্ট রিভিউ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>কিছু বিল্ড হওয়ার আগে অনুমোদন করুন।</strong> রোল, এপিক ও ইউজার স্টোরি, প্রতিটিই টিক-যোগ্য।</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">ধাপ 2 &middot; ডিজাইন</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">বিল্ডের খরচ করার আগে পুরো সিস্টেম দেখুন</h3>
<p class="text-sm italic text-gray-600 mb-4">রিকোয়ারমেন্ট অনুমোদিত। এখন প্রশ্ন হলো ডিজাইন সম্পূর্ণ, সংগত ও বিল্ডযোগ্য কি না।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Concept Ready সারাংশ খুলুন।</strong> এটি গুনে দেখায় কী তৈরি হয়েছে: কনসেপ্ট ব্লক, ডেটা অবজেক্ট, ফ্লো, রুল, ইন্টিগ্রেশন ও রোল।</li>
<li>প্রধান যাত্রাগুলোর <strong>বিজনেস ফ্লো ঘুরে দেখুন।</strong> প্রতিটি সিদ্ধান্তের সাফল্য ও ব্যর্থতা দুই পথই আছে কি না, এবং প্রতিটি ধাপ সঠিক ডেটা ছুঁয়েছে কি না যাচাই করুন।</li>
<li><strong>UI স্ক্রিন তৈরি করুন,</strong> প্রতিটি কনসেপ্ট ব্লকের জন্য একটি, এবং Preview Designs-এ ক্লিক করে প্রোডাক্টটি মকআপ হিসেবে ঘুরে দেখুন।</li>
<li>টেক লিডের সঙ্গে <strong>আর্কিটেকচার ও ডেটা অবজেক্ট রিভিউ করুন।</strong> যা কিছু ঠিক করার তা এখানেই করুন, চ্যাটে বা সরাসরি এডিটে, যখন খরচ কম।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700"><span class="font-bold text-[#FF7A1A] block mb-1">আপনি যা পান</span>
ডেভেলপমেন্টের আগে অ্যাপ্লিকেশনের একটি 360-ডিগ্রি দৃশ্য: ব্যবসায়িক উদ্দেশ্য, টেকনিক্যাল স্পেক, লুক অ্যান্ড ফিল ও অপারেশনাল ওয়ার্কফ্লো, এমনভাবে সংযুক্ত যে একটিতে পরিবর্তন অন্যগুলোতেও দেখা যায়।</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="কনসেপ্ট ব্লক, ডেটা অবজেক্ট, ফ্লো, রুল, ইন্টিগ্রেশন ও রোলের সংখ্যাসহ কনসেপ্ট ম্যাপের ওপর Concept Ready ডায়ালগ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready।</strong> অবসর পরিকল্পনার উদাহরণে, উদ্দেশ্যের একটি অনুচ্ছেদ থেকে 75টি ব্লুপ্রিন্ট আইটেম।</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="প্রক্রিয়ার ধাপ ও শাখা দেখানো বিজনেস ফ্লো ক্যানভাস" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>বিজনেস ফ্লো,</strong> প্রতিটি ধাপে সিদ্ধান্ত ও ডেটাসহ।</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="তৈরি স্ক্রিনের গ্রিডসহ UI Designs ট্যাব" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UI ডিজাইন,</strong> প্রতিটি কনসেপ্ট ব্লকের জন্য একটি স্ক্রিন।</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">ধাপ 3 &middot; বিল্ড</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">প্রতিটি কোডিং এজেন্টকে একই রিভিউ করা স্পেক দিন</h3>
<p class="text-sm italic text-gray-600 mb-4">কোড লেখা হতে যাচ্ছে, সম্ভবত একসঙ্গে কয়েকজন মানুষ ও কয়েকটি এজেন্টের হাতে।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>কে বিল্ড করবে বেছে নিন।</strong> প্ল্যাটফর্মের Think4Ever এজেন্ট, অথবা আপনার নিজের সাবস্ক্রিপশনে Claude Code, Cursor, Codex ও অন্য MCP টুল। যেভাবেই হোক ব্লুপ্রিন্ট একটি মেশিন-পাঠযোগ্য স্পেক।</li>
<li>MCP &amp; Tools-এর মাধ্যমে <strong>আপনার এজেন্ট একবার যুক্ত করুন।</strong> তারপর সে কনসেপ্ট, ফ্লো, রুল, ডেটা অবজেক্ট ও স্ক্রিন আন্দাজ না করে পড়ে।</li>
<li><strong>রোডম্যাপ ধাপ অনুযায়ী পরিকল্পনা করুন।</strong> এখন যে ধাপগুলো বিল্ড করবেন শুধু সেগুলো টিক দিন, Draft plan ক্লিক করুন, এবং Confirm and run-এর আগে প্রতিটি ধাপের পেজ, API, ডেটা, এজেন্ট ও টার্গেট স্ক্রিন রিভিউ করুন।</li>
<li>পরিকল্পিত UI-র বিপরীতে <strong>স্ক্রিন ধরে ধরে বিল্ড করুন।</strong> যে টিম UI ডিজাইন বাদ দেয় তারা কোডিং টুলকে স্ক্রিন বানাতে দেয়, এবং তা চোখে পড়ে।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700"><span class="font-bold text-[#FF7A1A] block mb-1">আপনি যা পান</span>
এজেন্টরা একটি সিস্টেম তৈরি না করে একটি নির্দিষ্ট করা সিস্টেম বাস্তবায়ন করে। একটি Claude Code সেশনে এজেন্ট Think4Ever থেকে 23-এনটিটির একটি ERD ও নামকরা রুল এনে সেগুলোর বিপরীতে কোড করেছে, নতুন করে কিছু বোঝাতে হয়নি।</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="পেজ, API ও এজেন্টসহ বিল্ড ধাপের তালিকা দেখানো Review plan ডায়ালগ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>প্ল্যান রিভিউ করুন।</strong> প্রতিটি ধাপ বলে সে কী বানায় এবং কোন এজেন্ট তা করে। আপনি নিশ্চিত না করা পর্যন্ত কিছু চলে না।</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Claude Code, Cursor, Codex ও Think4Ever Agents সহ How do you want to build it ডায়ালগ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>আপনার এজেন্ট, আমাদের ব্লুপ্রিন্ট।</strong> বাহ্যিক টুল Think4Ever ক্রেডিট ব্যবহার করে না।</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Claude Code, Codex, Cursor, VS Code, Gemini CLI ও Devin-এর সঙ্গে সংযুক্ত Think MCP Server" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> যেকোনো MCP ক্লায়েন্টকে ব্লুপ্রিন্ট সরবরাহ করে।</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">ধাপ 4 &middot; টেস্ট ও যাচাই</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">যা কোড হয়েছে তার বিপরীতে নয়, যা অনুমোদিত হয়েছে তার বিপরীতে টেস্ট করুন</h3>
<p class="text-sm italic text-gray-600 mb-4">অ্যাপ চলছে। একটি চলমান অ্যাপ বিল্ডের ফলাফল, প্রতিটি রিকোয়ারমেন্ট পূরণের প্রমাণ নয়।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>ফ্লোকে টেস্ট সিনারিওতে রূপ দিন।</strong> প্রতিটি ফ্লোর ট্রিগার, অ্যাক্টর, ধাপ ও ব্যর্থতার পথ একটি তৈরি টেস্ট আউটলাইন।</li>
<li><strong>প্রতিটি রুলের লঙ্ঘনের পথ টেস্ট করুন।</strong> রুল ঠিক বলে দেয় ভাঙলে কী হওয়া উচিত (400 দিয়ে প্রত্যাখ্যান, আবার অথেনটিকেট, রিফরম্যাট), তাই প্রত্যাশিত ফলাফল আগে থেকেই লেখা।</li>
<li><strong>Roles &amp; permissions-এর বিপরীতে অ্যাক্সেস যাচাই করুন,</strong> একবারে একটি রোল।</li>
<li><strong>বিল্ড হওয়া স্ক্রিন UI ডিজাইনের সঙ্গে তুলনা করুন,</strong> এবং অমিল ব্লুপ্রিন্ট কনটেক্সট সংযুক্ত করে টাস্ক হিসেবে দাখিল করুন।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700"><span class="font-bold text-[#FF7A1A] block mb-1">আপনি যা পান</span>
অনুমোদিত রুল থেকে টেস্ট ফলাফল পর্যন্ত একটি অনুসরণযোগ্য রেখা। Think4Ever সাইটের নিজের উদাহরণ: 24 ঘণ্টায় অনুমোদিত কিন্তু 48 ঘণ্টায় বাস্তবায়িত একটি রিফান্ড উইন্ডো রিলিজের আগেই ধরা পড়ে, গ্রাহকের অভিযোগের পরে নয়।</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="রুলের ধরন, তীব্রতা, ধাপ, এক্সপ্রেশন, যুক্ত অবজেক্ট ও ফ্লো এবং লঙ্ঘনের আচরণ দেখানো বিজনেস রুলের তালিকা" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>বিজনেস রুল, Petstore।</strong> &ldquo;Username is the unique business key&rdquo;: এক্সপ্রেশন <code>!exists(user, user.username)</code>, রেজিস্ট্রেশন ও প্রোফাইলের সঙ্গে যুক্ত, লঙ্ঘনে 400 দিয়ে প্রত্যাখ্যাত।</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="ট্রিগার, অ্যাক্টর ও নম্বরযুক্ত ধাপসহ বিজনেস ফ্লো বিস্তারিত প্যানেল" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ফ্লো বিস্তারিত।</strong> Pet Search &amp; Discovery: স্ট্যাটাস যাচাই, কোয়েরি, তালিকা ফেরত বা 400। এটিই একটি টেস্ট কেস।</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">ধাপ 5 &middot; রিলিজ ও হার্ডেন</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">প্রমাণের ভিত্তিতে go বা no-go ঠিক করুন</h3>
<p class="text-sm italic text-gray-600 mb-4">কাউকে সাইন-অফ করতে হয়। আজকাল সেটি প্রায়ই এমন কোডের ওপর আন্দাজ, যা কেউ পুরোপুরি রিভিউ করেনি।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Production Hardening চালান।</strong> প্রতিটি স্তম্ভের জন্য একটি রিভিউয়ার এজেন্ট কনসেপ্ট, ফাইল ট্রি ও কোড পড়ে, তারপর 39টি চেক স্কোর করে।</li>
<li><strong>আগে সারাংশ পড়ুন।</strong> এটি চেকলিস্টের আগে সবচেয়ে জরুরি ফিক্সটির নাম সহজ ভাষায় বলে।</li>
<li>MCP-র মাধ্যমে ব্যর্থ চেকগুলো Think4Ever এজেন্ট বা আপনার নিজের এজেন্টকে দিতে <strong>Fix findings ক্লিক করুন,</strong> তারপর আবার চালান।</li>
<li><strong>রিকোয়ারমেন্ট ডক আবার তৈরি করুন,</strong> যাতে স্পনসর, ক্লায়েন্ট বা অডিটরকে দেওয়া স্পেক রিলিজের সঙ্গে মেলে।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700"><span class="font-bold text-[#FF7A1A] block mb-1">আপনি যা পান</span>
একটি রেডিনেস স্কোর, একটি গ্রেড এবং ফাইন্ডিংয়ের তালিকা যা আপনি এক্সপোর্ট করে রাখতে পারেন, মিটিংয়ে আশ্বাসের বদলে।</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="স্কোর 57, গ্রেড D, 2টি ব্যর্থ, 15টি সতর্কতা, 5টি উত্তীর্ণ ও একটি সিকিউরিটি চেকলিস্টসহ Natter-এর প্রোডাকশন রেডিনেস রিপোর্ট" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Natter রেডিনেস রিপোর্ট।</strong> ছয় মিনিটেরও কম সময়ে 86টি ফাইল রিভিউ: স্কোর 57, গ্রেড D। শীর্ষ ফাইন্ডিং SEC-03, সার্ভার-সাইড অথরাইজেশন নেই: যেকোনো সংযুক্ত ব্যবহারকারী যে কারও ছদ্মবেশ নিতে পারত।</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Concept Summary, Functional Specification, Technical Specification ও Database Design কার্ডসহ Requirements Documents পেজ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>রিকোয়ারমেন্ট ডক,</strong> প্রতিটিতে Open ও Rebuild, বর্তমান ব্লুপ্রিন্ট থেকে পুনরায় তৈরি।</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">ধাপ 6 &middot; পরিচালনা ও পরিবর্তন</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">বিদ্যমান সিস্টেম না ভেঙে বদলান</h3>
<p class="text-sm italic text-gray-600 mb-4">অ্যাপ লাইভ, বা উত্তরাধিকারসূত্রে পাওয়া, এবং যারা লিখেছিল তারা হয়তো আর নেই। প্রতিটি পরিবর্তন একটি ঝুঁকি।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>কোড ম্যাপ করুন।</strong> Analyze existing code বেছে নিন, রিপোজিটরি ও ব্রাঞ্চ দেখিয়ে দিন। সোর্স রিপোজিটরি বদলায় না।</li>
<li><strong>সারাংশ দিয়ে অনবোর্ড করুন।</strong> নতুন টিম সদস্যরা আগে স্ক্রিনের সারাংশ ও বিজনেস ফ্লো পড়ে, তারপর আর্কিটেকচার। কোড পড়ার চেয়ে এটি অনেক দ্রুত।</li>
<li><strong>ব্লুপ্রিন্টে পরিবর্তনের পরিকল্পনা করুন।</strong> ব্লক, তার আইটেম, সংযোগ বা ধাপ এডিট করুন, তারপর দেখুন তা কোন ফ্লো, রুল ও অবজেক্ট ছুঁয়েছে।</li>
<li><strong>বাইরের পরিবর্তনের পর আবার স্ক্যান করুন।</strong> কোড Think4Ever-এর বাইরে বদলে গেলে নতুন স্ক্যান ব্লুপ্রিন্টকে আবার সমন্বিত করে।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700"><span class="font-bold text-[#FF7A1A] block mb-1">আপনি যা পান</span>
যে সিস্টেমের কিছুই ডকুমেন্ট ছিল না তার জন্য উদ্ধার করা ডকুমেন্টেশন, দ্রুততর অনবোর্ডিং, এবং পরিবর্তন জমা হওয়ার আগে প্রভাব যাচাই।</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="মডিউল ও গ্রাহকের যাত্রা অনুযায়ী সাজানো OpenAPI Petstore স্ক্রিন ও ব্লক আর্কিটেকচার" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, কোড থেকে ম্যাপ করা।</strong> চারটি মডিউল ও গ্রাহকের যাত্রা: অথরাইজ, ব্রাউজ, একটি পোষা প্রাণী দেখা, অর্ডার করা ও পরিচালনা।</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="স্তর অনুযায়ী সাজানো কম্পোনেন্টসহ অ্যাপ্লিকেশনের টেকনিক্যাল আর্কিটেকচার" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">স্তর অনুযায়ী <strong>টেকনিক্যাল আর্কিটেকচার,</strong> প্রতিটি ব্লক তার ফাইলের সঙ্গে যুক্ত।</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="ধাপ, আইটেম ও সংযোগসহ Edit Block ডায়ালগ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ব্লক এডিট করুন:</strong> ধাপ, আইটেম ও সংযোগ।</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">একই ব্লুপ্রিন্ট, ভিন্ন প্রথম ক্লিক</h2>

<p>পার্সোনা প্রজেক্টের Value and Differentiation ড্রাফট অনুসরণ করে। প্রতিটি প্যানেল বলে ব্যক্তিটি আসলে কী জিজ্ঞেস করছে, কোন আর্টিফ্যাক্ট আগে খুলবে, একটি সংক্ষিপ্ত রুটিন, এবং পরে তিনি কী দাবি করতে পারবেন।</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">বিজনেস লিডার &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;AI ডেভেলপমেন্টে যা খরচ করছি তার ওপর কি আমরা নিয়ন্ত্রণ ও রিটার্ন পাচ্ছি?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">প্রথমে খুলুন:</span>
<div class="flex flex-wrap gap-1.5"><span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">প্রোডাকশন রেডিনেস রিপোর্ট</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">রিকোয়ারমেন্ট ডক</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">রোডম্যাপ ধাপ</span></div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>প্রতিটি রিলিজ ক্যান্ডিডেটের রেডিনেস স্কোর ও গ্রেড দেখুন।</li>
<li>আপনি যে প্রোগ্রামের স্পনসর তার Concept Summary পড়ুন।</li>
<li>বাজেটের আগে রোডম্যাপ ধাপ চান, পরে নয়।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>ফলাফল:</strong> টিম, ভেন্ডর ও এজেন্ট জুড়ে একটি নিয়ন্ত্রিত রেকর্ড; জ্ঞান যা কোম্পানির কাছে থাকে; অডিটর বা গ্রাহক চাইলে প্রমাণ প্রস্তুত।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;কী বিল্ড হচ্ছে তার নিয়ন্ত্রণ না হারিয়ে AI ডেভেলপমেন্ট স্কেল করুন।&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">বিজনেস ম্যানেজার &middot; প্রোডাক্ট ওনার, BA, ডেলিভারি ম্যানেজার</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;যা শিপ হবে তা কি আমাদের অনুমোদিতটির সঙ্গে মিলবে?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">প্রথমে খুলুন:</span>
<div class="flex flex-wrap gap-1.5"><span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">রিকোয়ারমেন্ট</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">বিজনেস ফ্লো</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">বিজনেস রুল</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI ডিজাইন</span></div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>রিকোয়ারমেন্ট অনুমোদন করুন এবং স্কোপের বাইরে যা তার টিক তুলুন।</li>
<li>প্রধান ফ্লোগুলো ঘুরে দেখুন এবং স্টেকহোল্ডারদের সঙ্গে UI প্রিভিউ ক্লিক করে দেখুন।</li>
<li>প্রতিটি রুলের তীব্রতা ও লঙ্ঘনের আচরণ রিভিউ করুন, তারপর ধাপ অনুযায়ী বিল্ড প্ল্যান অনুমোদন করুন।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>ফলাফল:</strong> যা শিপ হয় তা অনুমোদিতটির সঙ্গে মেলে, দেরিতে কম চমক, এবং রুল থেকে কোড পর্যন্ত একটি অনুসরণযোগ্য রেখা।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;উদ্দেশ্য অনুমোদন করুন। জানুন যে তা বিল্ড হয়েছে।&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">আর্কিটেক্ট &middot; টেক লিড</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;দশটি এজেন্ট কোড লিখলে আমি ডিজাইন অক্ষত রাখব কীভাবে?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">প্রথমে খুলুন:</span>
<div class="flex flex-wrap gap-1.5"><span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">টেকনিক্যাল আর্কিটেকচার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ডেটা অবজেক্ট</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ইন্টিগ্রেশন ম্যাপ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">কনসেপ্ট ম্যাপ</span></div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>বিল্ড শুরুর আগে স্তর অনুযায়ী আর্কিটেকচার ও ERD রিভিউ করুন।</li>
<li>টিমের এজেন্টদের MCP-র মাধ্যমে যুক্ত করুন যাতে তারা একই চুক্তি পড়ে।</li>
<li>পরিবর্তন অনুমোদনের আগে ব্লুপ্রিন্টে প্রভাব যাচাই করুন; প্রতিটি রিলিজের আগে হার্ডেনিং চালান।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>ফলাফল:</strong> আর্কিটেকচার যা শুধু ডকুমেন্ট নয়, প্রয়োগ করা হয়, এবং লিগ্যাসি সিস্টেমের নিরাপদ রিফ্যাক্টরিং ও আধুনিকায়ন।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;আপনার আর্কিটেকচার, প্রতিটি এজেন্টে প্রয়োগ করা।&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">ডেভেলপার</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;প্রতিটি এজেন্টকে কেন আমি বারবার প্রোডাক্টটি বোঝাচ্ছি?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">প্রথমে খুলুন:</span>
<div class="flex flex-wrap gap-1.5"><span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">কনসেপ্ট ম্যাপ ও সারাংশ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">ডেটা অবজেক্ট</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">বিজনেস রুল</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI ডিজাইন</span></div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Claude Code, Cursor বা Codex প্রজেক্টের সঙ্গে একবার যুক্ত করুন।</li>
<li>কোড লেখার আগে এজেন্টকে কনসেপ্ট, স্কিমা ও রুল টেনে আনতে বলুন।</li>
<li>উত্তরাধিকারসূত্রে পাওয়া রিপোতে আগে ব্লক সারাংশ ও ফ্লো পড়ুন।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>ফলাফল:</strong> কম বারবার-প্রম্পট ও রিওয়ার্ক, এজেন্ট যারা স্কিমা বানানো বন্ধ করে, এবং অপরিচিত কোড লাইন ধরে না পড়েই অনবোর্ডিং।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;প্রতিটি এজেন্টকে প্রোডাক্ট বোঝানো বন্ধ করুন।&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; সিকিউরিটি &middot; রিস্ক ও কমপ্লায়েন্স</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;এটি কী করার কথা ছিল, আর আমি কি প্রমাণ করতে পারি যে তা করে?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">প্রথমে খুলুন:</span>
<div class="flex flex-wrap gap-1.5"><span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">বিজনেস ফ্লো</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">বিজনেস রুল</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Roles &amp; permissions</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">রেডিনেস রিপোর্ট</span></div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>ফ্লোর ব্যর্থতার পথ ও রুলের লঙ্ঘন থেকে টেস্ট কেস বের করুন।</li>
<li>পারমিশন ম্যাট্রিক্সের বিপরীতে একবারে একটি রোল ধরে অ্যাক্সেস টেস্ট করুন।</li>
<li>রিভিউ প্রমাণ হিসেবে DFD, সিকিউরিটি ডায়াগ্রাম ও হার্ডেনিং রিপোর্ট ব্যবহার করুন।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>ফলাফল:</strong> যে কোড তারা লেখেননি তার ডকুমেন্টেশন, ডেটা ফ্লো ও যুক্ত রুল, এবং তীব্রতা অনুযায়ী সাজানো ফাইন্ডিং।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;শুধু ডিফ নয়, সিস্টেমটিই রিভিউ করুন।&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">কনসাল্টিং ও ডেলিভারি পার্টনার</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;নিয়ন্ত্রিত ফলাফল ডেলিভার করে পরিষ্কারভাবে হস্তান্তর করব কীভাবে?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">প্রথমে খুলুন:</span>
<div class="flex flex-wrap gap-1.5"><span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">ফাংশনাল আর্কিটেকচার</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">রিকোয়ারমেন্ট ডক</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">বিল্ড প্ল্যান</span></div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>প্রথম সপ্তাহে ক্লায়েন্টের বিদ্যমান সিস্টেম ম্যাপ করুন।</li>
<li>স্কোপ ও ধাপ স্লাইডে নয়, ব্লুপ্রিন্টে একমত হোন।</li>
<li>কোডের সঙ্গে ব্লুপ্রিন্ট ও পুনরায় তৈরি স্পেক হস্তান্তর করুন।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>ফলাফল:</strong> একটি পুনরাবৃত্তিযোগ্য ডেলিভারি পদ্ধতি যা তারা ফলাফল হিসেবে বিক্রি করতে পারে, এবং ক্লায়েন্টের কাছে পরিষ্কারভাবে জ্ঞান হস্তান্তর।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;বুঝুন, এনকোড করুন, বিল্ড করুন, নিয়ন্ত্রণ করুন।&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">তিনটি প্রজেক্ট, শুরু থেকে শেষ</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Intent থেকে</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">AI অবসর পরিকল্পনাকারী</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">একটি অনুচ্ছেদ: একটি ব্যক্তিগত অবসর-পরিকল্পনার অ্যাপ যা একজন পেশাদার ইনভেস্টমেন্ট ব্যাংকারের মতো পরামর্শ দেয়। পূর্ণ আবিষ্কার ও একটি অনুমোদনের পর ThinkBrain নিচের ব্লুপ্রিন্ট তৈরি করেছে।</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ব্লক</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ডেটা অবজেক্ট</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ফ্লো</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">রুল</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ইন্টিগ্রেশন</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">রোল</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Login থেকে Scenario Modeling ও Admin Console পর্যন্ত 23টি স্ক্রিন, তিনটি রোডম্যাপ ধাপে। এজেন্টরা লঞ্চ পর্যন্ত একটি 22-ধাপের প্ল্যান সম্পন্ন করেছে।</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">বিদ্যমান কোড থেকে</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">পোষা প্রাণী, অর্ডার ও ব্যবহারকারীর জন্য একটি পাবলিক Spring Boot API, GitHub থেকে ইমপোর্ট করা (26টি ফাইল)। কেউ ডিজাইন ডকুমেন্ট লেখেনি; Think4Ever একটি উদ্ধার করেছে।</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">স্ক্রিন</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ফ্লো</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">রুল</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">অবজেক্ট</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">রোল</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">মডিউল</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">&ldquo;Username is unique&rdquo; ও &ldquo;Session token expires after 1h&rdquo;-এর মতো রুল সরাসরি সহজ ভাষায় উদ্ধার হয়ে নিশ্চিতকরণের জন্য রাখা হয়েছে।</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">প্রোডাকশন হার্ডেনিং</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter মেসেজিং অ্যাপ</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Lovable দিয়ে তৈরি একটি React মেসেজিং ফ্রন্টএন্ড। এটি সম্পূর্ণ দেখাচ্ছিল। রেডিনেস রিভিউ অন্য কথা বলেছে।</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">রেডিনেস</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">গ্রেড</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ফাইল</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ব্যর্থ</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">সতর্কতা</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">উত্তীর্ণ</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">আইডেন্টিটি পুরোপুরি ক্লায়েন্টের দেওয়া ছিল, তাই যে কেউ যে কারও ছদ্মবেশ নিতে পারত। Fix findings-এর মাধ্যমে সরাসরি একটি এজেন্টকে হস্তান্তর করা হয়েছে।</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="কোড বিশ্লেষণের সময় ডোমেইন ধরে ভরে ওঠা Project Structure Map" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Petstore বিশ্লেষণ হওয়ার সময় ডোমেইন ধরে ভরে ওঠা <strong>স্ট্রাকচার ম্যাপ।</strong></figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="একটি স্ক্রিনের সহজ ভাষার সারাংশ: এটি কোথায় খাপ খায় ও কে ব্যবহার করে" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ব্লক সারাংশ:</strong> এখানে আপনি কী করতে পারেন, কে ব্যবহার করে, জানার বিষয়।</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="সম্পর্কসহ Pet, User, Order, Category ও Tag ডেটা অবজেক্ট" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ডেটা অবজেক্ট:</strong> Pet, User, Order, Category, Tag।</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="স্ট্যাক, সিকিউরিটি, ইনফ্রাস্ট্রাকচার, ERD, DFD ও অন্য ডায়াগ্রাম কার্ডসহ Technical Diagrams গ্যালারি" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>টেকনিক্যাল ডায়াগ্রাম</strong> গ্যালারি (Dev mode)।</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">ডিজাইন আর্টিফ্যাক্ট লাইভ থাকলে কী বদলায়</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">মুহূর্ত</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2"><span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>জীবন্ত ব্লুপ্রিন্ট ছাড়া</span></div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2"><span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Think4Ever-এর আর্টিফ্যাক্ট সহ</span></div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">কিক-অফ</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">স্লাইড ও টিকেটে রিকোয়ারমেন্ট, প্রতিটি টিম আলাদাভাবে ব্যাখ্যা করে</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">অনুমোদিত লক্ষ্য, রোল, এপিক ও স্টোরি, যা থেকে পরের প্রতিটি আর্টিফ্যাক্ট উদ্ভূত</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">ডিজাইন রিভিউ</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">একবার আঁকা ডায়াগ্রাম, পরের স্প্রিন্টেই পুরোনো</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">কনসেপ্ট, ফ্লো, ডেটা ও স্ক্রিন একসঙ্গে তৈরি এবং সংযুক্ত রাখা</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">এজেন্ট সেশন</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">প্রতিটি সেশনের প্রথম অংশ ডেটা মডেল ও রুল আবার বর্ণনায় যায়</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">এজেন্ট MCP-র মাধ্যমে স্কিমা, রুল ও স্ক্রিন টেনে এনে সেগুলোর বিপরীতে বিল্ড করে</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">টেস্টিং</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">যে কোড লেখা হয়েছে তা থেকে রিভার্স-ইঞ্জিনিয়ার করা টেস্ট কেস</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">অনুমোদিত ফ্লো ও রুল লঙ্ঘনের পথ থেকে নেওয়া টেস্ট কেস</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">রিলিজ</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">আস্থার ভিত্তিতে Go/no-go</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">রেডিনেস স্কোর, গ্রেড ও র‍্যাংক করা ফাইন্ডিং, ফিক্স এজেন্টদের হস্তান্তরসহ</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">পরিবর্তন ও অনবোর্ডিং</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">কোড পড়ুন, যারা বাকি আছে তাদের জিজ্ঞেস করুন</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">সারাংশ ও ফ্লো পড়ুন, ব্লুপ্রিন্টে প্রভাব যাচাই করুন, সমন্বিত থাকতে আবার স্ক্যান করুন</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">সূত্র ও টীকা</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>আর্টিফ্যাক্টের বিবরণ:</strong> think4ever.com ডকস (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), Think4Ever User Manual v1.1, এবং কীভাবে গাইড <a href="/bn/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Build an Application from Intent</a>, <a href="/bn/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Turn Existing Code into a Living Blueprint</a> ও <a href="/bn/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Design in Think, Code in Claude</a>।</li>
<li><strong>উদাহরণ ও সংখ্যা:</strong> সেই গাইড, Production Hardening white paper (Natter) এবং <em>One Spec, Every Agent</em> white paper (Claude Code সেশন) থেকে নেওয়া। 24-বনাম-48-ঘণ্টার রিফান্ড উদাহরণ think4ever.com-এর How it works পেজ থেকে।</li>
<li><strong>পার্সোনা, ফলাফল ও বার্তা:</strong> প্রজেক্টের Value and Differentiation ড্রাফট থেকে আসে। পার্সোনার রুটিন ও ধাপের ম্যাপ এই গাইডের জন্য লেখা সুপারিশ, স্বয়ংক্রিয় প্রোডাক্ট আচরণ নয়।</li>
<li><strong>স্ক্রিনশট:</strong> টেকনিক্যাল ডায়াগ্রাম ও রিকোয়ারমেন্ট-ডকের স্ক্রিনশট ইউজার ম্যানুয়াল থেকে এসেছে এবং আগের Dev-mode ইন্টারফেস দেখায়।</li>
</ul>
</section>

</div>
