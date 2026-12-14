---
unlisted: true
title: 'कैसे करें: अपना Emergent ऐप Think4Ever पर ले जाएँ और Production Hardening रिपोर्ट बनाएँ'
seoTitle: "Emergent ऐप Think4Ever पर ले जाएँ: Production Hardening"
date: '2026-12-09'
description: "Emergent से बना ऐप Think4Ever पर लाएँ। अपना MongoDB डेटाबेस जोड़ें, HTTPS के साथ पब्लिश करें, फिर असली यूज़र आने से पहले Production Hardening समीक्षा चलाएँ।"
author: 'Sunil'
category: 'माइग्रेशन'
readTime: '11 मिनट का पठन'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">अवलोकन</h2>

<p class="mt-4">अब आप Emergent से बनाया अपना ऐप Think4Ever पर ला सकते हैं। यह अपने सर्वर और MongoDB डेटाबेस वाला एक वेब ऐप है। <strong>आप कोड लाते हैं, अपने डेटाबेस का पता देते हैं और Publish दबाते हैं।</strong> करीब एक मिनट बाद ऐप अपने पते पर ऑनलाइन होता है, उसके पेज और सर्वर साथ-साथ, और उसके बाद आप उसे यहीं बदलते हैं।</p>

<p class="mt-4">यह गाइड एक उदाहरण का अनुसरण करती है: एक टीम का टास्क बोर्ड।</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>आपको क्या चाहिए:</strong> GitHub रिपॉजिटरी में आपके ऐप का कोड (Emergent उसे वहीं सहेजता है), और आपका अपना MongoDB डेटाबेस। MongoDB Atlas का मुफ़्त वाला काफ़ी है।</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever खुद क्या करता है</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>पहचानता है कि ऐप Emergent से बना था, अपने वेब हिस्से और सर्वर हिस्से के साथ।</li>
<li>पता लगाता है कि सर्वर हिस्सा असल में कौन-से पैकेज इस्तेमाल करता है, और उन्हें इंस्टॉल करता है।</li>
<li>सर्वर हिस्से को पेजों के उसी पते पर चलाता है, जैसे वह Emergent में चलता था।</li>
<li>डेटाबेस का नाम चुनता है, और वह सीक्रेट बनाता है जिससे ऐप अपने साइन-इन पर हस्ताक्षर करता है।</li>
<li>कुछ भी बनाने से पहले आपके डेटाबेस का पता जाँचता है।</li>
<li>ऐप बनाता है, उसे HTTPS वाला पता देता है और ऑनलाइन करता है।</li>
<li>पब्लिश किए ऐप से पूछता है कि उसका सर्वर हिस्सा चालू हुआ या नहीं और डेटाबेस जवाब देता है या नहीं, और आपको बताता है।</li>
</ul>

<p class="mt-4">शुरू करने से पहले <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> पर Think4Ever के लिए साइन अप करें।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">क्या साथ जाता है, और क्या पीछे रहता है</h2>

<p class="mt-4">आपके ऐप के कुछ हिस्से कोड के साथ आ जाते हैं। कुछ Emergent में ही रहते हैं, और आप उनकी जगह अपना कुछ लगाते हैं।</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>आपके ऐप का हिस्सा</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>माइग्रेशन के बाद</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ऐप का कोड, वेब हिस्सा और सर्वर हिस्सा</td>
<td class="py-3 px-4 text-gray-800">आपके Think4Ever प्रोजेक्ट में। अब से आप उसे यहीं बदलते हैं।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">डेटाबेस</td>
<td class="py-3 px-4 text-gray-800">आपका अपना MongoDB डेटाबेस। ऐप को जो चाहिए वह वहाँ खुद तैयार कर लेता है।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent में मौजूद रिकॉर्ड और अपलोड की गई फ़ाइलें</td>
<td class="py-3 px-4 text-gray-800">वे वहीं रहती हैं: Emergent अपने डेटाबेस तक बाहर से पहुँचने नहीं देता। नया डेटाबेस खाली शुरू होता है।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent की AI की</td>
<td class="py-3 px-4 text-gray-800">वह सिर्फ़ Emergent के भीतर काम करती है। आप उस AI सेवा की अपनी की डालते हैं जिसे आपका ऐप इस्तेमाल करता है; विंडो बताती है कि कौन-सी।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent के अपने पेज से साइन-इन</td>
<td class="py-3 px-4 text-gray-800">वह पेज Emergent का है और साथ नहीं जाता। यहाँ के एजेंट से अपना साइन-इन जोड़ने को कहें।</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 1: कोड Emergent से निकालें</h2>

<p class="mt-4">Emergent पूरा प्रोजेक्ट GitHub के ज़रिए सौंपता है। यह आप एक बार करते हैं।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Emergent में अपना प्रोजेक्ट खोलें। संदेश बॉक्स के नीचे बाईं ओर <strong>+</strong> बटन दबाएँ और <strong>Save to GitHub</strong> चुनें।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Emergent में Save to GitHub वाला + मेन्यू" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Emergent को अपना GitHub अकाउंट इस्तेमाल करने दें, रिपॉजिटरी चुनें या बनाएँ, और <strong>Save</strong> दबाएँ।</li>
</ol>

<p class="mt-4">रिपॉजिटरी अब आपके GitHub अकाउंट में है। चरण 3 में आपको उसका पता चाहिए। अगर आप फ़ाइल पसंद करते हैं, तो GitHub पर रिपॉजिटरी खोलें और <strong>Code</strong>, फिर <strong>Download ZIP</strong> चुनें।</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> Emergent के पेड प्लान का हिस्सा है। मुफ़्त प्लान पर Emergent फ़ाइलें दिखाता है पर सौंपता नहीं।</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 2: डेटाबेस लें</h2>

<p class="mt-4">Emergent के भीतर आपके ऐप का डेटाबेस Emergent सँभालता है। यहाँ ऐप ऐसे MongoDB डेटाबेस का इस्तेमाल करता है जो आपका अपना है। अगर आपके पास पहले से एक है, तो उसकी कनेक्शन स्ट्रिंग लें और चरण 3 पर जाएँ। नहीं है, तो मुफ़्त वाला कुछ मिनट में बन जाता है:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> पर अकाउंट और क्लस्टर बनाएँ, और <strong>Free</strong> चुनें। MongoDB Atlas आपके लिए एक डेटाबेस यूज़र बनाता है और उसका पासवर्ड एक बार दिखाता है: उसे सँभालकर रखें।</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Network Access</strong> खोलें, <strong>Add IP Address</strong> दबाएँ, <code>0.0.0.0/0</code> डालें और <strong>Confirm</strong> दबाएँ। आपका ऐप ऐसे होस्ट पर चलता है जिसके कोई तय पते नहीं हैं, इसलिए डेटाबेस को हर जगह से कनेक्शन स्वीकार करने होंगे; उसकी सुरक्षा यूज़र नाम और पासवर्ड करते हैं।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="MongoDB Atlas में 0.0.0.0/0 के साथ Add IP Access List Entry" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>अपना क्लस्टर खोलें, <strong>Connect</strong> दबाएँ, <strong>Drivers</strong> चुनें और कनेक्शन स्ट्रिंग कॉपी करें। <code>&lt;db_password&gt;</code> की जगह डेटाबेस यूज़र का पासवर्ड डालें।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Drivers कनेक्शन स्ट्रिंग से क्लस्टर से कनेक्ट करना" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 3: कोड Think4Ever में लाएँ</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever में <strong>Create New Project</strong> दबाएँ। पहली स्क्रीन पर <strong>Analyze existing code</strong> चुनें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Analyze existing code चुनें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>चुनें कि कोड कहाँ से आता है: <strong>Public GitHub URL</strong>, निजी के लिए <strong>Connect a repository</strong>, या <strong>Upload a ZIP</strong>।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="चुनें कि कोड कहाँ से आता है" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>रिपॉजिटरी का पता पेस्ट करें, या ZIP चुनें, और <strong>Import</strong> दबाएँ। इम्पोर्ट में कुछ सेकंड लगते हैं।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="अपना प्रोजेक्ट ZIP के रूप में अपलोड करें" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 4: पब्लिश करें</h2>

<p class="mt-4">कोड आ जाने पर <strong>Publish App</strong> विंडो अपने आप खुलती है। पहली पंक्ति बताती है कि उसे क्या मिला: Python सर्वर वाला एक React ऐप, Emergent से बना, MongoDB के साथ। उसके नीचे विंडो बताती है कि क्या साथ नहीं आता। वह एक ही चीज़ माँगती है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="कनेक्शन स्ट्रिंग डालने से पहले Publish App विंडो" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>पता चुनें। एक नाम पहले से भरा है; चाहें तो बदलें। फ़ील्ड के नीचे की पंक्ति तुरंत बताती है कि पता खाली है या नहीं।</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>चरण 2 की कनेक्शन स्ट्रिंग को <strong>MongoDB connection string</strong> में पेस्ट करें। वह सीधे उस जगह जाती है जहाँ आपका ऐप चलता है; Think4Ever उसे नहीं रखता।</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Publish</strong> दबाएँ।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="कनेक्शन स्ट्रिंग डली हुई Publish App विंडो" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">कुछ भी बनने से पहले कनेक्शन स्ट्रिंग देखी जाती है। अगर उसमें पासवर्ड का प्लेसहोल्डर बचा है, या वह वही पता है जो Emergent अपनी मशीन के भीतर इस्तेमाल करता था, तो विंडो तुरंत बता देती है और कुछ पब्लिश नहीं होता।</p>

<p class="mt-4">विंडो हर चरण दिखाती है। इसमें करीब एक मिनट लगता है। आप विंडो बंद कर सकते हैं; पब्लिशिंग चलती रहती है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="पब्लिशिंग की प्रगति: तैयारी, पढ़ना, भेजना, बनाना, ऑनलाइन" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 5: आपका ऐप ऑनलाइन है</h2>

<p class="mt-4">विंडो पता दिखाती है। उसके नीचे Think4Ever बताता है कि पब्लिश किए ऐप से पूछने पर उसे क्या मिला: सर्वर हिस्सा जवाब देता है, और उसका डेटाबेस भी।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="ऐप ऑनलाइन है और उसका सर्वर व डेटाबेस जवाब देते हैं" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">अगर डेटाबेस जवाब नहीं देता, तो वही जगह बताती है कि क्यों और क्या बदलना है, अक्सर <strong>Network Access</strong> के तहत चरण 2 का नियम, या कनेक्शन स्ट्रिंग का पासवर्ड।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="अपने नए पते पर टास्क बोर्ड" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">ऐप अपने नए पते पर।</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 6: ऐप बदलें</h2>

<p class="mt-4"><strong>Dev Mode</strong> बटन दबाएँ। आपके ऐप की फ़ाइलें दाईं ओर हैं, डेवलपर एजेंट के साथ चैट बाईं ओर है, और पेज का ऊपरी हिस्सा दिखाता है कि ऐप कहाँ ऑनलाइन है।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="डेवलपर एजेंट की चैट और ऐप की फ़ाइलों के साथ Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">बदलाव अपने शब्दों में माँगें, जैसे Emergent में माँगते थे। एक ही संदेश में बदलाव बताएँ और यह भी कि उसे ऑनलाइन चाहते हैं:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>टास्क में प्राथमिकता जोड़ें: Low, Normal या High। टास्क जोड़ते समय उसे चुनें (डिफ़ॉल्ट रूप से Normal), टास्क के साथ सहेजें और सूची में मालिक के बगल में दिखाएँ। फिर लाइव ऐप अपडेट करें।</p>
</blockquote>

<p class="mt-4">एजेंट पहले दिखाता है कि वह क्या करने जा रहा है। <strong>जब तक आप Confirm &amp; Apply नहीं दबाते, कुछ नहीं बदलता।</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="एजेंट की योजना, Confirm & Apply के साथ" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">फिर वह कोड बदलता है और लाइव ऐप अपडेट करता है। इस बदलाव ने ऐप के दोनों हिस्सों को छुआ: सर्वर हिस्सा अब हर टास्क के साथ प्राथमिकता रखता है, और वेब हिस्सा उसे माँगता और दिखाता है। इस उदाहरण में इसमें करीब दो मिनट लगे।</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="एजेंट सर्वर हिस्से और वेब हिस्से में किए बदलाव बताता है" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="नए प्राथमिकता फ़ील्ड के साथ टास्क बोर्ड" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">ऐप अपने पते पर, बदलाव के साथ।</figcaption>
</figure>

<p class="mt-4">अगर आप बदलाव माँगते हैं पर उसे ऑनलाइन करने को नहीं कहते, तो एजेंट सिर्फ़ कोड बदलता है। उसे बाद में <strong>Update the app</strong> से ऑनलाइन करें।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 7: ऐप टेस्ट करें</h2>

<p class="mt-4">उसी चैट में पूछें:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>लाइव ऐप टेस्ट करें: शीर्षक "Call the supplier", मालिक "Anna", कोई भी नियत तारीख और प्राथमिकता High के साथ एक टास्क जोड़ें। जाँचें कि वह अपनी प्राथमिकता के साथ सूची में दिखता है, फिर उसे पूरा चिह्नित करें और जाँचें कि वह Done में गिना जाता है।</p>
</blockquote>

<p class="mt-4">टेस्टर एजेंट आपका पब्लिश किया ऐप अपने ब्राउज़र में खोलता है, किसी इंसान की तरह उसमें क्लिक करता है और बताता है कि क्या काम करता है और क्या नहीं। उसे जो समस्या मिलती है वह एक इश्यू के रूप में सहेजी जाती है, जिसे आप डेवलपर एजेंट को दे सकते हैं।</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="टेस्टर एजेंट लाइव ऐप में क्लिक करता है और नतीजा बताता है" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">टेस्टर ऑनलाइन ऐप पर काम करता है, इसलिए टेस्ट माँगने से पहले बदलाव पब्लिश करें।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 8: शुरू करें, रोकें और अपडेट करें</h2>

<p class="mt-4">सब कुछ एक ही विंडो, <strong>Publish App</strong>, में है। Dev Mode में वह <strong>Run</strong> मेन्यू में है; Design Mode में <strong>MCP &amp; Tools</strong> के तहत।</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>आप चाहते हैं</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>यह करें</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ऐप शुरू करना (ऑनलाइन करना)</td>
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong> दबाएँ</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">कोड का बदलाव ऑनलाइन करना</td>
<td class="py-3 px-4 text-gray-800"><strong>Update the app</strong> दबाएँ, या एजेंट से कहें: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ऐप रोकना</td>
<td class="py-3 px-4 text-gray-800"><strong>Take offline</strong> दबाएँ</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">रोकने के बाद फिर शुरू करना</td>
<td class="py-3 px-4 text-gray-800">कनेक्शन स्ट्रिंग फिर पेस्ट करें और <strong>Publish</strong> दबाएँ। पता और डेटाबेस का नाम याद रखे जाते हैं, इसलिए आपके रिकॉर्ड वहीं हैं</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">फ़ाइलों की पिछली स्थिति पर लौटना</td>
<td class="py-3 px-4 text-gray-800"><strong>Versions</strong> दबाएँ और जो चाहिए वह चुनें</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">देखना कि अपडेट पूरा क्यों नहीं हुआ</td>
<td class="py-3 px-4 text-gray-800">विंडो कारण दिखाती है। <strong>Show the build log</strong> पूरा लॉग खोलता है</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">अपना डोमेन इस्तेमाल करना</td>
<td class="py-3 px-4 text-gray-800"><strong>Your own domain</strong> के तहत उसे टाइप करें और <strong>Connect</strong> दबाएँ</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">डेटाबेस या किसी अन्य सेवा की की बदलना</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, फिर <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> पहले पूछता है। पता करीब आधे मिनट में जवाब देना बंद कर देता है। आपका प्रोजेक्ट, आपका कोड और आपके डेटाबेस के रिकॉर्ड छुए नहीं जाते।</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Take the app offline? की पुष्टि" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ऐप को फिर शुरू करने के लिए कनेक्शन स्ट्रिंग पेस्ट करें और <strong>Publish</strong> दबाएँ। Think4Ever कनेक्शन स्ट्रिंग नहीं रखता, इसलिए वह एक बार फिर माँगता है; पता याद रखा जाता है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="ऐप ऑफ़लाइन करने के बाद Publish App" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 9: यहाँ क्या अलग तरह से काम करता है</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>आपके ऐप का सर्वर हिस्सा तभी काम करता है जब वह किसी रिक्वेस्ट का जवाब दे रहा हो। जो जॉब वह अपने टाइमर पर चलाता था, या जो लाइव कनेक्शन वह खुला रखता था, वह यहाँ नहीं चलता; आपके ऐप में ऐसा कुछ हो तो विंडो पब्लिश से पहले बता देती है।</li>
<li>आपका ऐप अपने सर्वर की डिस्क पर जो फ़ाइलें सहेजता है वे यहाँ अस्थायी हैं। जिन अपलोड को बने रहना है उनके लिए स्टोरेज सेवा चाहिए; एजेंट एक जोड़ सकता है।</li>
<li>सर्वर हिस्सा शुरू होते समय जो की पढ़ता है, वह विंडो में अपने अलग फ़ील्ड के रूप में दिखती है। पब्लिश करने से पहले उसे डालें: उसके बिना सर्वर हिस्सा शुरू नहीं हो सकता, और तब विंडो उस की का नाम बताती है।</li>
</ul>

<p class="mt-4">बहुत भारी लाइब्रेरी (मशीन लर्निंग, ब्राउज़र) वाला सर्वर हिस्सा यहाँ चलने के लिए बहुत बड़ा हो सकता है। विंडो आकार के साथ यह बताती है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 10: अपने ऐप को प्रोडक्शन के लिए हार्डन करें</h2>

<p class="mt-4">आपका ऐप ऑनलाइन है और आपने उसे टेस्ट कर लिया है। असली यूज़र को पता देने से पहले जाँचें कि कोड उनके लिए तैयार है या नहीं। Emergent ने आपको जल्दी एक चलता ऐप दिया; Production Hardening बताता है कि उसे सुरक्षित और भरोसेमंद ढंग से चलाने में क्या लगेगा।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Production Hardening क्या करता है</h3>

<p class="mt-4">यह आपके कोड की समीक्षा नौ स्तंभों वाली प्रोडक्शन-रेडीनेस चेकलिस्ट के विरुद्ध करता है: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; और Privacy &amp; Compliance। आपको तीन चीज़ें वापस मिलती हैं:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>एक Production Readiness Score और ग्रेड,</li>
<li>हर जाँच का निर्णय, आपके कोड में मिले प्रमाण के साथ,</li>
<li>फ़िक्स रिक्वेस्ट जिन्हें आप Think4Ever के डेवलपर एजेंट या अपने कोडिंग एजेंट को दे सकते हैं।</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Production Hardening रिपोर्ट: रेडीनेस स्कोर, पहचानी गई तकनीक और Security स्तंभ की पहली जाँचें" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">रिपोर्ट, उसके स्तंभों और जाँचों के बारे में <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening डॉक्यूमेंटेशन</a> में और पढ़ें।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 समीक्षा शुरू करें</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever की ऑनबोर्डिंग स्क्रीन पर <strong>Production Hardening</strong> चुनें।</li>
<li>वही कोड इम्पोर्ट करें जो आपने पहले माइग्रेट किया था: सार्वजनिक GitHub URL पेस्ट करें (आप ब्रांच चुन सकते हैं) या ZIP अपलोड करें। अगर Emergent ने आपके लिए जो रिपॉजिटरी बनाई वह निजी है, तो उसे GitHub से ZIP के रूप में डाउनलोड करें (<strong>Code → Download ZIP</strong>) और वह अपलोड करें। निजी रिपॉजिटरी ZIP के रूप में ही इम्पोर्ट करनी होती हैं।</li>
<li>Think4Ever टेक स्टैक पहचानता है (इस ऐप के लिए, Python सर्वर और MongoDB वाला React वेब हिस्सा) और कोड का विश्लेषण करके उसके बिज़नेस फ़्लो, रोल और अनुमतियाँ, और डेटा ऑब्जेक्ट का नक्शा बनाता है। यह नक्शा तैयार होने पर समीक्षा शुरू होती है।</li>
<li>हर स्तंभ के लिए एक रिव्यूअर एजेंट अपनी जाँचें पूरी करता है, और आप स्तंभ-दर-स्तंभ प्रगति देख सकते हैं। आप विंडो बंद कर सकते हैं; समीक्षा चलती रहती है।</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">रिव्यूअर क्या देखते हैं</h3>

<p class="mt-4">हर रिव्यूअर को कॉन्सेप्ट सारांश, टेक्नोलॉजी प्रोफ़ाइल, वर्कस्पेस फ़ाइल ट्री, और डिपेंडेंसी मैनिफ़ेस्ट, Dockerfile, CI कॉन्फ़िगरेशन, README और एंट्री पॉइंट जैसी मुख्य फ़ाइलें मिलती हैं। वह और फ़ाइलें माँग सकता है, आठ-आठ के अधिकतम तीन दौर तक। <code>.env</code> फ़ाइलों के मान सिर्फ़ वेरिएबल के नामों से बदल दिए जाते हैं, 400 KB से बड़ी फ़ाइलें कभी नहीं पढ़ी जातीं, और पूरी रिपॉजिटरी मॉडल को कभी नहीं भेजी जाती।</p>

<p class="mt-4">समीक्षा सिर्फ़ आपके Think4Ever वर्कस्पेस में कोड की कॉपी पर काम करती है। यह आपके कंप्यूटर या मूल रिपॉजिटरी से कभी नहीं जुड़ती। रन सारांश और हर निर्णय, अपने प्रमाण और सिफ़ारिश के साथ, आपके प्रोजेक्ट के साथ सहेजे जाते हैं।</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>आपके सीक्रेट समीक्षा से बाहर रहते हैं।</strong> आपकी MongoDB कनेक्शन स्ट्रिंग Think4Ever कभी नहीं सहेजता, और <code>.env</code> फ़ाइलों की कोई भी कुंजी मॉडल को कुछ भेजे जाने से पहले सिर्फ़ उनके नामों तक सीमित कर दी जाती है।</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 रिपोर्ट पढ़ें</h3>

<p class="mt-4">हर जाँच चार स्थितियों में से एक पर खत्म होती है:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>स्थिति</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>इसका मतलब</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">रिव्यूअर को प्रमाण मिला कि जाँच पूरी होती है।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">आंशिक रूप से पूरी। एक गंभीरता के साथ, जो बताती है कि इससे कितनी जल्दी निपटना है।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">पूरी नहीं। एक गंभीरता के साथ (जाँच का डिफ़ॉल्ट, जिसे रिव्यूअर किसी खास निष्कर्ष के लिए समायोजित कर सकता है)।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">जाँच पहचाने गए स्टैक पर लागू नहीं हो सकती, इसलिए कोई रिव्यूअर चलने से पहले उसे छोड़ दिया जाता है। जो जाँच बिना निर्णय के खत्म होती है उसे त्रुटि के रूप में दर्ज किया जाता है और यहीं सूचीबद्ध किया जाता है।</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">हर नतीजा तर्क समझाता है और वे सटीक फ़ाइलें और पंक्ति-सीमाएँ उद्धृत करता है जिन पर वह आधारित है, ताकि आप कोड खोलकर समस्या खुद देख सकें। केवल असफल, चेतावनी, पास या लागू-नहीं जाँचें दिखाने के लिए चेकलिस्ट के ऊपर के फ़िल्टर इस्तेमाल करें। <strong>Failed</strong> से शुरू करें।</p>

<p class="mt-4">रिपोर्ट हेडर रन का सारांश देता है: स्कोर और ग्रेड, हर स्थिति की गिनती, सबसे ज़रूरी समस्याओं का सरल भाषा में सारांश, रन कब शुरू हुआ और कितना समय लगा, पहचाना गया स्टैक, स्कैन की गई फ़ाइलों की संख्या, और इस्तेमाल हुआ मॉडल और मॉडल कॉल की संख्या।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">स्कोर कैसे निकाला जाता है</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">नतीजा पूर्णांक में गोल किया जाता है। लागू-नहीं जाँचें और बिना निर्णय वाली जाँचें छोड़ दी जाती हैं, इसलिए छोटे ऐप को उन फ़ीचर के लिए दंडित नहीं किया जाता जो उसमें हैं ही नहीं। गंभीरता स्कोर नहीं बदलती; वह सिर्फ़ तय करती है कि आप चीज़ें किस क्रम में ठीक करें। उदाहरण के लिए, 25 पास, 6 चेतावनियाँ और 4 असफल का नतीजा 100 × (25 + 3) ÷ 35 = 80 है।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 निष्कर्ष ठीक करें</h3>

<p class="mt-4">आप सब कुछ एक साथ ठीक कर सकते हैं या एक-एक निष्कर्ष:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> सभी असफल जाँचें और गंभीर व उच्च-गंभीरता वाली चेतावनियाँ, एक बार में अधिकतम 12, सौंप देता है।</li>
<li>किसी भी नतीजे के बगल का <strong>Fix this check</strong> सिर्फ़ वही एक निष्कर्ष सौंपता है।</li>
</ul>

<p class="mt-4">किसी भी तरह, फिर आप चुनते हैं कि फ़िक्स कौन करेगा।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">विकल्प 1: Think4Ever का डेवलपर एजेंट</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>एजेंट प्रमाण के रूप में उद्धृत फ़ाइलें पढ़ता है।</li>
<li>कुछ भी बदलने से पहले वह एक योजना दिखाता है: हर फ़ाइल जिसे वह बनाएगा, अपडेट करेगा या हटाएगा, हर बदलाव क्या करता है, और वह बदलाव किन जाँचों को ठीक करता है।</li>
<li>आगे बढ़ने के लिए <strong>Confirm &amp; Apply</strong> दबाएँ, या योजना रद्द करने के लिए <strong>Reject</strong>। आपके पुष्टि करने तक कुछ नहीं बदलता।</li>
</ol>

<p class="mt-4">यह विकल्प प्लैटफ़ॉर्म क्रेडिट इस्तेमाल करता है। एजेंट सीधे आपके Think4Ever वर्कस्पेस की फ़ाइलों में लिखता है और, अगर प्रोजेक्ट में हों, तो बाद में मौजूदा टेस्ट या लिंट चलाता है। वह आपके लिए पुल रिक्वेस्ट नहीं खोलता और न कमिट करता है; Version Control विंडो (GitHub, GitLab या Bitbucket) से कमिट और पुश करें। फिर <strong>Publish App</strong> विंडो में <strong>Update the app</strong> दबाएँ (या एजेंट से बदलाव को ऑनलाइन करने को कहें) ताकि फ़िक्स आपके लाइव पते तक पहुँचें।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">विकल्प 2: आपका अपना कोडिंग एजेंट (MCP)</h3>

<p class="mt-4">फ़िक्स रिक्वेस्ट को Claude Code, Cursor या Codex में कॉपी करें। उसमें निष्कर्ष, प्रमाण, सुझाए गए फ़िक्स, और वे thinkMCP कॉल होते हैं जिन्हें आपका टूल पूरे नतीजे और ग्रेडिंग नियम लाने के लिए इस्तेमाल कर सकता है। आपका टूल अपने सब्सक्रिप्शन पर आपके कोड की लोकल कॉपी एडिट करता है, इसलिए कोई Think4Ever क्रेडिट इस्तेमाल नहीं होता।</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>महत्वपूर्ण:</strong> समीक्षा हमेशा आपके Think4Ever वर्कस्पेस में कोड की कॉपी का ऑडिट करती है। अगर आप चीज़ें लोकल रूप से ठीक करते हैं, तो समीक्षा दोबारा चलाने से पहले कोड फिर इम्पोर्ट करें या फ़ाइलें API से वापस लिखें। नहीं तो अगला रन पुराने कोड को ग्रेड करेगा।</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 जाँचें और हार्डन बनाए रखें</h3>

<p class="mt-4">कोई अलग सत्यापन चरण नहीं है: अगली समीक्षा ही सत्यापन है। फ़िक्स के हर दौर के बाद और हर रिलीज़ से पहले <strong>Run again</strong> दबाएँ। इससे रिग्रेशन पकड़े जाते हैं, जैसे कोड में वापस घुस आया कोई सीक्रेट या हटा दी गई कोई ऑथराइज़ेशन जाँच। पिछले रन समीक्षा इतिहास में बने रहते हैं ताकि आप समय के साथ स्कोर की तुलना कर सकें, और <strong>PDF</strong> किसी भी रिपोर्ट को अपनी टीम या ग्राहक के साथ साझा करने के लिए एक्सपोर्ट करता है।</p>

<p class="mt-4">Production Hardening कोड पढ़ता है पर ऐप को बनाता, चलाता या टेस्ट नहीं करता। दो चीज़ें इसकी पूरक हैं:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>टेस्टर एजेंट (ऐप टेस्ट करें देखें) फ़िक्स पब्लिश होने के बाद लाइव ऐप को आज़माता है।</li>
<li>बड़ी रिलीज़ से पहले पेनिट्रेशन टेस्ट, क्योंकि पेन टेस्ट चलते हुए एप्लिकेशन पर हमला करता है, जो स्थैतिक समीक्षा नहीं कर सकती।</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Emergent ऐप में किस पर ध्यान से नज़र डालें</h3>

<p class="mt-4">रिपोर्ट पढ़ते समय इस माइग्रेशन के कुछ हिस्से अतिरिक्त ध्यान माँगते हैं:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>डेटाबेस।</strong> आपका MongoDB नेटवर्क नियम <code>0.0.0.0/0</code> के लिए खुला है, इसलिए डेटाबेस का यूज़र नाम और पासवर्ड ही उसकी सुरक्षा करते हैं। कनेक्शन स्ट्रिंग या क्रेडेंशियल सँभालने के बारे में किसी भी निष्कर्ष को तत्काल मानें।</li>
<li><strong>साइन-इन।</strong> Emergent का साइन-इन पेज आपके ऐप के साथ नहीं गया। अगर आपने डेवलपर एजेंट से अपना साइन-इन जोड़ने को कहा, तो Security निष्कर्ष दिखाएँगे कि रूट और डेटा सचमुच उससे सुरक्षित हैं या नहीं।</li>
<li><strong>अपलोड और बैकग्राउंड काम।</strong> सर्वर की डिस्क पर सहेजी फ़ाइलें अस्थायी हैं, और टाइमर-आधारित जॉब नहीं चलते (चरण 9)। इन क्षेत्रों में Reliability और Data के निष्कर्षों का आम तौर पर मतलब होता है स्टोरेज सेवा जोड़ना या काम को कहीं और ले जाना।</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">जानने लायक बातें</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>यह आपके प्लैटफ़ॉर्म के अपने सुरक्षा स्कैन की जगह नहीं लेता। उसे इस्तेमाल करते रहें; Production Hardening बाकी आठ स्तंभ जोड़ता है और किसी भी स्रोत के कोड पर काम करता है।</li>
<li>रिपोर्ट SOC 2 प्रमाणन नहीं है। यह इस बात का प्रमाण है कि क्या जाँचा गया और क्या मिला। SOC 2 एक स्वतंत्र ऑडिटर का अटेस्टेशन है। जाँचें SEC-03, SEC-09, PRIV-01 और PRIV-02 उन नियंत्रणों को कवर करती हैं जिन्हें SOC 2 और GDPR समीक्षाएँ परखती हैं।</li>
<li>इसे स्वचालित करें। <code>agents:submit</code> स्कोप वाले एक्सेस टोकन से <code>POST /v1/projects/{id}/hardening/run</code> के साथ रन शुरू करें (समीक्षा पढ़ने के लिए <code>projects:read</code> चाहिए)। टोकन को खास प्रोजेक्ट तक सीमित किया जा सकता है। <code>include_instructions</code> के साथ <code>get_hardening_checklist</code> API या MCP के ज़रिए चेकलिस्ट और ग्रेडिंग नियम लौटाता है।</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">सुझाव और अक्सर पूछे जाने वाले प्रश्न</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मैं मुफ़्त प्लान पर अपना Emergent ऐप ले जा सकता हूँ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent का <strong>Save to GitHub</strong> उसके पेड प्लान का हिस्सा है। मुफ़्त प्लान पर Emergent फ़ाइलें दिखाता है पर सौंपता नहीं, इसलिए आप GitHub के ज़रिए कोड बाहर नहीं निकाल सकते।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मेरे रिकॉर्ड और अपलोड की फ़ाइलें साथ आएँगी?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। Emergent अपने डेटाबेस तक बाहर से पहुँचने नहीं देता, इसलिए रिकॉर्ड और अपलोड की फ़ाइलें वहीं रहती हैं। नया MongoDB डेटाबेस खाली शुरू होता है, और ऐप उसमें जो चाहिए वह खुद तैयार कर लेता है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>डेटाबेस 0.0.0.0/0 से कनेक्शन क्यों स्वीकार करता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>आपका ऐप ऐसे होस्ट पर चलता है जिसके कोई तय पते नहीं हैं, इसलिए डेटाबेस को हर जगह से कनेक्शन स्वीकार करने होंगे। उसकी सुरक्षा डेटाबेस का यूज़र नाम और पासवर्ड करते हैं।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या Think4Ever मेरी कनेक्शन स्ट्रिंग रखता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। वह सीधे उस जगह जाती है जहाँ आपका ऐप चलता है। इसीलिए रोकने के बाद ऐप फिर शुरू करने पर Think4Ever उसे दोबारा माँगता है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>मेरा साइन-इन Emergent से आता था। अब क्या करूँ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent का साइन-इन पेज Emergent का है और साथ नहीं जाता। Think4Ever के डेवलपर एजेंट से अपना साइन-इन जोड़ने को कहें।</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>अपना ऐप लाने को तैयार हैं?</strong> <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> पर मुफ़्त शुरू करें, <strong>Analyze existing code</strong> चुनें, और अपना Emergent प्रोजेक्ट ले आएँ।</p>
</section>
