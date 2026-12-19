---
title: "कैसे करें: Think4Ever में इरादे से एप्लिकेशन बनाएँ"
date: '2026-10-10'
description: "बिज़नेस नतीजे से शुरुआत करना सीखें और Think4Ever को उसे Living Blueprint में बदलने दें, जिससे स्क्रीन डिज़ाइन हों, बिल्ड की योजना बने और ऐप चले।"
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">अवलोकन</h2>
<p>चलता हुआ ऐप भी बिज़नेस की ज़रूरत से चूक सकता है। इसीलिए बिल्ड करने से पहले यूज़र, बिज़नेस नियम और रिलीज़ का दायरा तय कर लेना फ़ायदेमंद है। Think4Ever में आप खाली कोडिंग प्रॉम्प्ट से नहीं, बिज़नेस नतीजे से शुरू करते हैं। आप उसे सरल भाषा में बताते हैं, और Think4Ever उसे <strong>Living Blueprint</strong> में बदल देता है: आपके एप्लिकेशन का एक जुड़ा हुआ डिज़ाइन, जिससे वह स्क्रीन डिज़ाइन करता है, बिल्ड की योजना बनाता है और ऐप चलाता है।</p>

<p class="mt-4">शुरुआत के दो बिंदु हैं: बिज़नेस इरादा या मौजूदा कोड। दोनों एक ही Living Blueprint तक पहुँचते हैं। यह गाइड इरादे से शुरू होती है।</p>

<p class="mt-4">कोडिंग से पहले टीम को जिन बातों पर सहमत होना चाहिए, वे सब ब्लूप्रिंट में होती हैं:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>आवश्यकता विनिर्देश, यूज़र रोल, एपिक और यूज़र स्टोरी</li>
<li>बिज़नेस फ़्लो और बिज़नेस नियम</li>
<li>कॉन्सेप्ट मैप और डेटा ऑब्जेक्ट</li>
<li>फ़ंक्शनल आर्किटेक्चर, API एंडपॉइंट और इंटीग्रेशन मैप</li>
<li>यूज़र इंटरफ़ेस डिज़ाइन</li>
</ul>

<p class="mt-4">कोड ब्लूप्रिंट से बनता है, इसलिए ऐप के बढ़ने पर भी डिज़ाइन सच्चाई का एकमात्र स्रोत बना रहता है।</p>

<p class="mt-4">यह गाइड शुरू से अंत तक एक वास्तविक उदाहरण का अनुसरण करती है: एक AI रिटायरमेंट प्लानिंग ऐप, जो किसी पेशेवर इन्वेस्टमेंट बैंकर की तरह काम करता है।</p>

<p class="mt-4"><strong>पहले देखें:</strong> पूरा फ़्लो दो मिनट के <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Design &rarr; Code वीडियो</a> में देखें, जो <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> के होम पेज पर भी है।</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">पूरी यात्रा एक नज़र में</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="पूरी यात्रा एक नज़र में" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">इरादे से चलते ऐप तक &middot; 6 चरण</p>

<p class="mt-4">आप इरादे को तब तक स्पष्ट करते हैं जब तक वह Living Blueprint न बन जाए। स्क्रीन, बिल्ड प्लान और चलता हुआ ऐप सब उसी ब्लूप्रिंट से आते हैं।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 1: अपना इरादा बताएँ</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Design from intent चुनें।</strong> शुरू करने पर Think4Ever पूछता है <em>"What do you need to understand or change?"</em> <strong>Design from intent &rarr; Design a system</strong> चुनें। अगर आपके पास पहले से कोडबेस है, तो इसके बजाय <strong>Analyze existing code</strong> चुनें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="What do you need to understand or change?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>बिज़नेस उद्देश्य बताएँ।</strong> बिज़नेस की भाषा में लिखें कि एप्लिकेशन को क्या हासिल करना है। उदाहरण: <em>"ग्राहक रिफ़ंड का अनुरोध कर सकते हैं, मैनेजर अपवादों की समीक्षा कर सकते हैं, और हर निर्णय ग्राहक को दिखता रहता है।"</em> आप ये भी कर सकते हैं:
<ul class="list-disc pl-6 mt-2 space-y-1">
<li>स्पेक या मॉकअप जैसी <strong>फ़ाइलें अटैच करें</strong></li>
<li><strong>Jira और अन्य टूल्स से इम्पोर्ट करें</strong></li>
<li>तैयार 299 सॉल्यूशन डिज़ाइनों में से किसी से शुरू करें, जैसे Teletherapy Session Hub या Class Scheduling System</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="What should this application accomplish?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>Continue पर क्लिक करें।</strong> आपका इरादा ThinkBrain के पास जाता है, जो Think4Ever का AI असिस्टेंट है। उदाहरण में: <em>"यह प्रोजेक्ट एक निजी रिटायरमेंट प्लानिंग एप्लिकेशन है जो AI की मदद से किसी पेशेवर इन्वेस्टमेंट बैंकर की सलाह की नकल करता है।"</em></li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="ThinkBrain से चैट" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>ThinkBrain के सवालों के जवाब दें।</strong> ThinkBrain चैट में कुछ सवाल पूछता है, जैसे यह निजी टूल है या हर यूज़र का अपना अकाउंट होगा, क्या आपके पास मौजूदा कोड या स्पेक हैं, और कोडिंग से पहले कितनी गहराई तक जाना है। किसी महत्वपूर्ण प्रोजेक्ट के लिए पूरी विस्तृत डिस्कवरी चुनें।</li>
<li><strong>Requirements Analysis पूरा करें।</strong> इसके बाद ThinkBrain आपके ऐप के बारे में लक्षित सवाल पूछता है। जो विकल्प लागू हों उन्हें टिक करें, <strong>Add new item</strong> से अपना जोड़ें, या <strong>Let AI decide</strong> टिक करें। फिर <strong>Submit Answers</strong> पर क्लिक करें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="Requirements Analysis के सवाल" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>आवश्यकताओं की समीक्षा करें और मंज़ूरी दें।</strong> ThinkBrain लक्ष्य, यूज़र रोल, एपिक, फ़ीचर और यूज़र स्टोरी तैयार करता है। सारांश देखें, जो नहीं चाहिए उसे अनटिक करें, और <strong>Approve &amp; Build</strong> पर क्लिक करके दिशा की पुष्टि करें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="Requirements Analysis का सारांश" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 2: Application Blueprint की समीक्षा करें</h2>
<p>ThinkBrain आपकी मंज़ूर की गई आवश्यकताओं से कॉन्सेप्ट बनाता है। पूरा होने पर <strong>Concept Ready</strong> सारांश दिखाता है कि क्या बना। रिटायरमेंट ऐप के लिए यह 75 आइटम थे:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">ब्लूप्रिंट का हिस्सा</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">आइटम</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">कॉन्सेप्ट ब्लॉक</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">डेटा ऑब्जेक्ट</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">बिज़नेस फ़्लो</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">बिज़नेस नियम</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">इंटीग्रेशन मैपिंग</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">रोल और अनुमतियाँ</td>
<td class="py-3 px-4 text-gray-800">4</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-7.jpg" alt="Concept Ready" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">प्रोजेक्ट के ऊपर के टैब में हर हिस्से की समीक्षा करें: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong> और <strong>UI Designs</strong>। उदाहरण के लिए, बिज़नेस फ़्लो हर प्रक्रिया को चरण-दर-चरण दिखाते हैं, जिसमें निर्णय, सफलता और विफलता के रास्ते, और हर चरण जिस डेटा को छूता है वह शामिल है।</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="Business Flows का मैप" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ये सभी आर्टिफ़ैक्ट मिलकर डेवलपमेंट से पहले आपकी टीम को एप्लिकेशन का 360 डिग्री दृश्य देते हैं: बिज़नेस इरादा, तकनीकी विनिर्देश, लुक एंड फ़ील और ऑपरेशनल वर्कफ़्लो। आगे बढ़ने से पहले जो ठीक नहीं है उसे बदलें, चाहे चैट में ThinkBrain से कहकर या सीधे एडिट करके। अभी डिज़ाइन ठीक करने से बाद का दोबारा काम बचता है।</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 3: UI स्क्रीन डिज़ाइन करें</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Concept Ready</strong> सारांश में <strong>Start UI screens creation</strong> पर क्लिक करें। आप <strong>What's next?</strong> चेकलिस्ट भी देख सकते हैं, जो आपकी प्रगति दिखाती है: Create the concept &rarr; Create the UI screens &rarr; Develop the app &rarr; Run the app &rarr; Improve &amp; maintain।</li>
<li>ThinkBrain हर कॉन्सेप्ट ब्लॉक के लिए एक स्क्रीन डिज़ाइन करता है और हर स्क्रीन बनते ही चैट में बताता है। रिटायरमेंट ऐप में 23 स्क्रीन बनीं, Login और Onboarding Wizard से लेकर Portfolio Allocation, Scenario Modeling और Admin Console तक।</li>
<li>सभी स्क्रीन देखने के लिए <strong>UI Designs</strong> टैब खोलें। सभी स्क्रीन के इंटरैक्टिव मॉकअप के लिए <strong>Preview Designs</strong> पर क्लिक करें, या किसी स्क्रीन को विस्तार से देखने के लिए उस पर <strong>Open</strong> करें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="UI Designs टैब" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">डिज़ाइन में कोई बदलाव चाहिए तो ThinkBrain से कहें। तैयार होने पर <strong>What's next?</strong> में <strong>Develop the app</strong> चुनें। Living Blueprint सिस्टम डिज़ाइन और हर स्क्रीन के पीछे का व्यवहार डेवलपमेंट तक ले जाता है।</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 4: ऐप बनाएँ और चलाएँ</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">बिल्ड का तरीका चुनें</h3>
<p>आपका डिज़ाइन एक पूरा, मशीन-पठनीय स्पेक है, इसलिए आप इसे Think4Ever में बना सकते हैं या अपने इस्तेमाल के कोडिंग टूल को दे सकते हैं:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">विकल्प</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">यह कैसे काम करता है</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">किसका इस्तेमाल होता है</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">think4ever Agents</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever एजेंट प्लैटफ़ॉर्म पर पूरा ऐप बनाते हैं (डेटाबेस, सर्विस और UI), फिर उसे आपके लिए चलाते और टेस्ट करते हैं</td>
<td class="py-3 px-4 text-gray-800">Think4Ever क्रेडिट</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">MCP के ज़रिए डिज़ाइन पढ़ता है और उसे आपकी मशीन पर बनाता है</td>
<td class="py-3 px-4 text-gray-800">आपका Claude प्लान</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">MCP से एक बार कनेक्ट करें, और Cursor आपके IDE के भीतर डिज़ाइन से बनाता है</td>
<td class="py-3 px-4 text-gray-800">आपका Cursor सब्सक्रिप्शन</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">MCP से डिज़ाइन खींचता है और उसे लोकल रूप से बनाता है</td>
<td class="py-3 px-4 text-gray-800">आपका OpenAI सब्सक्रिप्शन</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">अन्य MCP प्लैटफ़ॉर्म भी काम करते हैं, जिनमें Claude Desktop, VS Code, Windsurf, Gemini CLI, Amazon Q और Kiro शामिल हैं। बाहरी टूल्स Think4Ever क्रेडिट इस्तेमाल नहीं करते।</p>

<p class="mt-4"><strong>Claude Code या किसी अन्य MCP टूल से बना रहे हैं?</strong> डिज़ाइन Think4Ever में ही रहता है। आप हर प्रोजेक्ट के लिए अपने टूल को एक बार कनेक्ट करते हैं: <strong>MCP &amp; Tools &rarr; Claude Code</strong> खोलें, <strong>Create token</strong> पर क्लिक करें, <strong>Add the server</strong> कमांड चलाएँ, और Claude Code को रीस्टार्ट करें। इसके बाद Claude Code ऐप को आपकी मशीन पर बना सकता है, या कोड सीधे आपके Think4Ever वर्कस्पेस में लिख सकता है, जहाँ वह Think4Ever के ऐप सर्वर और डेटाबेस पर एक सार्वजनिक URL के साथ चलता है। पूरे वॉकथ्रू के लिए देखें <a href="/hi/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">कैसे करें: Think में डिज़ाइन करें, Claude में कोड करें</a>।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="How do you want to build it?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">इस चरण का बाकी हिस्सा <strong>think4ever Agents</strong> इस्तेमाल करता है।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">बिल्ड की योजना बनाएँ</h3>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>From Design &mdash; audit and plan</strong> में उन फ़ेज़ को टिक करें जिन्हें अभी बनाना है। रोडमैप के फ़ेज़ आपके डिज़ाइन से आते हैं। रिटायरमेंट ऐप में तीन थे: MVP; AI Advice, Advisor Portal &amp; Monitoring; और Monetization, Documents &amp; Compliance Depth।</li>
<li>चाहें तो Think4Ever को बताएँ कि किस पर ध्यान देना है, जैसे टेक स्टैक के विकल्प, ज़रूरी फ़ीचर या क्या छोड़ना है।</li>
<li><strong>Draft plan</strong> पर क्लिक करें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="From Design audit and plan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>प्लान की समीक्षा करें।</strong> हर चरण में वे पेज, API और डेटा सूचीबद्ध होते हैं जो वह बनाएगा, कौन-सा एजेंट उसे करेगा (जैसे Developer या Database) और वह किस UI स्क्रीन को लागू करता है। जो चरण नहीं चाहिए उसे अनटिक करें, फिर <strong>Confirm and run</strong> पर क्लिक करें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="प्लान की समीक्षा" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">बनते हुए देखें</h3>
<p>एजेंट प्लान पर चरण-दर-चरण काम करते हैं। प्रगति चैट में <strong>22/22</strong> जैसी गिनती के साथ दिखती है, और फ़ाइलें लिखे जाते ही <strong>Explorer</strong> में दिखने लगती हैं। बिल्ड पूरा होने और ऐप चलने पर <strong>What's next?</strong> चेकलिस्ट में <strong>Develop the app</strong> और <strong>Run the app</strong> पूरे चिह्नित हो जाते हैं।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="कोड जनरेशन IDE" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चलाएँ और सुधारें</h3>
<p>चलते हुए एप्लिकेशन को इस्तेमाल करने के लिए <strong>Open App</strong> पर क्लिक करें। रिटायरमेंट ऐप चार चरणों के गाइडेड ऑनबोर्डिंग के साथ खुला: About You, Assets &amp; Debts, Import &amp; Link, और Your Goals।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="चलता हुआ ऐप" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">चलता हुआ ऐप बिल्ड का नतीजा है, इस बात का प्रमाण नहीं कि हर आवश्यकता पूरी हुई। प्रोडक्शन में डिप्लॉय करने से पहले जनरेट की गई फ़ाइलें देखें, मुख्य फ़्लो आज़माएँ, और फ़ंक्शनल व गुणवत्ता टेस्टिंग चलाएँ।</p>

<p class="mt-4">यहाँ से, समस्याएँ बताने और फ़ीचर जोड़ने के लिए <strong>Improve &amp; maintain</strong> इस्तेमाल करें। पहले डिज़ाइन बदलें, और Think4Ever कोड को उसके अनुरूप रखता है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">सुझाव और अक्सर पूछे जाने वाले प्रश्न</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>उद्देश्य को नतीजे के रूप में लिखें।</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>बताएँ कि यूज़र क्या कर सकें और क्या हमेशा सही रहना चाहिए, न कि कौन-सा फ़्रेमवर्क इस्तेमाल करना है। ThinkBrain नतीजों को रोल, वर्कफ़्लो, नियम और स्वीकृति मानदंडों में बदल देता है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>पक्का न होने पर Let AI decide इस्तेमाल करें।</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Requirements Analysis में आप किसी भी सवाल के लिए ThinkBrain को चुनने दे सकते हैं और बाद में उसके चुनाव की समीक्षा कर सकते हैं।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>बनाने से पहले समीक्षा करें।</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>हर चरण आपका इंतज़ार करता है: आप आवश्यकताओं को मंज़ूरी देते हैं, कॉन्सेप्ट की समीक्षा करते हैं, स्क्रीन जाँचते हैं और बिल्ड प्लान की पुष्टि करते हैं। आपके कहे बिना कुछ नहीं चलता।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>कोड करने से पहले स्क्रीन डिज़ाइन करें।</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>योजनाबद्ध UI के विरुद्ध स्क्रीन-दर-स्क्रीन बनाना, कोडिंग टूल को स्क्रीन खुद गढ़ने देने से बेहतर नतीजे देता है। यह तब भी सच है जब कोड Think4Ever एजेंट लिखें या कोई बाहरी टूल।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मुझे मौजूदा कोड या स्पेक चाहिए?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। आप एक ही वाक्य से शुरू कर सकते हैं। अगर आपके पास स्पेक, मॉकअप या Jira आइटम हैं तो उन्हें अटैच करें, और ThinkBrain उनसे डिज़ाइन को आधार देता है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मैं पहले ऐप का सिर्फ़ एक हिस्सा बना सकता हूँ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>हाँ। बिल्ड की योजना बनाते समय सिर्फ़ वे रोडमैप फ़ेज़ टिक करें जो अभी चाहिए और बाकी बाद में जोड़ें।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मैं अपना कोडिंग टूल इस्तेमाल कर सकता हूँ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>हाँ। Claude Code, Cursor, Codex और अन्य MCP टूल उसी ब्लूप्रिंट से आपके अपने सब्सक्रिप्शन पर बनाते हैं, Think4Ever क्रेडिट इस्तेमाल किए बिना। देखें <a href="/hi/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">कैसे करें: Think में डिज़ाइन करें, Claude में कोड करें</a>।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>कोड Think4Ever के बाहर बदल गया?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Think4Ever से कोड का नया स्कैन करने को कहें। वह प्रोजेक्ट स्ट्रक्चर और कॉन्सेप्ट अपडेट करता है ताकि ब्लूप्रिंट फिर कोड से मेल खाए।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>पहले से कोडबेस है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>शुरुआत में <strong>Analyze existing code</strong> चुनें। Think4Ever आपके प्रोजेक्ट को सिस्टम के एक दृश्य, समीक्षा-योग्य नक्शे में बदल देता है।</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">आज़माने के लिए तैयार हैं? <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> पर मुफ़्त शुरू करें और <strong>Design from intent</strong> चुनें।</p>
</section>
