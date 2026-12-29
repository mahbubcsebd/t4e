---
title: 'कैसे करें: Think में डिज़ाइन करें, Claude में कोड करें'
date: '2026-10-07'
description: 'जानें कि Claude Code को Think4Ever से कैसे जोड़ें और अपना प्रोजेक्ट कैसे बनाएँ।'
author: 'Sunil'
category: 'डेवलपमेंट'
readTime: '5 मिनट का पठन'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">अवलोकन</h2>
<p>Think4Ever आपके प्रोजेक्ट का डिज़ाइन रखता है: कॉन्सेप्ट, आवश्यकताएँ, फ़्लो, UI स्क्रीन और टास्क। Claude Code कोड लिखता है। Think MCP सर्वर दोनों को जोड़ता है, इसलिए Claude Code आपका Think डिज़ाइन पढ़ता है और उसी के अनुसार बनाता है।</p>

<p class="mt-4">यह गाइड आपको दिखाती है कि कैसे:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>लगभग दो मिनट में किसी Claude Code प्रोजेक्ट को Think4Ever से जोड़ें</li>
<li>चुनें कि कोड कैसे और कहाँ बनेगा</li>
<li>ऐप को Think4Ever के सार्वजनिक URL पर बनाएँ, टेस्ट करें और चलाएँ</li>
<li>Think4Ever और अपने कोड को तालमेल में रखें</li>
</ul>

<p class="mt-4">यही चरण MCP को सपोर्ट करने वाले किसी भी कोडिंग एजेंट के साथ काम करते हैं, जैसे Cursor या OpenAI Codex।</p>

<p class="mt-4"><strong>यह किसके लिए है।</strong> अगर आप किसी छोटे प्रोजेक्ट पर अकेले काम करते हैं, तो शायद अकेला Claude Code काफ़ी हो। जब कई डेवलपर एक प्रोजेक्ट साझा करते हैं, या जब आपको उसके पीछे के बिज़नेस फ़्लो देखने और नियंत्रित करने हैं, तब Claude Code के साथ Think4Ever इस्तेमाल करें। Think4Ever प्रोजेक्ट का साझा "दिमाग" रखता है, इसलिए टीम के सदस्य अपने-अपने Claude Code सेशन से समानांतर काम कर सकते हैं।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="हिस्से आपस में कैसे जुड़ते हैं" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">हिस्से आपस में कैसे जुड़ते हैं</figcaption>
</figure>

<p>Claude Code आपके Think4Ever प्रोजेक्ट से डिज़ाइन पढ़ता है और कोड Think4Ever वर्कस्पेस में लिखता है, जहाँ ऐप चलता है।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">शुरू करने से पहले</h2>
<p>आपको चाहिए:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>एक Think4Ever अकाउंट और ऐसा प्रोजेक्ट जिसका कॉन्सेप्ट तैयार हो (आवश्यकताएँ, फ़्लो और, बेहतर हो तो, UI स्क्रीन)</li>
<li>Windows या macOS पर इंस्टॉल किया हुआ Claude Code</li>
<li>इस प्रोजेक्ट के लिए आपके कंप्यूटर पर एक खाली फ़ोल्डर</li>
<li>वैकल्पिक: Git या कोई और वर्शन कंट्रोल सिस्टम, अगर आप कोड अपनी रिपॉजिटरी में चाहते हैं</li>
</ul>

<p class="mt-4"><strong>सुझाव:</strong> कोडिंग शुरू करने से पहले Think4Ever में UI स्क्रीन डिज़ाइन करें। डेमो ऐप में यह चरण छोड़ दिया गया था, इसलिए Claude Code ने स्क्रीन खुद डिज़ाइन कीं। जब स्क्रीन पहले Think4Ever में योजना बनाकर तैयार की जाती हैं, तो ऐप उन्हीं के अनुसार स्क्रीन-दर-स्क्रीन बनता है और नतीजा कहीं बेहतर दिखता है।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">चरण 1: Claude Code को Think4Ever से जोड़ें</h2>
<p>आप हर प्रोजेक्ट के लिए एक बार जोड़ते हैं। इसमें लगभग दो मिनट लगते हैं।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>अपने कंप्यूटर पर प्रोजेक्ट के लिए एक फ़ोल्डर बनाएँ, टर्मिनल खोलें, उसमें <code>cd</code> करें और Claude Code शुरू करें।</li>
<li>Think4Ever में अपना प्रोजेक्ट खोलें और <strong>MCP & Tools → Claude Code</strong> चुनें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="MCP and Tools मेन्यू" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Create token</strong> पर क्लिक करें और टोकन तुरंत कॉपी कर लें। यह सिर्फ़ एक बार दिखता है। टोकन बाद में <strong>API → Access Tokens</strong> के तहत प्रबंधित या रद्द कर सकते हैं।</li>
<li>उसी पेज से <strong>Add the server</strong> कमांड कॉपी करें। वह कुछ ऐसा दिखता है:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="MCP Claude Code पेज" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>कमांड को अपने टर्मिनल में पेस्ट करें, या Claude Code में पेस्ट करके उसे चलाने दें। Claude Code पुष्टि करता है कि Think4Ever MCP सर्वर जुड़ गया है।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Claude Code टर्मिनल सेटअप" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>उसी फ़ोल्डर में Claude Code को रीस्टार्ट करें। नए MCP सर्वर के टूल्स सिर्फ़ नए सेशन में लोड होते हैं। आप <code>/mcp</code> चलाकर भी पुष्टि कर सकते हैं कि वे लोड हैं।</li>
<li>कनेक्शन जाँचें। Claude Code से कुछ ऐसा पूछें <em>"Do you see my Think4Ever project?"</em> उसे आपके प्रोजेक्ट का नाम बताना चाहिए।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Claude Code से कनेक्शन जाँचना" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">सेटअप को अपनी टीम के साथ साझा करने के लिए, यही पेज <code>--scope user</code> (हर प्रोजेक्ट में उपलब्ध) और एक <code>.mcp.json</code> फ़ाइल भी देता है जिसे आप रिपॉजिटरी में कमिट कर सकते हैं। अपना टोकन कभी ऐसी फ़ाइल में न रखें जिसे आप कमिट करते हैं। साझा फ़ाइल को टोकन एनवायरनमेंट वेरिएबल से पढ़ने दें, और हर व्यक्ति अपना खुद का टोकन बनाए।</p>

<p class="mt-4">जुड़ने के बाद, Claude Code आपके प्रोजेक्ट को पढ़ने और बदलने के लिए Think MCP टूल्स इस्तेमाल कर सकता है:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">क्षेत्र</th><th class="px-6 py-3 border border-gray-200">एजेंट क्या कर सकता है</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">प्रोजेक्ट</td><td class="px-6 py-4 border border-gray-200">प्रोजेक्ट की सूची देखना, पाना, बनाना और अपडेट करना</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">कॉन्सेप्ट</td><td class="px-6 py-4 border border-gray-200">सक्रिय कॉन्सेप्ट पाना, टेक्नोलॉजी विकल्प सूचीबद्ध करना</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">टास्क</td><td class="px-6 py-4 border border-gray-200">टास्क सूचीबद्ध करना, कोई टास्क पाना</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">फ़ाइलें</td><td class="px-6 py-4 border border-gray-200">फ़ाइल ट्री पाना, फ़ाइलें खोजना, फ़ाइलों के भीतर खोजना, फ़ाइंड एंड रिप्लेस, फ़ाइलें हटाना</td></tr>
</tbody>
</table>
</div>

<p>हर टूल देखने के लिए, अपने Think4Ever प्रोजेक्ट में <strong>MCP & Tools → Tools & Test</strong> खोलें और <strong>List MCP tools</strong> पर क्लिक करें।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="MCP टूल्स की सूची" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">चरण 2: चुनें कि कैसे बनाना है</h2>
<p>Claude Code से पूछें कि आप इस प्रोजेक्ट को कैसे डेवलप कर सकते हैं, उदाहरण के लिए: <em>"Which development options do we have?"</em> आपको लोकल या क्लाउड कहने की ज़रूरत नहीं है। Think MCP सर्वर पहले ही Claude Code को विकल्पों के बारे में बता देता है, और वह उन्हें आपके लिए सूचीबद्ध कर देता है।</p>

<p class="mt-4">हर परिदृश्य में आप Think4Ever में डिज़ाइन करते हैं। जो बदलता है वह यह है कि कोड कौन बनाता है और वह कहाँ चलता है।</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">परिदृश्य</th>
<th class="px-6 py-3 border border-gray-200">कौन बनाता है</th>
<th class="px-6 py-3 border border-gray-200">कहाँ चलता है</th>
<th class="px-6 py-3 border border-gray-200">AI उपयोग</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Think4Ever में डिज़ाइन, Think4Ever में बिल्ड</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever एजेंट (Developer, Database, Security, Test Cases और अन्य) आपके डिज़ाइन से कोड लिखते हैं</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever क्लाउड</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever AI क्रेडिट</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Think4Ever में डिज़ाइन, Claude Code से लोकल बिल्ड</td>
<td class="px-6 py-4 border border-gray-200">Claude Code MCP के ज़रिए डिज़ाइन पढ़ता है और ऐप को आपके लोकल फ़ोल्डर में बनाता है</td>
<td class="px-6 py-4 border border-gray-200">आपकी मशीन। ऐप सर्वर, डेटाबेस और सर्विस आप लोकली चलाते हैं (उदाहरण के लिए Node और MySQL)</td>
<td class="px-6 py-4 border border-gray-200">आपका Claude Code प्लान</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Think4Ever में डिज़ाइन, Claude Code के ज़रिए Think4Ever क्लाउड में बिल्ड (अनुशंसित)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code डिज़ाइन पढ़ता है और कोड सीधे आपके Think4Ever वर्कस्पेस में लिखता है</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever क्लाउड टूल्स: ऐप सर्वर, डेटाबेस, सर्विस और एक सार्वजनिक URL</td>
<td class="px-6 py-4 border border-gray-200">आपका Claude Code प्लान</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code इनके लिए अपने नाम इस्तेमाल कर सकता है। डेमो में उसने इन्हें "Develop inside Think4Ever" (परिदृश्य 1), "Develop locally with me" (परिदृश्य 2) और "Hybrid" (परिदृश्य 3) कहा।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Claude Code के डेवलपमेंट विकल्प" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>अनुशंसित: परिदृश्य 3।</strong> Claude Code आपके अपने प्लान पर कोडिंग करता है, और Think4Ever डिज़ाइन, होस्ट किया हुआ ऐप और उसका डेटाबेस एक ऐसी जगह रखता है जिसे आपकी टीम साझा करती है।</p>

<p class="mt-4">परिदृश्य 3 के लिए, Claude Code फिर पूछता है कि <strong>Think4Ever के भीतर कोड कैसे बनना चाहिए</strong>। <strong>I write it into Think4Ever</strong> चुनें। तब Claude Code हर फ़ाइल सीधे आपके Think4Ever वर्कस्पेस में लिखता है। बाकी विकल्प कोडिंग Think4Ever एजेंट्स को सौंप देते हैं, जो परिदृश्य 1 है और Think4Ever AI क्रेडिट इस्तेमाल करता है।</p>

<p class="mt-4">अगर Claude Code फिर भी फ़ाइलें लोकली लिखना शुरू कर दे, तो उससे <em>"not locally"</em> कहें। वह पूछता है कि लोकल स्कैफ़ोल्ड हटाना है या नहीं, और Think4Ever में लिखने पर आ जाता है।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="कोड कैसे बनेगा, यह चुनना" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">चरण 3: ऐप बनाएँ, टेस्ट करें और चलाएँ</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>डेवलपमेंट शुरू करें।</strong> Claude Code से बनाना शुरू करने को कहें। वह फ़ाइलें आपके Think4Ever प्रोजेक्ट में लिखता है, और आप उन्हें लिखे जाते समय प्रोजेक्ट के फ़ाइल एक्सप्लोरर में दिखते देख सकते हैं।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Think4Ever में फ़ाइलें दिखते देखना" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>सर्विस शुरू करें।</strong> Claude Code से सर्विस शुरू करने को कहें। Think4Ever ऐप को होस्ट करता है और आपको एक सार्वजनिक URL देता है जिसे कोई भी खोल सकता है। वह URL Claude Code के साथ साझा करें।</li>
<li><strong>Claude Code को टेस्ट करने दें।</strong> Claude Code सार्वजनिक URL को ब्राउज़र में खोलता है, पेज जाँचता है और जो बग मिलते हैं उन्हें ठीक करता है। सारी डिबगिंग Claude Code में होती है।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code ऐप को टेस्ट करता हुआ" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>डेमो डेटा जोड़ें।</strong> नया ऐप खाली होता है। Claude Code से <em>"also add demo data"</em> कहें। डेमो में उसने डेमो आर्टिस्ट और कवर आर्ट वाले ट्रैक के साथ एक सीड स्क्रिप्ट जोड़ी।</li>
<li><strong>Think4Ever को भी समस्याएँ ठीक करने दें।</strong> Think4Ever एजेंट उस कोड में समस्याएँ पहचान सकता है जो Claude Code ने सबमिट किया। उन्हें Think4Ever से ठीक करने के लिए सबमिट करें। यहाँ दो एजेंट एक ही प्रोजेक्ट पर काम करते हैं।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever और Claude Code साथ काम करते हुए" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>समीक्षा करें और दोहराएँ।</strong> सार्वजनिक URL खोलें, ऐप जाँचें और डिज़ाइन या फ़ीचर में किसी भी बदलाव के लिए Claude Code से कहें।</li>
</ol>

<p class="mt-4"><strong>नियंत्रित करें कि Claude Code कितना गहरा सोचे।</strong> Claude Code में आप एफ़र्ट लेवल सेट कर सकते हैं (उदाहरण के लिए high, medium या max)। ऊँचे एफ़र्ट का मतलब है हर चरण पर ज़्यादा देर तक रीज़निंग और ज़्यादा टोकन खर्च।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">सुझाव और समस्या निवारण</h2>

<p class="mt-4"><strong>मैंने Think4Ever में बनाने को कहा, फिर भी Claude Code लोकली बनाता है।</strong> Claude Code हमेशा निर्देशों का पालन नहीं करता। वह पहले आपकी मशीन पर बनाकर टेस्ट कर सकता है, फिर Think4Ever में पुश कर सकता है। अगर आप ऐसा नहीं चाहते, तो शुरू में साफ़ कहें: <em>"Do not run anything locally. Build and run only inside Think4Ever."</em> अगर वह भटके तो उसे याद दिलाएँ।</p>

<p class="mt-4"><strong>दो एजेंट एक-दूसरे का कोड ओवरराइट कर रहे हैं।</strong> Claude Code और Think4Ever एजेंट को एक ही समय पर एक ही फ़ाइलें न बदलने दें। दूसरे को शुरू करने से पहले एक के खत्म होने का इंतज़ार करें, या एक को रोक दें।</p>

<p class="mt-4"><strong>Think4Ever में ऐप मेरे नवीनतम बदलाव नहीं दिखाता।</strong> हो सकता है Claude Code अभी डिप्लॉय कर रहा हो, या उसने लोकली बनाया हो और अभी पुश न किया हो। डिप्लॉय खत्म होने का इंतज़ार करें, फिर Think4Ever में ऐप दोबारा चलाएँ।</p>

<p class="mt-4"><strong>कोड ले जाने के बाद लिंक लोकल डेटाबेस की ओर इशारा करते हैं।</strong> जो कोड पहले आपकी मशीन के लिए लिखा गया था (डेटाबेस लिंक, कनेक्शन स्ट्रिंग), उसे Think4Ever में चलाने से पहले अपडेट करना पड़ता है। Claude Code से कहें कि उन्हें Think4Ever एनवायरनमेंट के लिए ठीक करे।</p>

<p class="mt-4"><strong>कोडिंग के बाद Think4Ever का कॉन्सेप्ट पुराना पड़ गया है।</strong> Think4Ever से कोड का नया स्कैन शुरू करने को कहें। वह प्रोजेक्ट की संरचना और कॉन्सेप्ट को मेल खाने के लिए अपडेट कर देता है।</p>

<p class="mt-4"><strong>वर्शन कंट्रोल।</strong> आपके पास दो विकल्प हैं: कोड को लोकली रखें और अपनी मशीन से Git या SVN जोड़ें, या Think4Ever का वर्शन कंट्रोल इस्तेमाल करें। वह चुनें जो आपकी टीम के लिए ठीक बैठे।</p>

<p class="mt-4"><strong>टीम के रूप में काम करना।</strong> साथियों को Think4Ever प्रोजेक्ट का एक्सेस दें। हर कोई अपना Claude Code सेशन जोड़ता है (चरण 1) और एक-दूसरे के काम को बिगाड़े बिना समानांतर काम करता है।</p>

<p class="mt-4"><strong>अन्य कोडिंग एजेंट।</strong> Cursor, OpenAI Codex और MCP को सपोर्ट करने वाले अन्य एजेंट उसी तरह जुड़ते हैं और वही Think MCP टूल्स पाते हैं।</p>
</section>

</div>
