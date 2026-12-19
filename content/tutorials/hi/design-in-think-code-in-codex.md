---
title: 'कैसे करें: Think में डिज़ाइन करें, Codex में कोड करें'
date: '2026-10-15'
description: 'जानें कि OpenAI Codex को MCP के ज़रिए Think4Ever से कैसे जोड़ें और अपना प्रोजेक्ट कैसे बनाएँ।'
category: 'डेवलपमेंट'
readTime: '5 मिनट का पठन'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">अवलोकन</h2>
<p>आप एप्लिकेशन को Think4Ever में डिज़ाइन करते हैं, बिज़नेस इरादे से लेकर अनुमोदित ब्लूप्रिंट और UI स्क्रीन तक। फिर OpenAI Codex उसे आपके कंप्यूटर पर बनाता है और MCP के ज़रिए Think4Ever से डिज़ाइन पढ़ता है। Codex कोड लिखता और टेस्ट करता है, आपके अपने OpenAI सब्सक्रिप्शन पर, जबकि Think4Ever डिज़ाइन का सत्य-स्रोत बना रहता है।</p>

<p class="mt-4">यह गाइड एक असली उदाहरण पर चलती है, <strong>AppointFlow</strong>: एक अपॉइंटमेंट बुकिंग सिस्टम जो ग्राहकों को सेवा प्रदाताओं से जोड़ता है, और जिसमें ग्राहकों, प्रदाताओं और एडमिन के लिए अलग-अलग डैशबोर्ड हैं। इसमें शामिल हैं:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>इरादे से ऐप डिज़ाइन करना और ब्लूप्रिंट अनुमोदित करना</li>
<li>थीम चुनना और UI स्क्रीन जनरेट करना</li>
<li>Codex को Think4Ever से जोड़ना</li>
<li>Codex को बिल्ड ब्रीफ़ सौंपना और जो उसने बनाया उसे सत्यापित करना</li>
</ul>

<p class="mt-4">यही तरीका Claude Code के साथ भी काम करता है। देखें <a href="/hi/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">कैसे करें: Think में डिज़ाइन करें, Claude में कोड करें</a>।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">शुरू करने से पहले</h2>
<p>आपको चाहिए:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>एक Think4Ever अकाउंट</li>
<li>Codex इंस्टॉल हो और आपके OpenAI अकाउंट से साइन इन हो</li>
<li>Node.js, ताकि Codex वह npx ब्रिज चला सके जो उसे Think4Ever से जोड़ता है</li>
<li>एप्लिकेशन के लिए आपके कंप्यूटर पर एक खाली फ़ोल्डर</li>
</ul>

<p class="mt-4">एक्सेस टोकन को स्क्रीनशॉट और सोर्स कंट्रोल से बाहर रखें।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">चरण 1: Think4Ever में ऐप डिज़ाइन करें</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Design from intent चुनें।</strong> एक प्रोजेक्ट बनाएँ और <strong>Design from intent &rarr; Design a system</strong> चुनें। यह रास्ता कोई कोड लिखे जाने से पहले बिज़नेस नतीजे को समीक्षा योग्य सिस्टम डिज़ाइन में बदलता है।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Think4Ever में Design from intent चुनें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>बिज़नेस उद्देश्य बताएँ।</strong> बताएँ कि एप्लिकेशन को क्या हासिल करना है: यूज़र, मुख्य वर्कफ़्लो, बिज़नेस बाधाएँ, पसंदीदा टेक स्टैक, इंटीग्रेशन और सफलता कैसी दिखती है। अगर स्पेक या मॉकअप मायने रखते हैं तो उन्हें अटैच करें। फिर <strong>Continue</strong> पर क्लिक करें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="बिज़नेस उद्देश्य बताएँ" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>पहले फ़ैसले सुलझाएँ।</strong> Think4Ever आपके विवरण में टकराव और खुले विकल्प चिह्नित करता है, जैसे स्टैक का बेमेल, ORM, पेमेंट मॉडल और नोटिफ़िकेशन चैनल। हर एक के लिए इच्छित विकल्प चुनें ताकि डिज़ाइन छिपी मान्यताओं पर न टिके, फिर <strong>Submit</strong> पर क्लिक करें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="पहले फ़ैसले सुलझाएँ" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Requirements Analysis के राउंड पूरे करें।</strong> हर राउंड ज़्यादा विशिष्ट सवाल पूछता है, उदाहरण के लिए बुकिंग स्लॉट कैसे बनते हैं, डिपॉज़िट कैसे काम करते हैं, या ग्राहक गेस्ट के रूप में बुक कर सकते हैं या नहीं। मेल खाता विकल्प चुनें, <strong>Add new item</strong> से अपना जवाब जोड़ें, या <strong>Let AI decide</strong> पर तभी टिक लगाएँ जब चुनाव सचमुच मायने न रखता हो। हर राउंड के बाद <strong>Submit Answers</strong> पर क्लिक करें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis राउंड 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis राउंड 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>ब्लूप्रिंट अनुमोदित करें।</strong> इकट्ठा किए गए लक्ष्य, भूमिकाएँ, रूल, वर्कफ़्लो और तकनीकी फ़ैसलों की समीक्षा करें। जो अधूरा या विरोधाभासी हो उसे ठीक करें, फिर <strong>Approve &amp; Build</strong> पर क्लिक करें। यह प्रोडक्ट परिभाषा से जनरेट किए गए डिज़ाइन तक का हैंडऑफ़ है।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="ब्लूप्रिंट अनुमोदित करें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>थीम चुनें।</strong> वह विज़ुअल थीम चुनें जो प्रोडक्ट के अनुरूप हो। किसी थीम को देखने के लिए <strong>Full Demo</strong> पर क्लिक करें, फिर <strong>Select Theme</strong> पर।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="थीम चुनें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>UI जनरेट करें।</strong> UI बिल्ड शुरू करें और उसके पूरा होने का इंतज़ार करें। स्क्रीन पूरी होते ही दिखने लगती हैं। AppointFlow को ग्राहक, प्रदाता और एडमिन फ़्लो को कवर करने वाली 21 स्क्रीन मिलीं।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="UI स्क्रीन जनरेट करें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>स्क्रीन की समीक्षा करें।</strong> <strong>UI Designs</strong> खोलें और सभी मुख्य फ़्लो में गैलरी तथा इंटरैक्टिव <strong>Preview Designs</strong> मॉकअप देखें। कोडिंग शुरू करने से पहले Think4Ever में गायब स्क्रीन या प्रोडक्ट फ़ैसले ठीक करें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="UI स्क्रीन की समीक्षा करें" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">चरण 2: Codex को Think4Ever से जोड़ें</h2>

<p>आप एक बार जोड़ते हैं। उसके बाद आपके कंप्यूटर पर हर Codex सेशन आपके Think4Ever डिज़ाइन पढ़ सकता है।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>अपने Think4Ever प्रोजेक्ट में <strong>MCP &amp; Tools &rarr; Codex</strong> खोलें।</li>
<li><strong>Create token</strong> पर क्लिक करें और उसे तुरंत कॉपी कर लें। यह सिर्फ़ एक बार दिखता है। टोकन बाद में <strong>API &rarr; Access Tokens</strong> के तहत प्रबंधित या रद्द करें।</li>
<li>जनरेट हुआ कॉन्फ़िगरेशन ब्लॉक अपनी Codex कॉन्फ़िग फ़ाइल <code>~/.codex/config.toml</code> में कॉपी करें। Codex, mcp-remote ब्रिज के ज़रिए Think4Ever के HTTP सर्वर तक पहुँचता है। ब्लॉक कुछ ऐसा दिखता है, आपके अपने सर्वर पते और टोकन के साथ:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>फ़ाइल सेव करें और Codex को रीस्टार्ट करें। think4ever टूल्स नए सेशन में लोड हो जाते हैं।</li>
<li>कनेक्शन जाँचें: Codex से अपने think4ever टूल्स की सूची बताने को कहें, या अपना सक्रिय प्रोजेक्ट बताने को।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="Think4Ever में MCP and Tools — Codex पैनल" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">टोकन को कभी अपनी रिपॉजिटरी में कमिट न करें।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">चरण 3: Codex को बिल्ड ब्रीफ़ दें</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Build with Codex चुनें।</strong> UI Designs में <strong>Build UI</strong> पर क्लिक करें। <strong>How do you want to build it?</strong> में <strong>Codex</strong> चुनें। Codex आपके कंप्यूटर पर आपके OpenAI सब्सक्रिप्शन से बनाता है, इसलिए Think4Ever के कोई क्रेडिट खर्च नहीं होते।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="UI Designs में Build with Codex चुनें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>ब्रीफ़ कॉपी करें।</strong> Codex पैनल एक बार वाले कनेक्शन का सार देता है (<strong>Open the connection guide</strong> के लिंक के साथ) और प्रोजेक्ट-विशिष्ट बिल्ड ब्रीफ़ दिखाता है। <strong>Copy the brief</strong> पर क्लिक करें। ब्रीफ़ में आपके प्रोजेक्ट और कॉन्सेप्ट का नाम होता है, और वह Codex से कहता है कि कोड लिखने से पहले सक्रिय कॉन्सेप्ट, तकनीकी आवश्यकताएँ, हर कॉन्सेप्ट ब्लॉक और हर UI डिज़ाइन लोड करे। जब भी प्रोजेक्ट बदलें या कॉन्सेप्ट दोबारा बनाएँ, इसे फिर से कॉपी करें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Codex पैनल से बिल्ड ब्रीफ़ कॉपी करें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>खाली प्रोजेक्ट फ़ोल्डर खोलें।</strong> Codex में एक खाली फ़ोल्डर बनाएँ या चुनें और उसे प्रोजेक्ट रूट के रूप में खोलें। Codex एप्लिकेशन और उसके प्रोजेक्ट निर्देश वहीं लिखता है।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Codex में खाली प्रोजेक्ट फ़ोल्डर खोलें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>ब्रीफ़ पेस्ट करें और भेजें।</strong> नया टास्क शुरू करें, पूरा ब्रीफ़ पेस्ट करें और भेज दें। Codex कोई फ़ाइल बनाए उससे पहले उसे Think4Ever से डिज़ाइन लोड करने दें। ब्रीफ़ Codex से यह भी कहता है कि स्पेक अस्पष्ट होने पर अंदाज़ा लगाने के बजाय पूछे, और बिल्ड पूरा बताने से पहले अपने कोड को Think4Ever की हार्डनिंग चेकलिस्ट से जाँचे।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="ब्रीफ़ पेस्ट करके Codex को भेजें" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">चरण 4: ऐप बनाएँ और सत्यापित करें</h2>

<p>Codex एप्लिकेशन का ढाँचा बनाता है, डिपेंडेंसी इंस्टॉल करता है, अपनी जाँचें चलाता है और नतीजे की तुलना Think4Ever डिज़ाइन से करता है। हर कमांड को तभी मंज़ूरी दें जब वह आपके प्रोजेक्ट और एनवायरनमेंट के अनुकूल हो।</p>

<p class="mt-4">पूरा होने पर जाँचें कि:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>टेक स्टैक Think4Ever की तकनीकी आवश्यकताओं से मेल खाता है</li>
<li>Think4Ever की हर ज़रूरी स्क्रीन का एक रूट या ऐप स्टेट है</li>
<li>भूमिकाएँ, अनुमतियाँ, वैलिडेशन, त्रुटि स्थितियाँ और बिज़नेस रूल कोड में लागू हैं</li>
<li>लेआउट, फ़ॉर्म, नेविगेशन और रिस्पॉन्सिव व्यवहार UI डिज़ाइन से मेल खाते हैं</li>
<li>टेस्ट और प्रोडक्शन बिल्ड पास होते हैं, और ऐप साफ़ चेकआउट से शुरू होता है</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">उपयोगी फ़ॉलो-अप प्रॉम्प्ट</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"Compare the current app with every Think UI design and list the remaining differences before changing code."</em></li>
<li><em>"Run the tests and production build, fix failures, then summarize the commands and results."</em></li>
<li><em>"Reload the Think role definitions and check every route for missing permission enforcement."</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">समस्या निवारण</h2>

<p class="mt-4"><strong>Codex को think4ever टूल्स नहीं दिखते।</strong> <code>config.toml</code> बदलने के बाद Codex को रीस्टार्ट करें। अगर ब्रिज शुरू नहीं होता, तो जाँचें कि Node.js और npx इंस्टॉल हैं।</p>

<p class="mt-4"><strong>ऑथेंटिकेशन त्रुटियाँ।</strong> Think4Ever में नया टोकन बनाएँ, <code>config.toml</code> में पुराने की जगह उसे डालें और Codex को रीस्टार्ट करें। जो भी टोकन उजागर हुआ हो, उसे रद्द करें।</p>

<p class="mt-4"><strong>Codex गलत डिज़ाइन खोलता है।</strong> नया बिल्ड ब्रीफ़ कॉपी करें और उसके प्रोजेक्ट और कॉन्सेप्ट ID जाँचें।</p>

<p class="mt-4"><strong>ऐप डिज़ाइन से भटक जाता है।</strong> Codex से कहें कि और कोड बदलने से पहले संबंधित Think4Ever स्क्रीन और बिज़नेस रूल दोबारा लोड करे।</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">संदर्भ</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/hi/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">कैसे करें: Think में डिज़ाइन करें, Claude में कोड करें</a>, वही वर्कफ़्लो Claude Code के साथ</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAI Codex MCP डॉक्यूमेंटेशन</a></li>
</ul>
</section>

</div>
