---
title: 'कैसे करें: वाइब-कोडेड एप्लिकेशन को प्रोडक्शन-रेडी बनाएँ'
date: '2026-10-15'
seoTitle: "वाइब-कोडेड ऐप को प्रोडक्शन-रेडी कैसे बनाएँ (चेकलिस्ट)"
description: 'AI से बने ऐप का सुरक्षा, कॉन्फ़िगरेशन, विश्वसनीयता, डेटा और डिप्लॉयमेंट के लिए ऑडिट करें, और लॉन्च से पहले जो गायब है उसे ठीक करें।'
category: 'डेवलपमेंट'
readTime: '6 मिनट का पठन'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">पहले से जानते हैं कि क्यों? चरण-दर-चरण निर्देशों पर जाएँ &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">वाइब-कोडेड ऐप एंटरप्राइज़ के लिए तैयार क्यों नहीं होते</h2>

<p>Lovable और Emergent जैसे AI ऐप बिल्डर किसी विचार को कुछ ही घंटों में चलते ऐप में बदल सकते हैं। यह रफ़्तार <strong>हैप्पी पाथ</strong> बनाने से आती है: वह फ़्लो जिसमें हर यूज़र सही व्यवहार करता है, हर सर्विस जवाब देती है और ट्रैफ़िक कम रहता है। एंटरप्राइज़ एप्लिकेशन को दुरुपयोग, विफल डिपेंडेंसी और ट्रैफ़िक के उछाल से बचना होता है, और उन इंजीनियरों के लिए रखरखाव योग्य भी रहना होता है जिन्हें वे विरासत में मिलते हैं।</p>

<p class="mt-4">डेमो को जल्दी चलाने के लिए, वाइब-कोडेड ऐप अक्सर ऐसे शॉर्टकट लेते हैं जो एंटरप्राइज़ सिस्टम में नहीं चलते:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>फ़्रंट एंड सीधे डेटाबेस से बात करता है।</strong> ब्राउज़र सीधे डेटा पढ़ता और लिखता है, जिसकी सुरक्षा सिर्फ़ डेटाबेस के रो-लेवल नियम करते हैं। बिज़नेस लॉजिक लागू करने, अनुमतियाँ जाँचने या इनपुट वैलिडेट करने के लिए कोई सर्वर लेयर नहीं है।</li>
<li><strong>भरोसा ब्राउज़र में रहता है।</strong> पहचान, भूमिकाएँ या कीमतें क्लाइंट देता है, इसलिए कोई यूज़र उन्हें बदल सकता है।</li>
<li><strong>सीक्रेट और सेटिंग हार्डकोडेड हैं।</strong> API कुंजियाँ कोड में पड़ी हैं, और कॉन्फ़िगरेशन एनवायरनमेंट के अनुसार अलग नहीं है।</li>
<li><strong>विफलताएँ अनसंभाली हैं।</strong> कोई रीट्राई, फ़ॉलबैक या मित्रवत त्रुटि नहीं, और स्टैक ट्रेस यूज़र तक लीक होते हैं।</li>
<li><strong>कोई नहीं देख सकता कि क्या हो रहा है।</strong> कोई संरचित लॉग, त्रुटि ट्रैकिंग या मीट्रिक नहीं।</li>
<li><strong>यह एक यूज़र के लिए बना है।</strong> इन-मेमोरी स्टेट तब टूटती है जब ऐप एक से ज़्यादा सर्वर पर चलता है, और सूचियाँ पेजिनेट नहीं होतीं।</li>
<li><strong>प्रोडक्शन तक कोई रास्ता नहीं है।</strong> कोई वर्शन वाला डेटाबेस माइग्रेशन, CI पाइपलाइन, बैकअप, टेस्ट या रनबुक नहीं।</li>
</ul>

<p class="mt-4">बिल्डर्स के अपने प्री-पब्लिश स्कैन मदद करते हैं, पर वे एक प्लैटफ़ॉर्म की सुरक्षा सेटिंग जाँचते हैं। वे व्यापक एंटरप्राइज़ आवश्यकताओं को कवर नहीं करते: कॉन्फ़िगरेशन, विश्वसनीयता, डेटा, ऑब्ज़र्वेबिलिटी, परफ़ॉर्मेंस, डिप्लॉयमेंट, टेस्टिंग और प्राइवेसी।</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> इस अंतर को पाटता है। यह किसी भी कोडबेस का ऑडिट करता है, चाहे वह Lovable, Emergent, किसी कोडिंग एजेंट या पारंपरिक टीम से आया हो, प्रोडक्शन-रेडीनेस चेकलिस्ट के विरुद्ध। आपको एक स्कोर मिलता है, हर निष्कर्ष के लिए उद्धृत प्रमाण, और ऐसे सुधार जिन्हें कुछ भी बदलने से पहले आप अनुमोदित करते हैं।</p>

<p class="mt-4">आगे पढ़ें: <a href="/hi/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">प्रोटोटाइप से प्रोडक्शन तक</a> और <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening डॉक्यूमेंटेशन</a>।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Production Hardening क्या जाँचता है</h2>

<p>समीक्षा नौ स्तंभों को कवर करती है। हर एक का अपना रिव्यूअर एजेंट और जाँचों का एक सेट है।</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">स्तंभ</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">जाँचें</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">वाइब-कोडेड ऐप में आम कमियाँ</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">सुरक्षा</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">ढीली रो-लेवल सुरक्षा, सर्वर-साइड ऑथराइज़ेशन नहीं, कमज़ोर सेशन, उजागर सीक्रेट, कोई रेट लिमिटिंग या सुरक्षा हेडर नहीं</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">डेटा और डेटाबेस</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">कोई वर्शन वाला माइग्रेशन नहीं, असीमित कनेक्शन, गायब कंस्ट्रेंट और इंडेक्स, कोई बैकअप नहीं</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">ऑब्ज़र्वेबिलिटी</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">कोई संरचित लॉगिंग, कोरिलेशन ID, त्रुटि ट्रैकिंग या मीट्रिक नहीं</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">विश्वसनीयता और त्रुटि प्रबंधन</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">अनसंभाले अपवाद, लीक हुए स्टैक ट्रेस, डिपेंडेंसी फ़ेल होने पर कोई फ़ॉलबैक नहीं</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">परफ़ॉर्मेंस और स्केलेबिलिटी</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">इन-मेमोरी स्टेट जो इंस्टेंस के पार टूटती है, बिना पेजिनेशन की सूचियाँ, N+1 क्वेरी, रिक्वेस्ट में धीमा काम</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">बिल्ड, डिप्लॉय और ऑपरेशंस</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">बिना पिन किए रनटाइम, कोई CI पाइपलाइन नहीं, रूट के रूप में चलते कंटेनर जिनमें सीक्रेट बेक हैं, कोई रनबुक नहीं</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">कॉन्फ़िगरेशन और एनवायरनमेंट</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">हार्डकोडेड पैरामीटर, बिना वैलिडेट किए एनवायरनमेंट वेरिएबल, कॉन्फ़िगरेशन ड्रिफ़्ट</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">टेस्टिंग और गुणवत्ता</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">बहुत कम या कोई स्वचालित टेस्ट कवरेज नहीं</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">प्राइवेसी और अनुपालन</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">निजी डेटा न्यूनतम या एन्क्रिप्टेड नहीं, कोई डिलीट पाथ नहीं, संवेदनशील कार्यों के लिए कोई ऑडिट ट्रेल नहीं</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">हर स्तंभ की अपनी चेकलिस्ट है जिसमें एक ID, जाँच क्या माँगती है और एक डिफ़ॉल्ट गंभीरता है। सुरक्षा स्तंभ सबसे बड़ा है:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="सुरक्षा स्तंभ की चेकलिस्ट (SEC-01 से SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">नौ स्तंभों की चेकलिस्ट <strong>Full checklist</strong> टैब पर हैं।</p>

<p class="mt-4">हर जाँच को चार में से एक नतीजा मिलता है, साथ में उसका तर्क और वे फ़ाइलें व पंक्ति-सीमाएँ जिन पर वह आधारित है:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> जाँच पूरी होती है।</li>
<li><strong>Warning:</strong> आंशिक कमी, एक गंभीरता के साथ।</li>
<li><strong>Failed:</strong> स्पष्ट कमी, एक गंभीरता के साथ।</li>
<li><strong>Not applicable:</strong> जाँच आपके स्टैक पर लागू नहीं होती, उदाहरण के लिए रो-लेवल सुरक्षा जब कोई क्लाइंट-एक्सपोज़्ड डेटाबेस नहीं है।</li>
</ul>

<p class="mt-6"><strong>Production Readiness Score</strong> लागू जाँचों का वह हिस्सा है जो पास होती हैं, जिसमें चेतावनियाँ आधी गिनी जाती हैं, और A से E तक ग्रेड मिलता है:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">गंभीरता स्कोर नहीं बदलती। वह तय करती है कि चीज़ें किस क्रम में ठीक की जाएँ।</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="प्रोडक्शन रेडीनेस ग्रेडिंग स्केल (A से E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>ब्लॉग से उदाहरण:</strong> Lovable से बना React मैसेजिंग ऐप, <strong>Natter</strong> (86 फ़ाइलें), छह मिनट से कम में समीक्षित हुआ और उसे <strong>57, ग्रेड D</strong> मिला। सबसे ज़रूरी निष्कर्ष यह था कि यूज़र की पहचान पूरी तरह ब्राउज़र देता था, इसलिए कोई भी यूज़र किसी और का रूप धर सकता था। चूँकि ऐप में कोई डेटाबेस नहीं था, रो-लेवल सुरक्षा पर केंद्रित स्कैन को कुछ नहीं मिलता।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Natter की Production Hardening समीक्षा" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">चरण-दर-चरण</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">चरण 1: हार्डनिंग प्रोजेक्ट शुरू करें</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever ऑनबोर्डिंग स्क्रीन पर (<em>"What do you need to understand or change?"</em>), <strong>Production hardening &rarr; Harden a project</strong> चुनें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="ऑनबोर्डिंग स्क्रीन पर Production hardening चुनें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>कोडबेस को तीन तरीकों में से किसी एक से लाएँ:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> सोर्स-कंट्रोल अकाउंट जोड़े बिना कोई लोकल प्रोजेक्ट इस्तेमाल करें</li>
<li><strong>Public GitHub URL:</strong> किसी सार्वजनिक रिपॉजिटरी का लिंक पेस्ट करें और ब्रांच चुनें</li>
<li><strong>Connect a repository:</strong> क्रेडेंशियल के साथ किसी GitHub, GitLab, Bitbucket, Git या SVN रिपॉजिटरी को अधिकृत करें</li>
</ul>
<p class="mt-2">Lovable या Emergent ऐप के लिए, वह GitHub रिपॉजिटरी जोड़ें जिससे वह सिंक होता है, या कोड को ZIP के रूप में एक्सपोर्ट करें।</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="हार्डन करने के लिए कोडबेस लाएँ" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">चरण 2: Think4Ever को सिस्टम का नक्शा बनाने दें</h3>

<p>Think4Ever टेक स्टैक पहचानता है और प्रोजेक्ट का कॉन्सेप्ट बनाता है: बिज़नेस फ़्लो (हर चरण के रोल, स्क्रीन और डेटा के साथ), रोल और अनुमतियाँ, और डेटा ऑब्जेक्ट। जाँचों को इसी नक्शे के विरुद्ध ग्रेड किया जाता है, इसलिए समीक्षा समझती है कि ऐप को क्या करना है, सिर्फ़ यह नहीं कि कोड कैसा दिखता है। समीक्षा नक्शा पूरा होने तक रुकी रहती है।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="आपके कोडबेस से आपका कॉन्सेप्ट बनाना" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">चरण 3: समीक्षा चलाएँ</h3>

<p>हर स्तंभ के लिए एक रिव्यूअर एजेंट अपनी जाँचें पूरी करता है। हर एजेंट कॉन्सेप्ट सारांश, फ़ाइल ट्री और डिपेंडेंसी मैनिफ़ेस्ट, Dockerfile, CI कॉन्फ़िगरेशन, README और एंट्री पॉइंट जैसी मुख्य फ़ाइलें पढ़ता है, और और सोर्स फ़ाइलें माँग सकता है। प्रगति लाइव अपडेट होती है, और चलते समय आप विंडो बंद कर सकते हैं।</p>

<p class="mt-4">समीक्षा <strong>सोर्स कोड की स्थैतिक रीडिंग</strong> है। यह आपका ऐप न बनाती है, न चलाती है, न टेस्ट करती है। <code>.env</code> फ़ाइलों के मान रिव्यूअर से छिपे रहते हैं, जो सिर्फ़ वेरिएबल के नाम देखते हैं।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="प्रोडक्शन के लिए आपके कोडबेस की समीक्षा" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">चरण 4: रिपोर्ट पढ़ें</h3>

<p>रिपोर्ट हेडर स्कोर और ग्रेड, हर स्थिति में जाँचों की संख्या, सबसे ज़रूरी समस्याओं का सरल भाषा में सारांश, पहचाना गया स्टैक, स्कैन की गई फ़ाइलों की संख्या और इस्तेमाल हुआ मॉडल दिखाता है। असफल, चेतावनी, पास या लागू-नहीं जाँचें दिखाने के लिए <strong>Report Filters</strong> इस्तेमाल करें। हर नतीजा उन फ़ाइलों और पंक्तियों को उद्धृत करता है जिन पर वह आधारित है।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="प्रोडक्शन रेडीनेस स्कोर और निष्कर्षों का सारांश" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">रिपोर्ट को अपनी टीम या ऑडिटर के लिए एक्सपोर्ट करने के लिए <strong>PDF</strong> इस्तेमाल करें। पिछले रन समीक्षा इतिहास में बने रहते हैं।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="पूरी समीक्षा रिपोर्ट और Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">चरण 5: निष्कर्ष ठीक करें</h3>

<p>हर असफल जाँच और गंभीर व उच्च-गंभीरता वाली चेतावनियों को, एक बार में अधिकतम 12, ठीक करने के लिए <strong>Fix findings</strong> पर क्लिक करें, या किसी एक निष्कर्ष के लिए <strong>Fix this check</strong>। फिर चुनें कि काम कौन करेगा:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Fix findings पर क्लिक करें" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="चुनें कि निष्कर्ष कैसे ठीक करने हैं" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever डेवलपर एजेंट</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">आपका अपना कोडिंग एजेंट</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">कैसे</td>
<td class="p-3 border border-gray-200">Think4Ever के भीतर DEV मोड में चलता है</td>
<td class="p-3 border border-gray-200">फ़िक्स रिक्वेस्ट को Claude Code, Cursor या Codex में कॉपी करें</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">नियंत्रण</td>
<td class="p-3 border border-gray-200">एक योजना दिखाता है जो हर उस फ़ाइल को सूचीबद्ध करती है जिसे वह बनाएगा, बदलेगा या हटाएगा, और हर बदलाव कौन-सी जाँचें ठीक करता है। जब तक आप <strong>Confirm &amp; Apply</strong> पर क्लिक न करें, कुछ नहीं बदलता</td>
<td class="p-3 border border-gray-200">आपका टूल अपने अनुमोदन नियमों के तहत आपकी लोकल कॉपी एडिट करता है</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">लागत</td>
<td class="p-3 border border-gray-200">Think4Ever क्रेडिट इस्तेमाल करता है</td>
<td class="p-3 border border-gray-200">आपका अपना सब्सक्रिप्शन इस्तेमाल करता है, Think4Ever क्रेडिट नहीं</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">नतीजा सेव करना</td>
<td class="p-3 border border-gray-200">वर्कस्पेस फ़ाइलों में लिखता है। <strong>Version Control</strong> से कमिट और पुश करें</td>
<td class="p-3 border border-gray-200">समीक्षा दोबारा चलाने से पहले ठीक किया हुआ कोड Think4Ever में फिर से इम्पोर्ट करें</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="योजनाबद्ध बदलावों की समीक्षा करें और Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">बाहरी टूल्स के लिए फ़िक्स रिक्वेस्ट में निष्कर्ष, प्रमाण, सिफ़ारिशें और वे Think MCP कॉल शामिल होते हैं जो पूरे नतीजे और ग्रेडिंग नियम लाते हैं।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">चरण 6: हर रिलीज़ से पहले दोबारा चलाएँ</h3>

<p>सुधारों के हर दौर के बाद और हर रिलीज़ से पहले <strong>Run again</strong> पर क्लिक करें। नया रन आपके सुधार जाँचता है और रिग्रेशन पकड़ता है, जैसे वापस घुस आया कोई सीक्रेट या हटा दी गई कोई ऑथराइज़ेशन जाँच। आप रन REST API (<code>POST /v1/projects/{id}/hardening/run</code>) से या MCP के ज़रिए भी शुरू कर सकते हैं, उदाहरण के लिए CI पाइपलाइन से।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">प्रोडक्शन तक अनुशंसित रास्ता</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>अपने बिल्डर का अपना सुरक्षा स्कैन चलाएँ, उदाहरण के लिए Lovable की प्री-पब्लिश जाँचें।</li>
<li>नौ स्तंभों पर Think4Ever से ऐप को हार्डन करें।</li>
<li>हर रिलीज़ से पहले Think4Ever समीक्षा दोबारा चलाएँ।</li>
<li>बड़ी रिलीज़ से पहले पेनिट्रेशन टेस्ट चलाएँ।</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">अक्सर पूछे जाने वाले प्रश्न</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या यह मेरे बिल्डर के बिल्ट-इन स्कैन की जगह लेता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। उसे इस्तेमाल करते रहें। Production Hardening सिर्फ़ सुरक्षा नहीं बल्कि सभी नौ स्तंभों को कवर करता है, और किसी भी स्रोत के कोड पर काम करता है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या रिपोर्ट SOC 2 सर्टिफ़िकेशन है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। यह इस बात का प्रमाण है कि क्या जाँचा गया और क्या मिला, जो SOC 2 और GDPR समीक्षाओं में मदद करता है, पर यह किसी स्वतंत्र ऑडिटर का प्रमाणन नहीं है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या यह पेनिट्रेशन टेस्ट की जगह लेता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। यह ऐप चलाए बिना सोर्स कोड पढ़ता है। बड़ी रिलीज़ से पहले पेनिट्रेशन टेस्ट चलाएँ।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>मेरे कोड का क्या होता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>समीक्षा सिर्फ़ आपके Think4Ever वर्कस्पेस में इम्पोर्ट की गई कॉपी पढ़ती है। यह आपके कंप्यूटर या आपकी मूल रिपॉजिटरी से कभी नहीं जुड़ती। रिव्यूअर एक सारांश, फ़ाइल ट्री और फ़ाइलों का सीमित सेट देखते हैं, जिनमें <code>.env</code> के मान छिपे रहते हैं। 400 KB से बड़ी फ़ाइलें कभी नहीं पढ़ी जातीं।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मुझे सब कुछ Think4Ever के भीतर ही ठीक करना होगा?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। आप निष्कर्ष Claude Code, Cursor या Codex को भेज सकते हैं और उन्हें Think4Ever क्रेडिट खर्च किए बिना अपने एनवायरनमेंट में ठीक कर सकते हैं। अपना टूल जोड़ने के लिए देखें <a href="/hi/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">कैसे करें: Think में डिज़ाइन करें, Claude में कोड करें</a>।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या चीज़ें ठीक करने के बाद स्कोर बढ़ेगा?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>समीक्षा दोबारा चलाएँ। हर रन अपने स्कोर और निर्णयों के साथ सहेजा जाता है, इसलिए आप प्रगति ट्रैक कर सकते हैं और रिग्रेशन पहचान सकते हैं।</p>
</div>
</details>
</div>
</section>

</div>
