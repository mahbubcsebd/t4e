---
title: "स्पेक ड्रिफ़्ट: एजेंटिक कोडिंग की खामोश विफलता"
description: "संदर्भ का मतलब अनुपालन नहीं है: कोडिंग एजेंट्स को अपने हार्नेस के रूप में डिज़ाइन क्यों चाहिए, और Gap Analysis कोड को आपके इरादे तक कैसे लौटाता है।"
date: "23 नवंबर 2026"
readTime: "6 मिनट का पठन"
category: "प्रोडक्ट"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>कोडिंग एजेंट को विस्तृत संदर्भ देने का, यहाँ तक कि पूरा डिज़ाइन देने का भी, मतलब यह नहीं कि वह वही एप्लिकेशन बनाएगा जो आपने सोचा था। वह कुछ ऐसा बनाएगा जो चलता है, पर चुपचाप स्पेसिफ़िकेशन से भटक जाता है। हम इसे स्पेक ड्रिफ़्ट कहते हैं, और यह बात एजेंट आपको खुद नहीं बताएगा।</p>
<p class="mt-4">इसे पकड़ने के लिए हमने think4ever Gap Analysis बनाया, जो हमारा सबसे नया फ़ीचर है। एक असली प्रोजेक्ट पर इसने क्या पाया, यह देखिए।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">हमें क्या मिला</h2>
<p>हमने एक असली ग्राहक प्रोजेक्ट को Think MCP सर्वर के ज़रिए Claude Code से जोड़ा। पूरा डिज़ाइन एजेंट के पढ़ने के लिए मौजूद था: 100 से ज़्यादा स्क्रीन, 34 बिज़नेस फ़्लो, 92 बिज़नेस रूल, 26 रोल और 126 डेटा ऑब्जेक्ट। Claude Code ने उसे पढ़ा और चरण-दर-चरण ऐप बना दिया।</p>
<p class="mt-4">फिर हमने कोड को डिज़ाइन के विरुद्ध मापा। एक चरण के पहले विश्लेषण में डिज़ाइन का 72% कोड में मिला। अगले चरण के पहले विश्लेषण में सिर्फ़ 8% मिला।</p>
<p class="mt-4">यह कमज़ोर प्रॉम्प्ट या अधूरी स्पेक की समस्या नहीं थी। एजेंट के पास सब कुछ था। ये ऐसी कमियाँ हैं जो पूरी दिखती हैं पर होती नहीं:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>मुख्य स्क्रीन काम करती थीं, पर कई स्क्रीन और फ़ील्ड गायब थे।</li>
<li>फ़्लो हैप्पी पाथ पर ही रुक गए, अपवाद, अनुमोदन और बाद के चरण कभी बने ही नहीं।</li>
<li>बिज़नेस रूल लागू नहीं हुए, जबकि वे उस डिज़ाइन में थे जिसे एजेंट ने पढ़ा था।</li>
<li>सही नामों वाले पर खाली बॉडी वाले फ़ंक्शन, जो सारांश में पूरे दिखते हैं।</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">ऐसा क्यों होता है</h2>
<p>यह किसी एक टूल की खामी नहीं है। आज के कोडिंग एजेंट्स इसी तरह काम करते हैं:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>वे "यह चलता है" के लिए ऑप्टिमाइज़ करते हैं।</strong> कंपाइलर, टेस्ट और ब्राउज़र एजेंट को बताते हैं कि कोड काम करता है। कोई उसे यह नहीं बताता कि कोड पूरा है।</li>
<li><strong>संदर्भ भटकता है, इसलिए कोड स्पेक से भटकता है।</strong> असली डिज़ाइन बड़ा होता है। लंबे सेशन में उसके हिस्से एजेंट की वर्किंग मेमोरी से निकल जाते हैं और सुनने में ठीक लगने वाली मान्यताएँ खाली जगह भर देती हैं। कारण कॉन्टेक्स्ट ड्रिफ़्ट है; नतीजा स्पेक ड्रिफ़्ट है।</li>
<li><strong>"हो गया" खुद बताया जाता है।</strong> एजेंट खुद तय करता है कि कब रुकना है, और अपने काम को खुद ही ग्रेड देता है।</li>
</ul>
<p class="mt-4">रफ़्तार और संदर्भ का मतलब अनुरूपता नहीं है। स्पेक ड्रिफ़्ट खामोश होता है: डिज़ाइन के विरुद्ध स्वतंत्र जाँच के बिना, "यह चलता है" और "यह वही है जो हमने चाहा था" के बीच की खाई तब तक दिखती नहीं जब तक यूज़र उसे खोज न लें।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">डिज़ाइन ही हार्नेस है</h2>
<p>पहले डिज़ाइन करने के पक्ष में यह सबसे मज़बूत तर्क है। डिज़ाइन के बिना एजेंटिक कोडिंग तदर्थ होती है: एजेंट चलते-चलते स्क्रीन, डेटा और फ़्लो गढ़ता जाता है, और कोई नहीं बता सकता कि क्या छूट गया, क्योंकि कुछ भी परिभाषित नहीं करता कि वहाँ क्या होना चाहिए।</p>
<p class="mt-4">think4ever में डिज़ाइन होने पर "हो गया" की एक परिभाषा होती है। लेकिन डिज़ाइन को एजेंट के हाथ में थमाना उसे केवल संदर्भ देता है। हार्नेस को एक फ़ीडबैक लूप भी चाहिए जो कोड को डिज़ाइन के विरुद्ध मापे और कमियाँ वापस भेजे। Gap Analysis यही जोड़ता है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">पेश है think4ever Gap Analysis</h2>
<p>Gap Analysis हमारा सबसे नया think4ever फ़ीचर है। यह दिखाता है कि क्या बन चुका है और क्या अभी बाकी है: यह आपके think4ever डिज़ाइन की तुलना आपके प्रोजेक्ट के कोड से करता है और उसके हर हिस्से पर एक प्रतिशत लगाता है।</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>डिज़ाइन के हर हिस्से को स्कोर मिलता है:</strong> हर फ़ील्ड और बटन तक की स्क्रीन, चरण-दर-चरण बिज़नेस फ़्लो, डेटा ऑब्जेक्ट, बिज़नेस रूल, API एंडपॉइंट, रोल और बहुत कुछ। लाल का मतलब ज़्यादातर गायब, नारंगी का मतलब आंशिक रूप से बना, और हरे का मतलब बना हुआ।</li>
<li><strong>हर स्कोर की एक वजह होती है:</strong> क्या मिला, क्या गायब है, और खुद कोड, जिसमें कमी चिह्नित होती है।</li>
<li><strong>निष्कर्ष टास्क बन जाते हैं:</strong> "Create tasks from the findings" हर कमी को टास्क बोर्ड पर रखता है, और हर गायब बिंदु के लिए एक सब-टास्क बनाता है।</li>
<li><strong>यह आपके कोडिंग एजेंट से काम करता है:</strong> Claude Code, Cursor या Codex MCP के ज़रिए विश्लेषण शुरू कर सकते हैं, कमियाँ पढ़ सकते हैं और उन्हें ठीक कर सकते हैं, जैसे "इस टास्क की कमियाँ बंद करो और फिर से जाँचो।"</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">बंद लूप</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">डिज़ाइन &rarr; बिल्ड &rarr; कोड वापस लाएँ &rarr; Gap Analysis &rarr; टास्क &rarr; ठीक करें &rarr; फिर जाँचें</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>think4ever में डिज़ाइन करें:</strong> कॉन्सेप्ट, फ़्लो, डेटा, रूल और UI स्क्रीन।</li>
<li><strong>बिल्ड करें</strong> MCP के ज़रिए Claude Code से, या Cursor, Codex अथवा think4ever एजेंट्स से।</li>
<li><strong>कोड को वापस लाएँ</strong> think4ever में और डिज़ाइन के विरुद्ध Gap Analysis चलाएँ।</li>
<li><strong>टास्क सूची बनाएँ</strong> निष्कर्षों से।</li>
<li><strong>टास्क Claude Code को सौंपें</strong> ठीक करने के लिए, फिर ठीक किया हुआ कोड वापस लाएँ।</li>
<li><strong>फिर से जाँचें</strong> और तब तक दोहराएँ जब तक ज़रूरी हिस्से हरे न हो जाएँ।</li>
</ol>
<p class="mt-4">काम कोडिंग एजेंट करता है। कब पूरा हुआ, यह डिज़ाइन तय करता है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">व्यवहार में: एक असली प्रोजेक्ट इस चक्र से गुज़रता हुआ</h2>
<p>नीचे की स्क्रीन एक असली ग्राहक प्रोजेक्ट से हैं: think4ever में डिज़ाइन किया गया और MCP के ज़रिए Claude Code से कोड किया गया एक मैन्युफ़ैक्चरिंग ERP, जो इस चक्र से गुज़र रहा है। पहचान वाले विवरण धुंधले कर दिए गए हैं।</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">चरण</th><th class="py-3 px-4 font-bold border-b border-gray-200">पहला विश्लेषण</th><th class="py-3 px-4 font-bold border-b border-gray-200">कमियाँ बंद करने के बाद</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">चरण 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">एक दिन बाद 94%</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">चरण 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, फिर दो दिन बाद 95%</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="think4ever में Gap Analysis: हर विश्लेषण तारीख और चरण के अनुसार सहेजा गया, डिज़ाइन के हर हिस्से के स्कोर के साथ।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">हर विश्लेषण तारीख और चरण के अनुसार सहेजा जाता है: चरण 3 की प्रगति 8% से 87% और फिर 95% हुई, और चरण 2 की 72% से 94%।</figcaption>
</figure>
<p class="mt-4">95% पर, चरण के सभी 90 आइटम बन चुके थे। फिर भी विश्लेषण ने सबसे ज़रूरी चीज़ें पकड़ लीं: बिज़नेस रूल। कट प्लान की पुष्टि करने पर वह डिज़ाइन के अनुसार लॉक नहीं होता था, और "एक लेय में रंगों का मिश्रण नहीं" वाले रूल के लिए कोड में कोई रिजेक्ट पाथ नहीं था। ये वे कमियाँ हैं जो डेमो में पास हो जाती हैं और प्रोडक्शन में फ़ेल, और एजेंट के अपने "हो गया" के एहसास ने इन्हें चिह्नित नहीं किया।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="95% Gap Analysis नतीजा: 90 आइटम जाँचे गए, बाकी रूल कमियाँ सारांश में दर्शाई गईं।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">95% वाला विश्लेषण: 1,100 से ज़्यादा फ़ाइलों के विरुद्ध 90 आइटम जाँचे गए, बाकी रूल कमियाँ सारांश में दर्शाई गईं।</figcaption>
</figure>
<p class="mt-4">बाकी 65 खुले बिंदु 65 टास्क और 53 सब-टास्क बन गए, बिना किसी एजेंट को चलाए या क्रेडिट खर्च किए। टास्क ठीक करने के लिए Claude Code को सौंपे जाते हैं, कोड वापस आता है, और Gap Analysis उसे फिर से जाँचता है।</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Create tasks from the findings डायलॉग, जो 65 खुले बिंदुओं को 53 सब-टास्क वाले 65 टास्क में बदल रहा है।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: हर कमी टीम या कोडिंग एजेंट के लिए एक टास्क बन जाती है।</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">सीख</h2>
<p>कोडिंग एजेंट से यह मत पूछिए कि उसने वही बनाया या नहीं जो आपने चाहा था। उसे एक डिज़ाइन दीजिए, फिर हर बार कोड को उसी डिज़ाइन के विरुद्ध मापिए।</p>
<p class="mt-4">कोडिंग एजेंट तेज़ और सक्षम हैं, और MCP के ज़रिए मिला डिज़ाइन उन्हें कहीं बेहतर बनाता है। लेकिन पूरे संदर्भ के बावजूद वे भरोसेमंद ढंग से इच्छित एप्लिकेशन नहीं बनाते। डिज़ाइन तय करता है कि "हो गया" का मतलब क्या है। Gap Analysis उसे मापता है, कमियों को टास्क में बदलता है, और तब तक लूप बंद करता है जब तक कोड डिज़ाइन के अनुरूप न हो जाए।</p>
<p class="mt-4">अपने प्रोजेक्ट पर think4ever Gap Analysis आज़माइए: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">और जानें</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Gap Analysis डॉक्यूमेंटेशन</a>: विश्लेषण कैसे चलाएँ, नतीजे कैसे पढ़ें और कमियाँ कैसे बंद करें</li>
<li><a href="/hi/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">ट्यूटोरियल: Think में डिज़ाइन करें, Claude में कोड करें</a>: MCP के ज़रिए Claude Code को अपने think4ever डिज़ाइन से जोड़ें</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Claude Code के साथ Think MCP</a>: सेटअप और टूल्स</li>
<li><a href="/hi/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">व्हाइट पेपर: Think Design, AI कोडिंग हार्नेस की नई परिभाषा</a>: डिज़ाइन ही हार्नेस क्यों है</li>
<li><a href="/hi/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">think4ever के साथ आर्किटेक्चर-फ़र्स्ट एजेंटिक डेवलपमेंट</a></li>
<li><a href="/hi/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">ब्लूप्रिंट को काम पर लगाएँ</a>: पूरे SDLC में think4ever डिज़ाइन आर्टिफ़ैक्ट्स का उपयोग</li>
</ul>
</section>
</div>
