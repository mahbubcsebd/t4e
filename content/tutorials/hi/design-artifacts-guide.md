---
title: "ब्लूप्रिंट को काम पर लगाना"
description: "Think4Ever जो डिज़ाइन आर्टिफ़ैक्ट बनाता है उन्हें SDLC चरण और रोल के हिसाब से कैसे इस्तेमाल करें: आवश्यकताएँ, फ़्लो, नियम, डेटा, आर्किटेक्चर, UI डिज़ाइन और रेडीनेस रिपोर्ट।"
seoDescription: "Think4Ever के डिज़ाइन आर्टिफ़ैक्ट चरण और रोल के हिसाब से इस्तेमाल करें: आवश्यकताएँ, फ़्लो, नियम, डेटा, आर्किटेक्चर, UI और रेडीनेस रिपोर्ट।"
category: "डिज़ाइन और बिल्ड"
readTime: "8 मिनट का पठन"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">अवलोकन</h2>
<p>हर Think4Ever प्रोजेक्ट एक Living Blueprint बनाता है: आवश्यकताएँ, फ़्लो, नियम, डेटा, आर्किटेक्चर और स्क्रीन, सब आपस में जुड़े और सब समीक्षा-योग्य। <strong>यह गाइड इस बारे में है कि ये आर्टिफ़ैक्ट मिल जाने के बाद आप उनका क्या करें</strong>: डिलीवरी के हर चरण में कौन-से मायने रखते हैं, कौन-सा किसे खोलना चाहिए, और इससे टीम का क्या बचता है।</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">डिलीवरी का रास्ता:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">बिज़नेस इरादा</span>
<span class="text-gray-400">या</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">मौजूदा कोड</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Living Blueprint</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">किसी भी एजेंट से बनाएँ</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">जाँचें और हार्डन करें</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">सुरक्षित रूप से बदलें</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI ने कोड को सस्ता बना दिया। ब्लूप्रिंट उसे सही रखता है।</h2>

<p>कोडिंग एजेंट वही इस्तेमाल करते हैं जो उनके सेशन में है। लोग सिस्टम का अपना-अपना हिस्सा देखते हैं। Think4Ever के डिज़ाइन आर्टिफ़ैक्ट वह साझा रिकॉर्ड हैं जिससे दोनों पढ़ते हैं, इसलिए आवश्यकताओं की समीक्षा में लिया गया निर्णय वही होता है जिस पर कोई एजेंट तीन हफ़्ते बाद बनाता है।</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">स्पष्टता</h3>
<p class="text-sm text-gray-600">सब एक ही सिस्टम देखते हैं, अपने रोल के अनुकूल दृश्य में: एनालिस्ट के लिए फ़्लो, इंजीनियर के लिए ERD, लीडर के लिए रेडीनेस स्कोर।</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">तालमेल</h3>
<p class="text-sm text-gray-600">हर एजेंट और हर डेवलपर उसी समीक्षित स्पेक से बनाता है, जो MCP के ज़रिए Claude Code, Cursor, Codex या Think4Ever के अपने एजेंटों में खींचा जाता है।</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">नियंत्रण</h3>
<p class="text-sm text-gray-600">बदलावों को पहले मंज़ूर नियमों और फ़्लो के विरुद्ध जाँचा जाता है, इसलिए टकराव प्रोडक्शन में नहीं, समीक्षा में दिखता है।</p>
</div>
</div>

<p class="mt-4">आप बिज़नेस इरादे के एक वाक्य से शुरू करें (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) या किसी रिपॉजिटरी से (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>), वही आर्टिफ़ैक्ट निकलते हैं। यही उन्हें पूरे जीवनचक्र में उपयोगी बनाता है: नए बिल्ड और विरासत में मिले सिस्टम एक ही तरह वर्णित होते हैं।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">ब्लूप्रिंट में क्या है, और हर एक किस सवाल का जवाब देता है</h2>

<p>पाँच परिवारों में तेरह आर्टिफ़ैक्ट। हर कार्ड बताता है कि वह किस सवाल को सुलझाता है, उसे कैसे इस्तेमाल करें, और किसे उससे सबसे ज़्यादा फ़ायदा होता है।</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. इरादा <span class="text-sm font-normal text-gray-500 ml-2">हम क्या बना रहे हैं, और किसके लिए?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">आवश्यकताएँ</h4>
<span class="text-xs text-gray-500">टैब &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;क्या किसी के कोड लिखने से पहले हम लक्ष्य पर सहमत हुए थे?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> लक्ष्य, यूज़र रोल, एपिक, फ़ीचर और यूज़र स्टोरी, जो ThinkBrain आपके उद्देश्य और जवाबों से बनाता है और फिर आप मंज़ूर करते हैं।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> जो दायरा नहीं चाहिए उसे अनटिक करें, MVP तय करें, और हर बाद के आर्टिफ़ैक्ट को एक ही स्रोत दें जिससे वह बनता है।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">बिज़नेस मैनेजर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">लीडर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">कॉन्सेप्ट मैप</h4>
<span class="text-xs text-gray-500">टैब &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;बड़े हिस्से कौन-से हैं, और वे आपस में कैसे जुड़ते हैं?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> हर स्क्रीन और बिल्डिंग ब्लॉक के लिए कॉन्सेप्ट ब्लॉक, मॉड्यूल के अनुसार समूहित, हर एक में सरल भाषा का सारांश, फ़ील्ड, एक्शन, कनेक्शन और रोडमैप फ़ेज़।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> जाँचें कि डिज़ाइन कार्यात्मक रूप से पूरा है, निर्भरताओं का नक्शा बनाएँ, और किसी को कोड पढ़े बिना ऑनबोर्ड करें।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">आर्किटेक्ट</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">डेवलपर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">बिज़नेस मैनेजर</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">फ़ंक्शनल आर्किटेक्चर</h4>
<span class="text-xs text-gray-500">टैब &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;यह एप्लिकेशन असल में शुरू से अंत तक क्या करता है?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> सभी स्क्रीन और फ़्लो, एक एप्लिकेशन कॉन्सेप्ट के रूप में शुरू से अंत तक मैप किए हुए।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> स्टेकहोल्डर को एक ही दृश्य में पूरा प्रोडक्ट दिखाएँ, या कोड खोले बिना विरासत में मिला ऐप समझें।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">बिज़नेस मैनेजर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">आर्किटेक्ट</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">पार्टनर</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. व्यवहार <span class="text-sm font-normal text-gray-500 ml-2">यह कैसे काम करे, और हमेशा क्या सच रहना चाहिए?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">बिज़नेस फ़्लो</h4>
<span class="text-xs text-gray-500">टैब &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;जब कोई यूज़र यह करता है तो चरण-दर-चरण क्या होता है?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> हर प्रक्रिया ट्रिगर से नतीजे तक: कर्ता, क्रमांकित चरण, निर्णय, सफलता और विफलता के रास्ते, और छुआ गया डेटा।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> बिल्ड से पहले UX की कमियाँ खोजें, और सफलता व विफलता के रास्तों से सीधे टेस्ट परिदृश्य निकालें।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">बिज़नेस मैनेजर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">डेवलपर</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">बिज़नेस नियम</h4>
<span class="text-xs text-gray-500">टैब &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;कोड से स्वतंत्र, बिज़नेस को कौन-सा तर्क चलाता है?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> सरल भाषा और छोटा एक्सप्रेशन, नियम का प्रकार, गंभीरता, रोडमैप फ़ेज़, जुड़े ऑब्जेक्ट/फ़्लो, और उल्लंघन का व्यवहार।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> बिज़नेस ओनर के साथ समीक्षा करें, वह तर्क पकड़ें जो किसी ने लिखा नहीं, और प्रस्तावित बदलावों को मंज़ूर इरादे के विरुद्ध जाँचें।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">बिज़नेस मैनेजर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">सिक्योरिटी</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">डेवलपर</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">रोल और अनुमतियाँ</h4>
<span class="text-xs text-gray-500">टैब &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;कौन क्या देख और कर सकता है?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> यूज़र के प्रकार और अनुमत एक्शन, जो फ़्रंटएंड और API के लिए एक्सेस कंट्रोल सूची बनाते हैं।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> कोड बनने से पहले एक्सेस तय करें, फिर उसके विरुद्ध टेस्ट और ऑडिट करें।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">सिक्योरिटी</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">आर्किटेक्ट</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. संरचना <span class="text-sm font-normal text-gray-500 ml-2">यह किससे बना है, और डेटा कहाँ जाता है?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">डेटा ऑब्जेक्ट</h4>
<span class="text-xs text-gray-500">टैब &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;इस सिस्टम की संज्ञाएँ क्या हैं?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> फ़ील्ड, प्रकार और कुंजियों वाली एंटिटी, और संबंध (जैसे पालतू जानवर किसी श्रेणी का होता है; हर पालतू के ऑर्डर)।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> हर एजेंट को असली स्कीमा दें ताकि कोई भी अपना न गढ़े।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">डेवलपर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">आर्किटेक्ट</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">इंटीग्रेशन मैप और API</h4>
<span class="text-xs text-gray-500">टैब &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;सिस्टम के बाहर हम किससे बात करते हैं?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> बाहरी सिस्टम (पेमेंट, AI मॉडल, पहचान), डेटा आदान-प्रदान के बिंदु, API एंडपॉइंट, लाइफ़साइकल इवेंट और कॉन्फ़िग।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> तीसरे पक्ष का जोखिम और कॉन्ट्रैक्ट बदलाव जल्दी पहचानें, और एनवायरनमेंट की योजना बनाएँ।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">आर्किटेक्ट</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">सिक्योरिटी</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">डेवलपर</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">तकनीकी आर्किटेक्चर और डायग्राम</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;यह कैसे बना है, और डेटा कैसे चलता है?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> लेयर के अनुसार कॉम्पोनेंट, सोर्स फ़ाइलों से जुड़े, साथ में डायग्राम (ERD, DFD, सिक्योरिटी, इन्फ़्रा, सीक्वेंस, स्टैक)।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> डिज़ाइन निर्णयों की समीक्षा करें, ऑडिटर को जानकारी दें, और डायग्राम को हमेशा कोड के अनुरूप रखें।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">आर्किटेक्ट</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">सिक्योरिटी</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">लीडर</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. अनुभव <span class="text-sm font-normal text-gray-500 ml-2">लोग क्या देखेंगे?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI डिज़ाइन</h4>
<span class="text-xs text-gray-500">टैब &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;क्या यह वही प्रोडक्ट है जिसे हमने मंज़ूर किया था, इसे बनाने पर पैसे खर्चने से पहले?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> हर कॉन्सेप्ट ब्लॉक के लिए एक स्क्रीन, सभी स्क्रीन का इंटरैक्टिव प्रीव्यू, डेस्कटॉप/टैबलेट/मोबाइल दृश्य, इशारा करके बदलाव माँगना।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> लुक और फ़्लो पर जल्दी मंज़ूरी लें; कोडिंग एजेंट योजनाबद्ध UI के विरुद्ध स्क्रीन-दर-स्क्रीन बनाते हैं।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">बिज़नेस मैनेजर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">डेवलपर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">लीडर</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. डिलीवरी और आश्वासन <span class="text-sm font-normal text-gray-500 ml-2">हम क्या भेजते हैं, किस क्रम में, और क्या वह तैयार है?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">आवश्यकता दस्तावेज़</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;जो स्टेकहोल्डर लॉग इन नहीं करेगा उसे मैं क्या भेजूँ?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> Concept Summary, Functional Spec, Technical Spec और Database Design, लाइव ब्लूप्रिंट से फिर से बनाए गए।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> स्पॉन्सर, क्लाइंट और ऑडिटर को ऐसे औपचारिक स्पेक दें जो असल में बने से मेल खाते हों।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">लीडर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">पार्टनर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">बिज़नेस मैनेजर</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">रोडमैप फ़ेज़ और बिल्ड प्लान</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;हम पहले क्या बनाएँ, और उसे कौन बनाए?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> डिज़ाइन से निकले फ़ेज़, और समीक्षा-योग्य प्लान जिसमें हर चरण पेज, API, एजेंट और लक्षित स्क्रीन का नाम बताता है।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> टुकड़ों में रिलीज़ करें, कुछ चलने से पहले प्लान मंज़ूर करें, और प्रगति चरण-दर-चरण ट्रैक करें।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">बिज़नेस मैनेजर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">आर्किटेक्ट</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">लीडर</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">प्रोडक्शन रेडीनेस रिपोर्ट</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;क्या इसे असली यूज़र के सामने रखना सुरक्षित है?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">इसमें है</strong> 9 स्तंभों में 39 जाँचें, निष्कर्ष, रेडीनेस स्कोर और A&ndash;E ग्रेड के साथ, और MCP के ज़रिए Fix findings हैंड-ऑफ़।</div>
<div><strong class="text-gray-900 block font-semibold">इसका उपयोग</strong> रिलीज़ पर रोक-टोक करें, गंभीरता के हिसाब से फ़िक्स को प्राथमिकता दें, और जो ऑडिट हुआ उसका प्रमाण रखें।</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">किसके लिए:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">सिक्योरिटी</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">लीडर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">आर्किटेक्ट</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">कौन-सा आर्टिफ़ैक्ट किस चरण में काम आता है</h2>

<p>ब्लूप्रिंट डिज़ाइन-चरण की ऐसी डिलीवरेबल नहीं जो अलमारी में रख दी जाए। ज़्यादातर आर्टिफ़ैक्ट बिल्ड, टेस्ट और बदलाव के दौरान भी काम करते रहते हैं।</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">संकेत:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">मुख्य:</strong> यहाँ आर्टिफ़ैक्ट निर्णय चलाता है
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">सहायक:</strong> देखा या मिलान किया जाता है
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">आर्टिफ़ैक्ट</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; खोज और परिभाषा</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; डिज़ाइन</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; बिल्ड</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; टेस्ट और सत्यापन</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; रिलीज़ और हार्डनिंग</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; संचालन और बदलाव</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">आवश्यकताएँ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">कॉन्सेप्ट मैप</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">फ़ंक्शनल आर्किटेक्चर</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">बिज़नेस फ़्लो</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">बिज़नेस नियम</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">रोल और अनुमतियाँ</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">डेटा ऑब्जेक्ट</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">इंटीग्रेशन मैप और API</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">तकनीकी आर्किटेक्चर और डायग्राम</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI डिज़ाइन</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">आवश्यकता दस्तावेज़</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">रोडमैप और बिल्ड प्लान</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">प्रोडक्शन रेडीनेस रिपोर्ट</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="सहायक"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="मुख्य"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">छह मौके जहाँ ब्लूप्रिंट फल देता है</h2>

<p>हर चरण के लिए: आप किस मोड़ पर हैं, कौन-से आर्टिफ़ैक्ट खोलने हैं, उनका क्या करना है, और टीम को क्या वापस मिलता है। स्क्रीन असली Think4Ever प्रोजेक्ट की हैं; बड़ा करने के लिए किसी पर क्लिक करें।</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">चरण 1 &middot; खोज और परिभाषा</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">बिज़नेस उद्देश्य को ऐसे दायरे में बदलें जिस पर सब हस्ताक्षर करें</h3>
<p class="text-sm italic text-gray-600 mb-4">आपके पास एक विचार, एक ब्रीफ़ या Jira बैकलॉग है, और कमरे में ऐसे लोग हैं जिनमें से हर एक कुछ अलग सोच रहा है।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>उद्देश्य को नतीजे के रूप में लिखें।</strong> &ldquo;ग्राहक रिफ़ंड का अनुरोध कर सकते हैं, मैनेजर अपवादों की समीक्षा करते हैं, हर निर्णय ग्राहक को दिखता रहता है।&rdquo; अगर आपके पास स्पेक हैं तो उन्हें अटैच करें या Jira से इम्पोर्ट करें।</li>
<li>Requirements Analysis में <strong>ThinkBrain के सवालों के जवाब दें</strong>। जहाँ पक्का न हों वहाँ <em>Let AI decide</em> इस्तेमाल करें और उसके चुनाव की समीक्षा बाद में करें।</li>
<li><strong>बनी हुई आवश्यकताओं की समीक्षा</strong> साथ मिलकर करें: लक्ष्य, रोल, एपिक, यूज़र स्टोरी। जो दायरे से बाहर है उसे अनटिक करें, फिर Approve &amp; Build।</li>
<li>बिज़नेस ओनर के साथ <strong>बिज़नेस नियम ज़ोर से पढ़ें</strong>। ये वे निर्णय हैं जो सबसे ज़्यादा अनकहे रह जाते हैं।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">आपको क्या मिलता है</span>
प्रोडक्ट की एक मंज़ूर, सरल भाषा की परिभाषा, जिससे हर बाद का आर्टिफ़ैक्ट और हर एजेंट बनता है। असहमतियाँ समीक्षा में सामने आती हैं, स्प्रिंट डेमो में नहीं।
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="एप्लिकेशन डिज़ाइन स्क्रीन जो पूछती है कि एप्लिकेशन को क्या हासिल करना है, बिज़नेस उद्देश्य बॉक्स और तैयार सॉल्यूशन डिज़ाइन के साथ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>नतीजे से शुरू करें।</strong> उद्देश्य बॉक्स, और शुरू करने के लिए 299 तैयार सॉल्यूशन डिज़ाइन।</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="चेकबॉक्स और Approve and Build बटन के साथ बनी यूज़र स्टोरी सूचीबद्ध करती आवश्यकताओं की समीक्षा" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>कुछ बनने से पहले मंज़ूरी दें।</strong> रोल, एपिक और यूज़र स्टोरी, हर एक टिक करने योग्य।</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">चरण 2 &middot; डिज़ाइन</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">बनाने पर पैसे खर्चने से पहले पूरा सिस्टम देखें</h3>
<p class="text-sm italic text-gray-600 mb-4">आवश्यकताएँ मंज़ूर हो गईं। अब सवाल यह है कि क्या डिज़ाइन पूरा, सुसंगत और बनाने योग्य है।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Concept Ready सारांश खोलें।</strong> वह गिनता है कि क्या बना: कॉन्सेप्ट ब्लॉक, डेटा ऑब्जेक्ट, फ़्लो, नियम, इंटीग्रेशन और रोल।</li>
<li>मुख्य यात्राओं के <strong>बिज़नेस फ़्लो देखें</strong>। जाँचें कि हर निर्णय का सफलता और विफलता, दोनों रास्ता है, और हर चरण सही डेटा को छूता है।</li>
<li><strong>UI स्क्रीन बनाएँ</strong>, हर कॉन्सेप्ट ब्लॉक के लिए एक, और Preview Designs पर क्लिक करके प्रोडक्ट को मॉकअप की तरह देखें।</li>
<li>टेक लीड के साथ <strong>आर्किटेक्चर और डेटा ऑब्जेक्ट की समीक्षा करें</strong>। कुछ भी यहीं, चैट या सीधे एडिट से, ठीक करें जब वह अभी सस्ता है।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">आपको क्या मिलता है</span>
डेवलपमेंट से पहले एप्लिकेशन का 360 डिग्री दृश्य: बिज़नेस इरादा, तकनीकी स्पेक, लुक एंड फ़ील और ऑपरेशनल वर्कफ़्लो, आपस में जुड़े हुए ताकि एक में बदलाव दूसरों में दिखे।
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="कॉन्सेप्ट मैप के ऊपर Concept Ready डायलॉग, जो कॉन्सेप्ट ब्लॉक, डेटा ऑब्जेक्ट, फ़्लो, नियम, इंटीग्रेशन और रोल की गिनती सूचीबद्ध करता है" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready।</strong> रिटायरमेंट-प्लानिंग के उदाहरण में, इरादे के एक अनुच्छेद से 75 ब्लूप्रिंट आइटम।</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="प्रक्रिया के चरण और शाखाएँ दिखाता बिज़नेस फ़्लो कैनवास" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>बिज़नेस फ़्लो</strong>, हर चरण के निर्णय और डेटा के साथ।</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="बनी हुई स्क्रीन की ग्रिड वाला UI Designs टैब" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UI डिज़ाइन,</strong> हर कॉन्सेप्ट ब्लॉक के लिए एक स्क्रीन।</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">चरण 3 &middot; बिल्ड</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">हर कोडिंग एजेंट को वही समीक्षित स्पेक दें</h3>
<p class="text-sm italic text-gray-600 mb-4">कोड लिखा जाने वाला है, शायद एक साथ कई लोगों और कई एजेंटों द्वारा।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>चुनें कि कौन बनाए।</strong> प्लैटफ़ॉर्म पर Think4Ever एजेंट, या आपके अपने सब्सक्रिप्शन पर Claude Code, Cursor, Codex और अन्य MCP टूल। दोनों तरह ब्लूप्रिंट एक मशीन-पठनीय स्पेक है।</li>
<li>MCP &amp; Tools के ज़रिए <strong>अपना एजेंट एक बार जोड़ें</strong>। फिर वह कॉन्सेप्ट, फ़्लो, नियम, डेटा ऑब्जेक्ट और स्क्रीन अंदाज़े से नहीं, पढ़कर जानता है।</li>
<li><strong>रोडमैप फ़ेज़ के हिसाब से योजना बनाएँ।</strong> सिर्फ़ वे फ़ेज़ टिक करें जो अभी बनाने हैं, Draft plan पर क्लिक करें, और Confirm and run से पहले हर चरण के पेज, API, डेटा, एजेंट और लक्षित स्क्रीन की समीक्षा करें।</li>
<li>योजनाबद्ध UI के विरुद्ध <strong>स्क्रीन-दर-स्क्रीन बनाएँ</strong>। जो टीमें UI डिज़ाइन छोड़ देती हैं वे कोडिंग टूल को स्क्रीन गढ़ने देती हैं, और यह दिखता है।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">आपको क्या मिलता है</span>
एजेंट कोई सिस्टम गढ़ने के बजाय एक निर्दिष्ट सिस्टम लागू करते हैं। एक Claude Code सेशन में एजेंट ने Think4Ever से 23-एंटिटी ERD और नामित नियम खींचे और उनके विरुद्ध कोड किया, बिना दोबारा समझाए।
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="पेज, API और एजेंट के साथ बिल्ड चरण सूचीबद्ध करता Review plan डायलॉग" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>प्लान की समीक्षा करें।</strong> हर चरण बताता है कि वह क्या बनाता है और कौन-सा एजेंट करता है। आपके पुष्टि करने तक कुछ नहीं चलता।</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Claude Code, Cursor, Codex और Think4Ever Agents के साथ How do you want to build it डायलॉग" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>आपका एजेंट, हमारा ब्लूप्रिंट।</strong> बाहरी टूल Think4Ever क्रेडिट इस्तेमाल नहीं करते।</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Claude Code, Codex, Cursor, VS Code, Gemini CLI और Devin से जुड़ता Think MCP Server" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> ब्लूप्रिंट को किसी भी MCP क्लाइंट तक पहुँचाता है।</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">चरण 4 &middot; टेस्ट और सत्यापन</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">जो मंज़ूर हुआ उसके विरुद्ध टेस्ट करें, जो कोड हुआ उसके नहीं</h3>
<p class="text-sm italic text-gray-600 mb-4">ऐप चलता है। चलता हुआ ऐप बिल्ड का नतीजा है, इस बात का प्रमाण नहीं कि हर आवश्यकता पूरी हुई।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>फ़्लो को टेस्ट परिदृश्यों में बदलें।</strong> हर फ़्लो का ट्रिगर, कर्ता, चरण और विफलता के रास्ते एक तैयार टेस्ट रूपरेखा हैं।</li>
<li><strong>हर नियम के उल्लंघन का रास्ता टेस्ट करें।</strong> नियम ठीक-ठीक बताते हैं कि टूटने पर क्या होना चाहिए (400 से अस्वीकार करना, दोबारा प्रमाणीकरण, रीफ़ॉर्मैट), इसलिए अपेक्षित नतीजा पहले से लिखा है।</li>
<li><strong>Roles &amp; permissions के विरुद्ध एक्सेस जाँचें,</strong> एक बार में एक रोल।</li>
<li><strong>बनी स्क्रीन की UI डिज़ाइन से तुलना करें,</strong> और बेमेल को ब्लूप्रिंट संदर्भ के साथ टास्क के रूप में दर्ज करें।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">आपको क्या मिलता है</span>
मंज़ूर नियम से टेस्ट नतीजे तक एक ट्रेस-योग्य रेखा। Think4Ever साइट का अपना उदाहरण: 24 घंटे पर मंज़ूर पर 48 पर लागू हुई रिफ़ंड विंडो रिलीज़ से पहले पकड़ी जाती है, ग्राहक की शिकायत के बाद नहीं।
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="नियम का प्रकार, गंभीरता, फ़ेज़, एक्सप्रेशन, जुड़े ऑब्जेक्ट और फ़्लो, और उल्लंघन पर व्यवहार दिखाती बिज़नेस नियमों की सूची" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>बिज़नेस नियम, Petstore।</strong> &ldquo;Username is the unique business key&rdquo;: एक्सप्रेशन <code>!exists(user, user.username)</code>, रजिस्ट्रेशन और प्रोफ़ाइल से जुड़ा, उल्लंघन पर 400 से अस्वीकृत।</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="ट्रिगर, कर्ता और क्रमांकित चरणों वाला बिज़नेस फ़्लो विवरण पैनल" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>फ़्लो विवरण।</strong> Pet Search &amp; Discovery: स्टेटस वैलिडेट करें, क्वेरी करें, सूची लौटाएँ या 400। यही एक टेस्ट केस है।</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">चरण 5 &middot; रिलीज़ और हार्डनिंग</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">प्रमाण के आधार पर तय करें: जाना है या नहीं</h3>
<p class="text-sm italic text-gray-600 mb-4">किसी को मंज़ूरी देनी होती है। आज वह अक्सर ऐसे कोड पर अंदाज़ा होता है जिसकी किसी ने पूरी समीक्षा नहीं की।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Production Hardening चलाएँ।</strong> हर स्तंभ के लिए एक रिव्यूअर एजेंट कॉन्सेप्ट, फ़ाइल ट्री और कोड पढ़ता है, फिर 39 जाँचों को स्कोर करता है।</li>
<li><strong>पहले सारांश पढ़ें।</strong> वह चेकलिस्ट से पहले सबसे ज़रूरी फ़िक्स का नाम सरल भाषा में बताता है।</li>
<li><strong>Fix findings पर क्लिक करें</strong> ताकि असफल जाँचें Think4Ever एजेंट या आपके अपने एजेंट को MCP से सौंपी जाएँ, फिर दोबारा चलाएँ।</li>
<li><strong>आवश्यकता दस्तावेज़ फिर बनाएँ</strong> ताकि स्पॉन्सर, क्लाइंट या ऑडिटर को दिए स्पेक रिलीज़ से मेल खाएँ।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">आपको क्या मिलता है</span>
एक रेडीनेस स्कोर, एक ग्रेड और निष्कर्षों की सूची जिसे आप एक्सपोर्ट करके रख सकते हैं, किसी मीटिंग में दिए आश्वासन के बजाय।
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Natter की प्रोडक्शन रेडीनेस रिपोर्ट: स्कोर 57, ग्रेड D, 2 असफल, 15 चेतावनियाँ, 5 पास और एक सिक्योरिटी चेकलिस्ट" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Natter रेडीनेस रिपोर्ट।</strong> छह मिनट से कम में 86 फ़ाइलों की समीक्षा: स्कोर 57, ग्रेड D। सबसे ऊपर का निष्कर्ष, SEC-03, सर्वर-साइड ऑथराइज़ेशन का न होना है: कोई भी जुड़ा यूज़र किसी का भी रूप धर सकता था।</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Concept Summary, Functional Specification, Technical Specification और Database Design कार्ड वाला Requirements Documents पेज" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>आवश्यकता दस्तावेज़</strong>, हर एक में Open और Rebuild, मौजूदा ब्लूप्रिंट से फिर बने हुए।</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">चरण 6 &middot; संचालन और बदलाव</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">मौजूदा सिस्टम को तोड़े बिना बदलें</h3>
<p class="text-sm italic text-gray-600 mb-4">ऐप लाइव है, या विरासत में मिला है, और जिन्होंने उसे लिखा वे जा चुके हो सकते हैं। हर बदलाव एक जोखिम है।</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>कोड का नक्शा बनाएँ।</strong> Analyze existing code चुनें, रिपॉजिटरी और ब्रांच बताएँ। स्रोत रिपॉजिटरी नहीं बदलती।</li>
<li><strong>सारांशों से ऑनबोर्ड करें।</strong> नए टीम सदस्य पहले स्क्रीन सारांश और बिज़नेस फ़्लो पढ़ते हैं, फिर आर्किटेक्चर। यह कोड पढ़ने से कहीं तेज़ है।</li>
<li><strong>बदलाव की योजना ब्लूप्रिंट में बनाएँ।</strong> ब्लॉक, उसके आइटम, कनेक्शन या फ़ेज़ एडिट करें, फिर जाँचें कि वह किन फ़्लो, नियमों और ऑब्जेक्ट को छूता है।</li>
<li><strong>बाहरी बदलावों के बाद फिर स्कैन करें।</strong> अगर कोड Think4Ever के बाहर बदला, तो नया स्कैन ब्लूप्रिंट को फिर कोड के अनुरूप ले आता है।</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">आपको क्या मिलता है</span>
जिन सिस्टम का कोई दस्तावेज़ नहीं था उनका दस्तावेज़ वापस मिला, तेज़ ऑनबोर्डिंग, और बदलाव लागू होने से पहले प्रभाव के लिए जाँचे गए।
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="मॉड्यूल में समूहित OpenAPI Petstore स्क्रीन और ब्लॉक आर्किटेक्चर, ग्राहक यात्रा के साथ" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, कोड से मैप किया हुआ।</strong> चार मॉड्यूल और ग्राहक यात्रा: ऑथराइज़ करना, ब्राउज़ करना, पालतू जानवर देखना, ऑर्डर देना और सँभालना।</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="लेयर के अनुसार समूहित कॉम्पोनेंट वाला एप्लिकेशन तकनीकी आर्किटेक्चर" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>तकनीकी आर्किटेक्चर</strong> लेयर के अनुसार, हर ब्लॉक अपनी फ़ाइलों से जुड़ा।</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="फ़ेज़, आइटम और कनेक्शन वाला Edit Block डायलॉग" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ब्लॉक एडिट करें</strong>: फ़ेज़, आइटम और कनेक्शन।</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">वही ब्लूप्रिंट, अलग पहला क्लिक</h2>

<p>पर्सोना प्रोजेक्ट के Value and Differentiation ड्राफ़्ट का अनुसरण करते हैं। हर पैनल बताता है कि व्यक्ति असल में क्या पूछ रहा है, कौन-से आर्टिफ़ैक्ट पहले खोलने हैं, एक छोटी दिनचर्या, और बाद में वे क्या दावा कर सकते हैं।</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">बिज़नेस लीडर &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;क्या हम AI डेवलपमेंट पर जो खर्च करते हैं उससे नियंत्रण और रिटर्न पा रहे हैं?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">पहले खोलें:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">प्रोडक्शन रेडीनेस रिपोर्ट</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">आवश्यकता दस्तावेज़</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">रोडमैप फ़ेज़</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>हर रिलीज़ कैंडिडेट पर रेडीनेस स्कोर और ग्रेड जाँचें।</li>
<li>जिन प्रोग्राम को आप स्पॉन्सर करते हैं उनका Concept Summary पढ़ें।</li>
<li>बजट के बाद नहीं, पहले रोडमैप फ़ेज़ माँगें।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>नतीजा:</strong> टीमों, वेंडरों और एजेंटों के पार एक शासित रिकॉर्ड; ज्ञान जो कंपनी के पास रहता है; ऑडिटर या ग्राहक के माँगने पर तैयार प्रमाण।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;क्या बन रहा है उस पर नियंत्रण खोए बिना AI डेवलपमेंट को बढ़ाएँ।&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">बिज़नेस मैनेजर &middot; प्रोडक्ट ओनर, BA, डिलीवरी मैनेजर</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;क्या जो भेजा जाएगा वह हमारे मंज़ूर किए से मेल खाएगा?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">पहले खोलें:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">आवश्यकताएँ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">बिज़नेस फ़्लो</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">बिज़नेस नियम</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI डिज़ाइन</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>आवश्यकताएँ मंज़ूर करें और जो दायरे से बाहर है उसे अनटिक करें।</li>
<li>मुख्य फ़्लो देखें और स्टेकहोल्डर के साथ UI प्रीव्यू में क्लिक करके घूमें।</li>
<li>हर नियम की गंभीरता और उल्लंघन पर व्यवहार की समीक्षा करें, फिर फ़ेज़ के अनुसार बिल्ड प्लान मंज़ूर करें।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>नतीजा:</strong> जो भेजा जाता है वह मंज़ूर किए से मेल खाता है, देर से आने वाले झटके कम, और नियम से कोड तक एक ट्रेस-योग्य रेखा।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;इरादा मंज़ूर करें। जानें कि वह बना।&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">आर्किटेक्ट &middot; टेक लीड</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;जब दस एजेंट कोड लिख रहे हों तो मैं डिज़ाइन को अक्षुण्ण कैसे रखूँ?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">पहले खोलें:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">तकनीकी आर्किटेक्चर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">डेटा ऑब्जेक्ट</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">इंटीग्रेशन मैप</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">कॉन्सेप्ट मैप</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>बिल्ड शुरू होने से पहले लेयर के अनुसार आर्किटेक्चर और ERD की समीक्षा करें।</li>
<li>टीम के एजेंटों को MCP से जोड़ें ताकि वे वही कॉन्ट्रैक्ट पढ़ें।</li>
<li>बदलाव मंज़ूर करने से पहले ब्लूप्रिंट में प्रभाव जाँचें; हर रिलीज़ से पहले हार्डनिंग चलाएँ।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>नतीजा:</strong> ऐसा आर्किटेक्चर जो सिर्फ़ दस्तावेज़ीकृत नहीं, लागू भी होता है, और विरासती सिस्टम का सुरक्षित रीफ़ैक्टरिंग और आधुनिकीकरण।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;आपका आर्किटेक्चर, हर एजेंट पर लागू।&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">डेवलपर</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;मैं हर एजेंट को यह प्रोडक्ट बार-बार क्यों समझा रहा हूँ?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">पहले खोलें:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">कॉन्सेप्ट मैप और सारांश</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">डेटा ऑब्जेक्ट</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">बिज़नेस नियम</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI डिज़ाइन</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Claude Code, Cursor या Codex को प्रोजेक्ट से एक बार जोड़ें।</li>
<li>एजेंट से कहें कि कोड लिखने से पहले कॉन्सेप्ट, स्कीमा और नियम खींचे।</li>
<li>विरासत में मिली रिपॉजिटरी पर पहले ब्लॉक सारांश और फ़्लो पढ़ें।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>नतीजा:</strong> कम दोबारा प्रॉम्प्ट और दोबारा काम, ऐसे एजेंट जो स्कीमा गढ़ना बंद कर देते हैं, और अपरिचित कोड पर बिना पंक्ति-दर-पंक्ति पढ़े ऑनबोर्डिंग।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;हर एजेंट को अपना प्रोडक्ट बार-बार समझाना बंद करें।&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; सिक्योरिटी &middot; रिस्क और कंप्लायंस</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;इसे क्या करना था, और क्या मैं साबित कर सकता हूँ कि यह करता है?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">पहले खोलें:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">बिज़नेस फ़्लो</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">बिज़नेस नियम</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">रोल और अनुमतियाँ</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">रेडीनेस रिपोर्ट</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>फ़्लो के विफलता रास्तों और नियम उल्लंघनों से टेस्ट केस निकालें।</li>
<li>अनुमति मैट्रिक्स के विरुद्ध एक बार में एक रोल का एक्सेस टेस्ट करें।</li>
<li>DFD, सिक्योरिटी डायग्राम और हार्डनिंग रिपोर्ट को समीक्षा के प्रमाण के रूप में इस्तेमाल करें।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>नतीजा:</strong> उस कोड के लिए दस्तावेज़, डेटा फ़्लो और जुड़े नियम जो उन्होंने नहीं लिखा, और गंभीरता के हिसाब से क्रमबद्ध निष्कर्ष।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;सिस्टम की समीक्षा करें, सिर्फ़ डिफ़ की नहीं।&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">कंसल्टिंग और डिलीवरी पार्टनर</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;मैं एक शासित नतीजा कैसे दूँ और उसे साफ़-सुथरे ढंग से कैसे सौंपूँ?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">पहले खोलें:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">फ़ंक्शनल आर्किटेक्चर</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">आवश्यकता दस्तावेज़</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">बिल्ड प्लान</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>पहले हफ़्ते में क्लाइंट के मौजूदा सिस्टम का नक्शा बनाएँ।</li>
<li>दायरा और फ़ेज़ ब्लूप्रिंट पर तय करें, स्लाइड में नहीं।</li>
<li>कोड के साथ ब्लूप्रिंट और फिर बने स्पेक सौंपें।</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>नतीजा:</strong> एक दोहराने योग्य डिलीवरी विधि जिसे वे नतीजे के रूप में बेच सकते हैं, और क्लाइंट को साफ़-सुथरे ढंग से ज्ञान हस्तांतरित।</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;समझें, एन्कोड करें, बनाएँ, शासित करें।&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">तीन प्रोजेक्ट, शुरू से अंत तक</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">इरादे से</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">AI रिटायरमेंट प्लानर</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">एक अनुच्छेद: एक निजी रिटायरमेंट-प्लानिंग ऐप जो पेशेवर इन्वेस्टमेंट बैंकर की तरह सलाह देता है। पूरी डिस्कवरी और एक मंज़ूरी के बाद, ThinkBrain ने नीचे का ब्लूप्रिंट बनाया।</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ब्लॉक</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">डेटा ऑब्जेक्ट</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">फ़्लो</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">नियम</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">इंटीग्रेशन</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">रोल</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">तीन रोडमैप फ़ेज़ में 23 स्क्रीन, Login से Scenario Modeling और Admin Console तक। एजेंटों ने लॉन्च तक 22-चरण का प्लान पूरा किया।</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">मौजूदा कोड से</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">पालतू जानवर, ऑर्डर और यूज़र के लिए एक सार्वजनिक Spring Boot API, GitHub से इम्पोर्ट की गई (26 फ़ाइलें)। किसी ने डिज़ाइन दस्तावेज़ नहीं लिखा; Think4Ever ने एक वापस निकाला।</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">स्क्रीन</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">फ़्लो</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">नियम</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ऑब्जेक्ट</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">रोल</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">मॉड्यूल</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">&ldquo;Username is unique&rdquo; और &ldquo;Session token expires after 1h&rdquo; जैसे नियम पुष्टि के लिए सीधे सरल भाषा में वापस निकाले गए।</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">प्रोडक्शन हार्डनिंग</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter मैसेजिंग ऐप</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Lovable से बना एक React मैसेजिंग फ़्रंटएंड। वह पूरा दिखता था। रेडीनेस समीक्षा ने कुछ और कहा।</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">रेडीनेस</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ग्रेड</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">फ़ाइलें</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">असफल</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">चेतावनियाँ</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">पास</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">पहचान पूरी तरह क्लाइंट देता था, इसलिए कोई भी किसी का भी रूप धर सकता था। Fix findings से सीधे एक एजेंट को सौंपा गया।</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="कोड विश्लेषण के दौरान डोमेन के अनुसार भरता Project Structure Map" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>स्ट्रक्चर मैप</strong> Petstore का विश्लेषण होते समय डोमेन के अनुसार भरता हुआ।</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="किसी स्क्रीन का सरल भाषा सारांश: वह कहाँ फ़िट बैठती है और उसे कौन इस्तेमाल करता है" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>ब्लॉक सारांश</strong>: यहाँ आप क्या कर सकते हैं, कौन इस्तेमाल करता है, जानने लायक बातें।</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="संबंधों के साथ डेटा ऑब्जेक्ट Pet, User, Order, Category और Tag" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>डेटा ऑब्जेक्ट</strong>: Pet, User, Order, Category, Tag।</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="स्टैक, सिक्योरिटी, इन्फ़्रास्ट्रक्चर, ERD, DFD और अन्य डायग्राम कार्ड वाली Technical Diagrams गैलरी" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>तकनीकी डायग्राम</strong> गैलरी (Dev mode)।</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">डिज़ाइन आर्टिफ़ैक्ट लाइव होने पर क्या बदलता है</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">मौक़ा</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Living Blueprint के बिना</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Think4Ever के आर्टिफ़ैक्ट के साथ</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">किक-ऑफ़</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">स्लाइड और टिकट में आवश्यकताएँ, जिन्हें हर टीम अलग तरह समझती है</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">मंज़ूर लक्ष्य, रोल, एपिक और स्टोरी जिनसे हर बाद का आर्टिफ़ैक्ट बनता है</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">डिज़ाइन समीक्षा</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">एक बार बना डायग्राम, अगले स्प्रिंट तक पुराना</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">कॉन्सेप्ट, फ़्लो, डेटा और स्क्रीन साथ बनाए और जुड़े रखे गए</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">एजेंट सेशन</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">हर सेशन का पहला हिस्सा डेटा मॉडल और नियम दोबारा समझाने में जाता है</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">एजेंट MCP से स्कीमा, नियम और स्क्रीन खींचता है और उनके विरुद्ध बनाता है</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">टेस्टिंग</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">लिखे गए कोड से रिवर्स-इंजीनियर किए गए टेस्ट केस</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">मंज़ूर फ़्लो और नियम उल्लंघन के रास्तों से लिए गए टेस्ट केस</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">रिलीज़</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">भरोसे पर जाना/न जाना</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">रेडीनेस स्कोर, ग्रेड और क्रमबद्ध निष्कर्ष, फ़िक्स एजेंटों को सौंपे हुए</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">बदलाव और ऑनबोर्डिंग</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">कोड पढ़ें, जो बचा है उससे पूछें</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">सारांश और फ़्लो पढ़ें, ब्लूप्रिंट में प्रभाव जाँचें, तालमेल बनाए रखने के लिए फिर स्कैन करें</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">स्रोत और टिप्पणियाँ</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>आर्टिफ़ैक्ट विवरण:</strong> think4ever.com डॉक्स (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), Think4Ever User Manual v1.1, और कैसे-करें गाइड <a href="/hi/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">कैसे करें: इरादे से एप्लिकेशन बनाएँ</a>, <a href="/hi/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">मौजूदा कोड को Living Blueprint में बदलें</a> और <a href="/hi/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Think में डिज़ाइन करें, Claude में कोड करें</a>।</li>
<li><strong>उदाहरण और गिनतियाँ:</strong> उन्हीं गाइड, Production Hardening व्हाइट पेपर (Natter) और <em>One Spec, Every Agent</em> व्हाइट पेपर (Claude Code सेशन) से ली गई हैं। 24-बनाम-48-घंटे का रिफ़ंड उदाहरण think4ever.com के How it works पेज से है।</li>
<li><strong>पर्सोना, नतीजे और संदेश:</strong> प्रोजेक्ट के Value and Differentiation ड्राफ़्ट से आते हैं। पर्सोना की दिनचर्या और चरण मैप इस गाइड के लिए लिखी सिफ़ारिशें हैं, प्रोडक्ट का स्वचालित व्यवहार नहीं।</li>
<li><strong>स्क्रीनशॉट:</strong> तकनीकी डायग्राम और आवश्यकता-दस्तावेज़ के स्क्रीनशॉट यूज़र मैनुअल से हैं और पहले के Dev-mode इंटरफ़ेस को दिखाते हैं।</li>
</ul>
</section>

</div>
