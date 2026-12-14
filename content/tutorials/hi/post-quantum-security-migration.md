---
title: 'NSA की सलाह: राष्ट्रीय सुरक्षा सिस्टम की रक्षा के लिए तुरंत पोस्ट-क्वांटम क्रिप्टोग्राफ़ी अपनाएँ'
seoTitle: 'पोस्ट-क्वांटम सुरक्षा माइग्रेशन: NSA PQC सलाह पर अमल करें'
date: '2026-12-07'
description: 'अपने कोड में वह क्रिप्टोग्राफ़ी खोजें जिसे क्वांटम कंप्यूटर तोड़ देता है, देखें कि क्या और कब तक बदलना है, और बदला हुआ कोड मूल कोड के बगल में पाएँ।'
author: 'Sunil'
category: 'सुरक्षा'
readTime: '8 मिनट का पठन'
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">स्रोत: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSA press release: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA, नेशनल सिक्योरिटी सिस्टम (NSS) के मालिकों, संचालकों और वेंडरों को सलाह देती है कि वे पोस्ट-क्वांटम क्रिप्टोग्राफ़ी (PQC) की ओर बदलाव को तुरंत तेज़ करें। आधुनिकीकरण में देरी संवेदनशील जानकारी को जोखिम में डालती है, लागत बढ़ाती है और महत्वपूर्ण मिशन सिस्टम में बाधा पैदा करती है।</p>
<p class="mt-4">Frontier SI कंपनियों ने अमेरिकी सरकार के साथ मिलकर हाल की उन खोजों का ज़िम्मेदारी से खुलासा किया है जो वर्तमान में उपयोग हो रहे कुछ क्रिप्टोग्राफ़िक सिस्टम की सुरक्षा को प्रभावित करती हैं। यह खतरा, क्वांटम कंप्यूटिंग को लेकर पहले से मौजूद चिंताओं के साथ मिलकर, संवेदनशील जानकारी की रक्षा करने वाले क्रिप्टोग्राफ़िक सिस्टम के लिए एक बड़ा खतरा है। NSS, महत्वपूर्ण बुनियादी ढाँचा और आधुनिक तकनीक का लगभग हर पहलू सुरक्षित संचार और भरोसेमंद सिस्टम के लिए क्रिप्टोग्राफ़ी पर निर्भर है। विरोधी पक्ष अभी से एन्क्रिप्टेड जानकारी इकट्ठा कर रहे हैं ताकि क्षमता उपलब्ध होते ही उसे डिक्रिप्ट कर सकें।</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">ऊपर का पाठ NSA की प्रेस विज्ञप्ति से उद्धृत है। Think4Ever का NSA से कोई संबंध नहीं है और NSA ने इसका समर्थन नहीं किया है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever में पोस्ट-क्वांटम सुरक्षा माइग्रेशन</h2>

<p class="mt-4">अपने कोड में वह क्रिप्टोग्राफ़ी खोजें जिसे क्वांटम कंप्यूटर तोड़ देता है, देखें कि क्या और कब तक बदलना है, और हर बदलाव की वजह के साथ बदला हुआ कोड मूल कोड के बगल में पाएँ।</p>

<p class="mt-4">RSA, Diffie-Hellman और हर इलिप्टिक-कर्व एल्गोरिदम को, किसी भी कुंजी आकार पर, एक बड़ा क्वांटम कंप्यूटर तोड़ सकता है। आज रिकॉर्ड किया गया ट्रैफ़िक और फ़ाइलें बाद में डिक्रिप्ट की जा सकती हैं, और हस्ताक्षर बाद में जाली बनाए जा सकते हैं। इनकी जगह लेने वाले मानक प्रकाशित हो चुके हैं (कुंजी विनिमय के लिए ML-KEM, हस्ताक्षरों के लिए ML-DSA और SLH-DSA), और NIST ने तारीखें तय कर दी हैं: क्लासिकल एल्गोरिदम 2030 के बाद अप्रचलित घोषित होंगे और 2035 के बाद अनुमत नहीं होंगे।</p>

<p class="mt-4">माइग्रेशन किसी कोडबेस और उसकी सेटिंग को पढ़कर चार सवालों के जवाब देता है:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>क्रिप्टोग्राफ़ी कहाँ इस्तेमाल हुई है, फ़ाइल और पंक्ति के साथ?</li>
<li>उसमें से किसे क्वांटम कंप्यूटर तोड़ देता है, और क्या आज ही कमज़ोर है?</li>
<li>आपके पास मौजूद भाषा और लाइब्रेरी में हर उपयोग की जगह क्या आएगा?</li>
<li>बदलाव के बाद कोड कैसा दिखता है?</li>
</ul>

<p class="mt-4">यह तीन चरणों में काम करता है। एक स्कैन हर संदर्भ की सूची बनाता है; वही कोड हमेशा वही सूची देता है। फिर रिव्यूअर एजेंट निष्कर्षों के आसपास का कोड पढ़ते हैं और वह लिखते हैं जो सूची नहीं दिखा सकती: हर कुंजी किसकी रक्षा करती है, दूसरी तरफ़ कौन है, और क्या अब फ़िट नहीं बैठेगा। अंत में, आपके अनुरोध पर, कन्वर्ज़न एजेंट कोड बदलते हैं। <strong>जब तक आप न कहें, आपके वर्कस्पेस को छुआ नहीं जाता।</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 1: इसे चालू करें</h2>

<p class="mt-4">माइग्रेशन एक वैकल्पिक क्षमता है और चालू करने तक बंद रहता है। प्रोजेक्ट सूची खोलें, <strong>API Keys &amp; Usage</strong> पर जाएँ और कार्ड <strong>Additional capabilities</strong> खोजें। <strong>Post-Quantum Security Migration</strong> को चालू करें। सेटिंग तुरंत सेव हो जाती है और आपके अकाउंट की होती है।</p>

<p class="mt-4">इसी क्षण से माइग्रेशन दो जगह दिखता है: प्रोजेक्ट बनाते समय एक रास्ते के रूप में, और हर प्रोजेक्ट के भीतर <strong>MCP &amp; Tools → Quality → Migration Assessment</strong> के तहत।</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Additional capabilities कार्ड, जिसमें Post-Quantum Security Migration चालू है" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 2: नए प्रोजेक्ट से शुरू करें</h2>

<p class="mt-4">एक प्रोजेक्ट बनाएँ। स्टार्ट स्क्रीन पूछती है कि आप क्या करना चाहते हैं; <strong>Migration assessment</strong> चुनें। कार्ड उन माइग्रेशन के नाम बताता है जो आपने चालू किए हैं।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Migration assessment रास्ते वाली नए प्रोजेक्ट की स्टार्ट स्क्रीन" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">फिर बताएँ कि कोड कहाँ से आता है: GitHub रिपॉजिटरी, ZIP फ़ाइल, या आपका अपना वर्शन कंट्रोल। GitHub के लिए पता और ब्रांच पेस्ट करें और बटन दबाएँ।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="GitHub पते और ब्रांच के साथ कोड स्रोत चरण" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">आपसे और कुछ नहीं चाहिए। कोड इम्पोर्ट होता है, प्रोजेक्ट उसे पढ़कर अपना ब्लूप्रिंट बनाता है, और फिर माइग्रेशन असेसमेंट डिफ़ॉल्ट विकल्पों के साथ अपने आप शुरू हो जाता है। स्कैन पूरा होने पर विंडो खुलती है और रिव्यूअर के काम करते-करते भरती जाती है।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="इम्पोर्ट के बाद अपने आप शुरू हुआ माइग्रेशन असेसमेंट" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 3: या पहले से मौजूद प्रोजेक्ट में शुरू करें</h2>

<p class="mt-4">जिस प्रोजेक्ट में पहले से कोड है, उसमें <strong>MCP &amp; Tools</strong> खोलें और <strong>Quality</strong> समूह में <strong>Migration Assessment</strong> चुनें।</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="MCP and Tools के Quality समूह में Migration Assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">पहली बार चलाने से पहले विंडो दो बातें पूछती है। <strong>Policy</strong> वह नियम-समूह है जिसके विरुद्ध कोड जाँचा जाता है। प्राधिकरण आपस में एकमत नहीं हैं, इसलिए आप एक चुनते हैं:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (डिफ़ॉल्ट): ML-KEM-768 और ML-DSA-65, हाइब्रिड कुंजी विनिमय, AES-128 और SHA-256 स्वीकार्य रहते हैं।</li>
<li><strong>CNSA 2.0</strong>, संयुक्त राज्य के राष्ट्रीय सुरक्षा सिस्टम के लिए: सिर्फ़ ML-KEM-1024 और ML-DSA-87, AES-256, SHA-384।</li>
<li><strong>यूरोपीय प्रोफ़ाइल</strong>: पोस्ट-क्वांटम एल्गोरिदम हमेशा एक क्लासिकल एल्गोरिदम के साथ इस्तेमाल होता है।</li>
</ul>

<p class="mt-4">दूसरी बात है <strong>डेटा को कितने समय तक गुप्त रहना है</strong>, जिसे कोड से नहीं पढ़ा जा सकता। अगर डेटा दस साल बाद भी संवेदनशील है, तो आज रिकॉर्ड किया गया ट्रैफ़िक मुख्य जोखिम है और कुंजी विनिमय पहले आता है। अगर आपको पता नहीं है, तो डिफ़ॉल्ट रहने दें।</p>

<p class="mt-4"><strong>Start the assessment</strong> दबाएँ। इसमें कुछ मिनट लगते हैं और आपके कोड में कुछ नहीं बदलता।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="पहली बार चलाने से पहले की विंडो, दो विकल्पों और स्टार्ट बटन के साथ" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 4: नतीजा पढ़ें</h2>

<p class="mt-4">बायाँ हिस्सा निर्णय है। संख्या 0 से 100 के बीच की तैयारी है और अक्षर ग्रेड है; उनके बगल में अनुमानित प्रयास और वे विकल्प हैं जिनके साथ रन किया गया। रंगीन टाइल मिली हर चीज़ को इस आधार पर छाँटती हैं कि वह कैसे आगे बढ़ती है, हल्की से भारी तक:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> मानक पोस्ट-क्वांटम या हाइब्रिड एल्गोरिदम, और वे रनटाइम जिनमें ये पहले से हैं।</li>
<li><strong>Not affected:</strong> सिमेट्रिक सिफ़र और हैश। इन्हें इसलिए सूचीबद्ध किया जाता है कि इन्वेंटरी पूरी रहे, और ये तैयारी में नहीं गिने जाते।</li>
<li><strong>Tests &amp; docs:</strong> टेस्ट, उदाहरण और दस्तावेज़। प्रोडक्ट कोड से अलग रखे जाते हैं।</li>
<li><strong>Waits:</strong> सार्वजनिक वेब सर्टिफ़िकेट, जिन प्रोटोकॉल का मानक अभी पूरा नहीं है, हार्डवेयर, तीसरे पक्ष का कोड। खोजे और सूचीबद्ध किए जाते हैं, बदले नहीं जाते।</li>
<li><strong>Settings:</strong> कर्व की तय सूची, TLS वर्शन की सीमा। एक पंक्ति बदलती है या हट जाती है।</li>
<li><strong>Upgrade:</strong> रनटाइम या लाइब्रेरी की कोई नई रिलीज़ में पहले से पोस्ट-क्वांटम सपोर्ट है।</li>
<li><strong>Replace:</strong> जिन हस्ताक्षरों और कुंजी समझौतों का मानक विकल्प मौजूद है।</li>
<li><strong>Weak today:</strong> पुराने प्रोटोकॉल वर्शन, टूटे हुए हैश, छोटी कुंजियाँ, कोड के साथ रखी कुंजियाँ। क्वांटम कंप्यूटर का जो भी हो, ये पहले आते हैं।</li>
<li><strong>Redesign:</strong> पब्लिक-की एन्क्रिप्शन और की रैपिंग। इनका कोई सीधा विकल्प नहीं है; डिज़ाइन बदलता है।</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="पूरा हुआ असेसमेंट, बाईं ओर निर्णय और दाईं ओर मॉड्यूल के साथ" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 5: एक ही निष्कर्षों के तीन दृश्य</h2>

<p class="mt-4"><strong>Quantum status</strong> दिखाता है कि जो मिला उसका कितना हिस्सा क्वांटम कंप्यूटर तोड़ देता है, कितना आज ही कमज़ोर है और कितना पहले से सुरक्षित है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Quantum status कार्ड" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> उन्हीं निष्कर्षों को उद्देश्य के अनुसार छाँटता है: कनेक्शन, संग्रहीत डेटा, हस्ताक्षर, टोकन, कुंजियाँ और सर्टिफ़िकेट, लाइब्रेरी।</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="What it protects कार्ड" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> उन्हें चुनी हुई पॉलिसी के कैलेंडर पर रखता है। कुंजी विनिमय और एन्क्रिप्शन पहले आते हैं, क्योंकि आज जो रिकॉर्ड हुआ वह बाद में डिक्रिप्ट हो सकता है; हस्ताक्षर उनके बाद; जिनका अभी कोई मानक नहीं है वे अंत में। इन कार्ड की किसी भी पंक्ति पर क्लिक करें और दाईं ओर की सूची सिर्फ़ मेल खाते निष्कर्ष दिखाती है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: चुनी हुई पॉलिसी की तारीखों के विरुद्ध निष्कर्ष" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 6: लाइब्रेरी, योजना और आकार</h2>

<p class="mt-4"><strong>Libraries and tools</strong> मिली हर क्रिप्टो लाइब्रेरी, रनटाइम और सर्वर का नाम बताता है और यह भी कि उसे पोस्ट-क्वांटम सपोर्ट क्या देता है: अक्सर एक वर्शन नंबर।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="लाइब्रेरी और टूल्स, हर एक के साथ कि वह क्या बनेगा" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> काम को क्रम में रखता है: जो आज कमज़ोर है उसे हटाएँ, अपग्रेड करें और सेटिंग मुक्त करें, कुंजी विनिमय और हस्ताक्षर बदलें, पब्लिक-की एन्क्रिप्शन का पुनर्डिज़ाइन करें, टेस्ट और दस्तावेज़ साथ लाएँ। आखिरी चरण, सर्टिफ़िकेट, हार्डवेयर और सप्लायर, कोड के बाहर तय होता है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="What it protects और What comes when कार्ड" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">पोस्ट-क्वांटम कुंजियाँ और हस्ताक्षर उन चीज़ों से काफ़ी बड़े होते हैं जिनकी जगह वे लेते हैं। <strong>How much larger keys and signatures become</strong> तालिका संख्याएँ देती है, ताकि डेटाबेस कॉलम, टोकन और बफ़र की उनके विरुद्ध जाँच की जा सके।</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="पॉलिसी की तारीखों वाला What comes when कार्ड" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 7: मॉड्यूल और निष्कर्ष</h2>

<p class="mt-4">दाईं ओर कोडबेस के मॉड्यूल सूचीबद्ध हैं, सबसे कठिन पहले। रिव्यूअर के नोट पढ़ने के लिए कोई एक खोलें: मॉड्यूल क्रिप्टोग्राफ़ी के साथ क्या करता है, कोड में मिले जोखिम फ़ाइल और पंक्ति के साथ, और काम का क्रम।</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="खुला हुआ मॉड्यूल: फ़ाइल और पंक्ति के साथ जोखिम, और क्या करना है" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What was found</strong> टैब पूरी इन्वेंटरी है। हर प्रविष्टि दिखाती है कि वह क्या है, क्या बनेगी, कितनी बार आती है और कहाँ। नाम से खोजें, समूह या मॉड्यूल से फ़िल्टर करें, या तीन दृश्यों में से किसी से यहाँ आएँ।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, कैलेंडर की एक पंक्ति तक फ़िल्टर किया हुआ" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 8: कोड बदलें</h2>

<p class="mt-4">निर्णय के नीचे <strong>Convert the code</strong> बटन है। कन्वर्ज़न पहले वह तय करता है जिस पर एक से ज़्यादा फ़ाइलें निर्भर हैं, उदाहरण के लिए नया की फ़ॉर्मैट और उसे कौन-सी फ़ाइल परिभाषित करती है। फिर हर फ़ाइल के लिए एक एजेंट बदलाव करता है, और आखिरी पास जाँचता है कि बदली हुई फ़ाइलें अब भी आपस में फ़िट बैठती हैं।</p>

<p class="mt-4"><strong>Converted code</strong> टैब नतीजा दिखाता है। सबसे ऊपर पूरे प्रोजेक्ट के लिए लिए गए फ़ैसले हैं। बाईं ओर फ़ाइलें हैं; दाईं ओर मूल और बदला हुआ संस्करण अगल-बगल।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: पूरे प्रोजेक्ट के फ़ैसले, फ़ाइलें और तुलना" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="मूल और बदला हुआ कोड अगल-बगल" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">तुलना के ऊपर हर बदलाव उसकी वजह के साथ सूचीबद्ध है, और रिव्यू नोट बताते हैं कि क्या किसी व्यक्ति के लिए छोड़ा गया और क्यों।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="हर बदलाव उसकी वजह के साथ, और रिव्यू नोट" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">अब तक आपका वर्कस्पेस नहीं बदला है। किसी भी संस्करण को ZIP के रूप में डाउनलोड करें, या बदली हुई फ़ाइलें वर्कस्पेस में रखने के लिए <strong>Use the converted code</strong> दबाएँ। <strong>Put the original back</strong> उसे पलट देता है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 9: इसे अपने साथ ले जाएँ</h2>

<p class="mt-4">हेडर में <strong>PDF</strong> बटन पूरा असेसमेंट रिपोर्ट के रूप में देता है। योजना के नीचे <strong>Take the inventory with you</strong> दो फ़ाइलें देता है: CycloneDX फ़ॉर्मैट में क्रिप्टोग्राफ़ी बिल ऑफ़ मटीरियल्स, जिसमें हर प्रविष्टि के लिए फ़ाइल और पंक्ति है, और वही इन्वेंटरी स्प्रेडशीट के रूप में।</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="लाइब्रेरी और टूल्स तालिका, टोकन और रनटाइम पंक्तियाँ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">कोड को किसी और पॉलिसी के विरुद्ध जाँचने के लिए, <strong>Assess again with other choices</strong> के तहत उसे चुनें और <strong>Run again</strong> दबाएँ। पहले के असेसमेंट नीचे सूची में बने रहते हैं।</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="लाइब्रेरी और टूल्स तालिका, शुरुआती पंक्तियाँ" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">यह क्या कवर करता है और क्या आपके ज़िम्मे छोड़ता है</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>यह प्रोजेक्ट में सोर्स कोड और सेटिंग पढ़ता है। यह बंद तीसरे पक्ष के प्रोडक्ट, हार्डवेयर मॉड्यूल या लाइव नेटवर्क ट्रैफ़िक के भीतर नहीं देखता।</li>
<li>सार्वजनिक वेब सर्टिफ़िकेट फ़िलहाल क्लासिकल रहते हैं: कोई सार्वजनिक सर्टिफ़िकेट अथॉरिटी वेब सर्वर के लिए पोस्ट-क्वांटम सर्टिफ़िकेट जारी नहीं करती। आपकी अपनी अथॉरिटी के सर्टिफ़िकेट आगे बढ़ सकते हैं।</li>
<li>SAML, WebAuthn, DNSSEC और Kerberos का कोई पूरा पोस्ट-क्वांटम मानक नहीं है। ये खोजे और सूचीबद्ध किए जाते हैं, बदले नहीं जाते।</li>
<li>जहाँ किसी भाषा या लाइब्रेरी में पोस्ट-क्वांटम सपोर्ट रिलीज़ नहीं हुआ है, वहाँ नतीजा एक नोट होता है, बदलाव नहीं।</li>
<li>जब किसी विनिमय का दूसरा पक्ष प्रोजेक्ट में नहीं है (कोई पार्टनर, दूसरी टीम, कोई डिवाइस), तब कोड वैसा ही रहता है और एक नोट बताता है कि किसे पहले आगे बढ़ना है।</li>
<li>बदले हुए कोड की समीक्षा वैसे ही करें जैसे किसी भी बदलाव की लाइव होने से पहले करते हैं, रिव्यू नोट से शुरू करके।</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">क्या जाँचा जाता है</h2>

<p class="mt-4">दस समूहों में चौंसठ जाँचें:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>कोड में पब्लिक-की एल्गोरिदम:</strong> RSA, Diffie-Hellman, इलिप्टिक कर्व; कर्व और कुंजी का आकार; हर उपयोग किसलिए है।</li>
<li><strong>सिमेट्रिक सिफ़र, हैश, रैंडमनेस:</strong> कमज़ोर सिफ़र और हैश, मोड, कुंजियों के लिए रैंडम स्रोत।</li>
<li><strong>पहले से मौजूद पोस्ट-क्वांटम कोड:</strong> मानक से पहले के Kyber और Dilithium, पैरामीटर सेट, हाइब्रिड कैसे बने हैं।</li>
<li><strong>प्रोटोकॉल और टोकन:</strong> TLS वर्शन और ग्रुप, SSH, VPN, JWT, SAML, ईमेल और फ़ाइल एन्क्रिप्शन।</li>
<li><strong>सेटिंग, इन्फ़्रास्ट्रक्चर, डिपेंडेंसी:</strong> वेब सर्वर, डेटाबेस, मेल सर्वर, क्लाउड कुंजियाँ, कंटेनर, लाइब्रेरी वर्शन।</li>
<li><strong>रिपॉजिटरी में कुंजियाँ और सर्टिफ़िकेट:</strong> की फ़ाइलें, की कमांड, कोड में लिखी कुंजियाँ, की रैपिंग।</li>
<li><strong>एक्सपोज़र और प्राथमिकता:</strong> अभी-रिकॉर्ड-बाद-में-डिक्रिप्ट, बाद-में-जाली, चुनी हुई पॉलिसी की तारीखें।</li>
<li><strong>बदलाव क्या तोड़ेगा:</strong> फ़ील्ड और बफ़र के आकार, कुकी में टोकन, संग्रहीत डेटा, दूसरे पक्ष, हार्डवेयर।</li>
<li><strong>फिर से बदलने की क्षमता:</strong> एल्गोरिदम के नाम एक जगह पर, डेटा के साथ संग्रहीत एल्गोरिदम चिह्न।</li>
<li><strong>रास्ते में मिली पुरानी कमज़ोरियाँ:</strong> छोटी कुंजियाँ, पुराना TLS, SHA-1, बिना हस्ताक्षर वाले टोकन।</li>
</ul>

<p class="mt-8 text-gray-600"><strong>अपना कोड जाँचने के लिए तैयार हैं?</strong> <a href="/hi/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> पर मुफ़्त शुरू करें, <strong>Post-Quantum Security Migration</strong> चालू करें, और अपना पहला असेसमेंट चलाएँ।</p>
</section>
