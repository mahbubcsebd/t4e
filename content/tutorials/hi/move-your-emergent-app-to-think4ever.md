---
title: 'अपना Emergent ऐप Think4Ever पर लाएँ और Production Hardening रिपोर्ट पाएँ'
seoTitle: 'Emergent से Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'अपने Emergent ऐप का कोड एक्सपोर्ट करें, Think4Ever में इम्पोर्ट करें और स्कोर, प्रमाण सहित निष्कर्ष और सुधार वाली Production Hardening रिपोर्ट पाएँ।'
author: 'Sunil'
category: 'माइग्रेशन'
readTime: '6 मिनट का पठन'
hideThumbnail: true
---

<section>
<p class="mt-4">कोड एक बार एक्सपोर्ट करें, एक बार इम्पोर्ट करें और नौ रिव्यूअर एजेंट को उसकी जाँच करने दें। आपको रेडीनेस स्कोर, हर जाँच पर निर्णय और हर निष्कर्ष से जुड़ी फ़ाइलें मिलती हैं।</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="नमूना रिपोर्ट से प्रोडक्शन रेडीनेस सारांश: स्कोर 33, ग्रेड E, 14 विफल, 20 चेतावनियाँ, 2 सफल और 3 लागू नहीं" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">शुरू करने से पहले</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>पेड प्लान वाला एक Emergent प्रोजेक्ट। मुफ़्त प्लान पर Emergent फ़ाइलें दिखाता है, पर उन्हें सौंपता नहीं।</li>
<li>एक GitHub खाता</li>
<li>एक Think4Ever खाता। <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com पर साइन अप करें</a>। मुफ़्त प्लान Think Free में कोई प्लेटफ़ॉर्म शुल्क नहीं है और इसमें 500 क्रेडिट और एक प्रोजेक्ट शामिल है, जिसे आपकी अपनी AI की के साथ इस्तेमाल किया जाता है।</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">क्या स्थानांतरित होता है</h2>

<p class="mt-4">केवल आपका कोड: React वेब भाग और Python सर्वर। रिपोर्ट पाने के लिए MongoDB डेटाबेस सेट करना ज़रूरी नहीं।</p>
<p class="mt-4">रिकॉर्ड, अपलोड की गई फ़ाइलें, Emergent की AI की और साइन-इन पेज Emergent में ही रहते हैं।</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 1: Emergent से कोड बाहर निकालें</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Emergent में अपना प्रोजेक्ट खोलें।</li>
<li>मैसेज बॉक्स के नीचे बाईं ओर <strong>+</strong> दबाएँ और <strong>Save to GitHub</strong> चुनें।</li>
<li>Emergent को अपना GitHub खाता इस्तेमाल करने की अनुमति दें, रिपॉजिटरी चुनें या बनाएँ और <strong>Save</strong> दबाएँ। ब्रांच पूछी जाए तो उसे नोट कर लें।</li>
<li>GitHub पर रिपॉजिटरी खोलें। यदि वह <strong>पब्लिक</strong> है तो उसका पता कॉपी करें। यदि <strong>प्राइवेट</strong> है तो <strong>Code → Download ZIP</strong> चुनें।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Emergent के मैसेज बॉक्स का प्लस मेनू जिसमें Save to GitHub चिह्नित है" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub मैसेज बॉक्स के + मेनू में है।</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 2: कोड को Think4Ever में लाएँ</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Think4Ever में नया प्रोजेक्ट बनाएँ। पहली स्क्रीन पर <strong>Production hardening</strong> ढूँढें और <strong>Harden a project</strong> चुनें।</li>
<li>चुनें कि कोड कहाँ से आएगा:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li>पब्लिक रिपॉजिटरी के लिए <strong>Public GitHub URL</strong>। उसका पता पेस्ट करें और वह ब्रांच चुनें जिसमें आपने सेव किया था।</li>
<li>प्राइवेट रिपॉजिटरी के लिए <strong>Upload a ZIP</strong>। चरण 1 वाली ZIP चुनें।</li>
</ul>
</li>
<li><strong>Import</strong> दबाएँ।</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Think4Ever की पहली स्क्रीन जिसमें Production hardening कार्ड चिह्नित है" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Production hardening चुनें, Analyze existing code नहीं।</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="हार्डनिंग के लिए कोडबेस चुनने की स्क्रीन, Upload a ZIP और Public GitHub URL चिह्नित" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIP या पब्लिक GitHub पता चुनें।</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="प्रोजेक्ट को ZIP के रूप में अपलोड करना, फ़ाइल चुनी हुई और Import बटन चिह्नित" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIP के साथ: फ़ाइल चुनें, फिर Import।</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 3: रिव्यू चलने दें</h2>

<p class="mt-4">इम्पोर्ट के बाद रिव्यू अपने आप शुरू होता है। Think4Ever पहले आपके ऐप का नक्शा बनाता है: तकनीक (React, Python और MongoDB), बिज़नेस फ़्लो, रोल, अनुमतियाँ और डेटा ऑब्जेक्ट।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="संदेश: आपके कोडबेस से कॉन्सेप्ट बन रहा है, इसके तुरंत बाद Production Hardening रिव्यू शुरू होता है" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">फिर नौ रिव्यूअर एजेंट चेकलिस्ट पर काम करते हैं, हर क्षेत्र के लिए एक: सुरक्षा, कॉन्फ़िगरेशन और एनवायरनमेंट, विश्वसनीयता और एरर हैंडलिंग, डेटा और डेटाबेस, ऑब्ज़र्वेबिलिटी, परफ़ॉर्मेंस और स्केलेबिलिटी, बिल्ड, डिप्लॉय और ऑपरेशन्स, टेस्टिंग और गुणवत्ता, तथा गोपनीयता और अनुपालन।</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="44 प्रतिशत पर चल रहा रिव्यू, पूरे हुए क्षेत्रों पर टिक और चेकलिस्ट में आते परिणाम" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">हर क्षेत्र पूरा होते ही जाँच दिखने लगती है। आप विंडो बंद कर सकते हैं, रिव्यू चलता रहता है।</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>आपकी .env वैल्यू रिव्यू से बाहर रहती हैं।</strong> रिव्यूअर केवल वेरिएबल के नाम देखते हैं। पूरी रिपॉजिटरी कभी मॉडल को नहीं भेजी जाती।</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 4: अपनी रिपोर्ट पढ़ें</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>ऊपर के सारांश से शुरू करें। इसमें आपका स्कोर और ग्रेड, हर स्थिति की जाँचों की संख्या और सबसे ज़रूरी समस्याएँ दिखती हैं।</li>
<li>चेकलिस्ट के ऊपर दिए फ़िल्टर इस्तेमाल करें। पहले <strong>Failed</strong>, फिर <strong>Warnings</strong> खोलें।</li>
<li>निष्कर्ष, उससे जुड़ी फ़ाइलें और पंक्तियाँ और सुझाया गया सुधार देखने के लिए कोई जाँच खोलें।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="रिपोर्ट चेकलिस्ट जिसमें विफल, चेतावनी, सफल और लागू नहीं फ़िल्टर हैं और सुरक्षा जाँच दिख रही हैं" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">किसी अन्य ऐप की नमूना रिपोर्ट की चेकलिस्ट, ऊपर फ़िल्टर के साथ।</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">हर स्थिति का अर्थ</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (सफल)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">कोड दिखाता है कि जाँच पूरी होती है।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (चेतावनी)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">आंशिक रूप से पूरी, गंभीरता स्तर के साथ।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (विफल)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">पूरी नहीं, गंभीरता स्तर के साथ।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (लागू नहीं)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">आपके ऐप पर लागू नहीं। स्कोर में शामिल नहीं।</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">हर ग्रेड का अर्थ</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">ग्रेड</th><th class="py-3 px-4 font-semibold text-gray-900">स्कोर</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 और अधिक</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 से 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 से 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 से 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">40 से कम</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">स्कोर की गणना कैसे होती है</h3>

<p class="mt-4">सफल जाँच को एक, चेतावनी को आधा और विफल जाँच को शून्य गिना जाता है। स्कोर इस योग का सभी ग्रेड की गई जाँचों के सापेक्ष प्रतिशत है।</p>

<p class="mt-4">नमूना रिपोर्ट में 2 सफल, 20 चेतावनियाँ और 14 विफल हैं: (2 + 10) ÷ 36 = <strong>33</strong>। गंभीरता से स्कोर नहीं बदलता। पहले क्या ठीक करना है, यह तय करने के लिए इसका उपयोग करें।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Emergent ऐप में किन बातों पर ध्यान दें</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>डेटाबेस एक्सेस:</strong> कोड MongoDB कनेक्शन स्ट्रिंग या पासवर्ड को कैसे संभालता है, इससे जुड़े निष्कर्षों को तत्काल मानें।</li>
<li><strong>साइन-इन:</strong> यदि आपका ऐप Emergent का साइन-इन पेज इस्तेमाल करता है तो अपना पेज बनाने की योजना बनाएँ। सुरक्षा निष्कर्ष बताते हैं कि पेज और डेटा सुरक्षित हैं या नहीं।</li>
<li><strong>अपलोड और तय समय वाले काम:</strong> यहाँ विश्वसनीयता और डेटा के निष्कर्ष का अर्थ आमतौर पर फ़ाइल स्टोरेज जोड़ना या काम को कहीं और ले जाना होता है।</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 5: निष्कर्ष ठीक करें</h2>

<p class="mt-4">खुली हुई जाँच में <strong>Fix this check</strong> से एक निष्कर्ष ठीक करें। या सभी विफल जाँचें तथा गंभीर और उच्च चेतावनियाँ भेजने के लिए रिपोर्ट के नीचे <strong>Fix findings</strong> दबाएँ, एक बार में 12 तक।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="खुली जाँच जिसमें निष्कर्ष, प्रमाण, सुझाव और चिह्नित Fix this check बटन है" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">खुली जाँच: निष्कर्ष, प्रमाण, सुझाव और Fix this check।</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="रिपोर्ट के नीचे की पट्टी जिसमें ठीक करने योग्य निष्कर्षों की संख्या और चिह्नित Fix findings बटन है" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings सबसे महत्वपूर्ण निष्कर्ष एक साथ भेजता है।</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चुनें कि सुधार कौन करेगा</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever एजेंट (DEV मोड)</th><th class="py-3 px-4 font-semibold text-gray-900">MCP के ज़रिए आपका अपना कोडिंग टूल</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>आपको क्या करना है</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">प्रस्तावित बदलाव पढ़ें, फिर <strong>Confirm &amp; Apply</strong> या <strong>Reject</strong> दबाएँ।</td>
<td class="py-3 px-4 text-gray-800 align-top">सुधार अनुरोध को Claude Code, Cursor, Codex या किसी अन्य MCP टूल में कॉपी करें।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>कोड कहाँ बदलता है</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">आपके Think4Ever वर्कस्पेस में</td>
<td class="py-3 px-4 text-gray-800 align-top">आपकी लोकल कॉपी में</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>लागत</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever क्रेडिट</td>
<td class="py-3 px-4 text-gray-800 align-top">आपकी अपनी सदस्यता, कोई क्रेडिट नहीं</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>अगले रिव्यू से पहले</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">कुछ नहीं करना</td>
<td class="py-3 px-4 text-gray-800 align-top">बदला हुआ कोड फिर से इम्पोर्ट करें, नहीं तो रिव्यू पुराने कोड को आँकेगा।</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="आप कैसे ठीक करना चाहते हैं: Claude Code, Cursor, Codex या DEV मोड में Think4Ever एजेंट" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">अपना टूल या Think4Ever एजेंट चुनें।</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="फ़ाइल-दर-फ़ाइल प्रस्तावित बदलाव, Reject और Confirm and Apply बटन के साथ" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">प्लान में हर फ़ाइल सूचीबद्ध होती है। आपकी पुष्टि तक कुछ नहीं बदलता।</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>सुधार Emergent में अपने आप नहीं दिखते।</strong> एजेंट आपकी ओर से commit नहीं करते। सुधार सेव करने के लिए <strong>Version Control</strong> विंडो से commit और push करें। यदि आप Emergent में भी बनाना जारी रखते हैं, तो Save to GitHub दोबारा इस्तेमाल करने से पहले वहाँ GitHub से नवीनतम संस्करण pull करें, ताकि दोनों कॉपी में टकराव न हो।</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 6: दोबारा चलाएँ और रिपोर्ट एक्सपोर्ट करें</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li><strong>Run again</strong> दबाएँ। नया रिव्यू बताता है कि आपके सुधार काम आए या नहीं।</li>
<li>इतिहास में नए स्कोर की तुलना पिछले रन से करें।</li>
<li>परिणाम से संतुष्ट होने तक चरण 5 और 6 दोहराएँ।</li>
<li>रिपोर्ट एक्सपोर्ट करके साझा करने के लिए <strong>PDF</strong> दबाएँ।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="रिपोर्ट का ऊपरी भाग, Run again की ओर तीर और PDF बटन चिह्नित" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again और PDF रिपोर्ट में ऊपर दाईं ओर हैं।</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 7: ऐप प्रकाशित करें</h2>

<p class="mt-4">आपका ऐप अभी ऑनलाइन नहीं है। <strong>Publish App</strong> खोलें (Dev Mode में यह <strong>Run</strong> मेनू में है; Design Mode में <strong>MCP &amp; Tools</strong> के अंतर्गत), एक पता चुनें और <strong>Publish</strong> दबाएँ। इसमें एक से दो मिनट लगते हैं और ऐप HTTPS के साथ चलता है। यदि आपका ऐप Supabase इस्तेमाल करता है, तो उसे उसी विंडो में जोड़ें। आपके रखे हर प्रोजेक्ट में हर महीने 90 क्रेडिट लगते हैं; Think Free में एक प्रोजेक्ट बिना शुल्क शामिल है।</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">जानने योग्य बातें</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>रिव्यू केवल कोड पढ़ता है।</strong> यह आपके ऐप को न बिल्ड करता है, न चलाता है, न टेस्ट करता है और आपकी डेटाबेस सेटिंग्स नहीं देख सकता। 400 KB से बड़ी फ़ाइलें नहीं पढ़ी जातीं।</li>
<li><strong>यह SOC 2 प्रमाणन नहीं है।</strong> यह इस बात का प्रमाण है कि क्या जाँचा गया। SEC-03, SEC-09, PRIV-01 और PRIV-02 उन कंट्रोल को कवर करते हैं जिन्हें SOC 2 और GDPR रिव्यू देखते हैं।</li>
<li><strong>यह सुरक्षा स्कैन या पेनेट्रेशन टेस्ट की जगह नहीं लेता।</strong> इन्हें रिपोर्ट के साथ इस्तेमाल करें।</li>
<li><strong>आप इसे ऑटोमेट कर सकते हैं।</strong> <code>agents:submit</code> स्कोप वाले टोकन से <code>POST /v1/projects/{id}/hardening/run</code> कॉल करें। परिणाम पढ़ने के लिए <code>projects:read</code> चाहिए।</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">प्रश्न</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>एक रिव्यू में कितना समय लगता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>यह आपके कोड पर निर्भर है। नमूना रिपोर्ट को 86 फ़ाइलों के लिए 3 मिनट 45 सेकंड लगे।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>इसे कितनी बार चलाना चाहिए?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>हर दौर के सुधार के बाद और हर रिलीज़ से पहले।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या यह Emergent के मुफ़्त प्लान पर हो सकता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। Save to GitHub के लिए Emergent का पेड प्लान चाहिए।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मेरे रिकॉर्ड और अपलोड भी जाते हैं?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। केवल कोड इम्पोर्ट होता है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या Think4Ever, Emergent से संबद्ध है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं।</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">आगे पढ़ें</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening दस्तावेज़</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">अपने प्रोजेक्ट में सह-डेवलपर और सहयोगी कैसे जोड़ें</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Think4Ever में इंटेंट से एप्लिकेशन कैसे बनाएँ</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever की तुलना अन्य AI ऐप बिल्डर से करें</a></li>
</ul>

</section>
