---
title: 'कैसे करें: अपना Anything ऐप Think4Ever पर ले जाएँ'
seoTitle: "Anything बंद हो रहा है: अपना ऐप Think4Ever पर ले जाएँ"
date: '2026-12-10'
description: 'Anything (पहले Create) बंद हो रहा है। अपना Anything ऐप Think4Ever पर लाएँ: उसे एक्सपोर्ट करें, अपना Neon Postgres डेटाबेस जोड़ें, HTTPS के साथ पब्लिश करें, और यहीं उसे बदलते व टेस्ट करते रहें।'
seoDescription: "Anything (पहले Create) बंद हो रहा है। अपना ऐप एक्सपोर्ट करें, अपना Neon Postgres डेटाबेस जोड़ें, HTTPS के साथ पब्लिश करें और Think4Ever में काम जारी रखें।"
author: 'Sunil'
category: 'माइग्रेशन'
readTime: '10 मिनट का पठन'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">अवलोकन</h2>

<p class="mt-4">अब आप Anything (anything.com) से बनाया अपना ऐप Think4Ever पर ला सकते हैं। यह एक वेब ऐप है जिसमें पेज, अपने फ़ंक्शन और एक Postgres डेटाबेस होता है। <strong>आप अपने ऐप का एक्सपोर्ट लाते हैं, अपने डेटाबेस का पता देते हैं और Publish दबाते हैं।</strong> करीब एक मिनट बाद ऐप अपने पते पर ऑनलाइन होता है, अपने पेज, फ़ंक्शन और रिकॉर्ड के साथ, और उसके बाद आप उसे यहीं बदलते हैं।</p>
<p class="mt-4">यह गाइड एक उदाहरण का अनुसरण करती है: प्रोजेक्ट, दान और स्वयंसेवकों वाले एक सामुदायिक फ़ंड की साइट।</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>आपको क्या चाहिए:</strong> Anything से आपके ऐप का एक्सपोर्ट (एक ZIP फ़ाइल), और Neon पर आपका अपना Postgres डेटाबेस। मुफ़्त वाला काफ़ी है। Anything अपनी होस्टिंग 4 जनवरी 2027 को बंद कर देता है और जो एक्सपोर्ट नहीं हुआ उसे 4 मार्च 2027 को हटा देता है।</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever खुद क्या करता है</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>पहचानता है कि ऐप Anything से बना था, चाहे एक्सपोर्ट ने फ़ाइलें कहीं भी रखी हों।</li>
<li>ऐप के पेज और फ़ंक्शन बनाता है और उन्हें एक ही पते पर साथ चलाता है, जैसे वे Anything में चलते थे।</li>
<li>कुछ भी बनाने से पहले आपके डेटाबेस का पता जाँचता है।</li>
<li>Anything के डेटाबेस एक्सपोर्ट से आपके ऐप के रिकॉर्ड आपके डेटाबेस में डालता है।</li>
<li>ऐप में अकाउंट हों तो साइन-इन की टेबल और वह सीक्रेट बनाता है जिससे साइन-इन पर हस्ताक्षर होते हैं।</li>
<li>ऐप को HTTPS वाला पता देता है और उसे ऑनलाइन करता है।</li>
<li>पब्लिश किए ऐप से पूछता है कि वह चालू हुआ या नहीं और उसका डेटाबेस जवाब देता है या नहीं, और आपको बताता है।</li>
<li>हर बार ऐप अपडेट करने पर, एजेंट द्वारा बाद में लिखे गए डेटाबेस बदलाव चलाता है।</li>
</ul>
<p class="mt-4">शुरू करने से पहले <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> पर Think4Ever के लिए साइन अप करें।</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">क्या साथ जाता है, और क्या पीछे रहता है</h2>

<p class="mt-4">आपके ऐप के कुछ हिस्से कोड के साथ आ जाते हैं। कुछ Anything में ही रहते हैं, और आप उनकी जगह अपना कुछ लगाते हैं।</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ऐप का कोड, पेज और फ़ंक्शन</td>
<td class="py-3 px-4 text-gray-800">आपके Think4Ever प्रोजेक्ट में। अब से आप उसे यहीं बदलते हैं।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">डेटाबेस</td>
<td class="py-3 px-4 text-gray-800">Neon पर आपका अपना Postgres डेटाबेस। Anything भी इसी तरह का इस्तेमाल करता था, इसलिए ऐप उसके साथ जैसा है वैसा चलता है।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">रिकॉर्ड</td>
<td class="py-3 px-4 text-gray-800">वे साथ आते हैं: एक्सपोर्ट की फ़ाइल <code>production.sql</code> पहले पब्लिश पर आपके डेटाबेस में डाली जाती है।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">आपके यूज़र के अकाउंट</td>
<td class="py-3 px-4 text-gray-800">वे भी रिकॉर्ड हैं और साथ आते हैं। लोग अपने पुराने ईमेल और पासवर्ड से साइन इन करते हैं।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Anything की बिल्ट-इन सेवाएँ (उसका AI और अन्य इंटीग्रेशन)</td>
<td class="py-3 px-4 text-gray-800">उन्हें Anything के अपने सर्वर जवाब देते हैं और Anything के उन्हें बंद करने पर वे रुक जाती हैं। विंडो उन सेवाओं के नाम बताती है जो आपका ऐप इस्तेमाल करता है; यहाँ का एजेंट उन्हें आपकी अपनी सेवा से बदल सकता है।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">आपके यूज़र की अपलोड की फ़ाइलें</td>
<td class="py-3 px-4 text-gray-800">पहले अपलोड की गई फ़ाइलें वहीं रहती हैं जहाँ उनके लिंक इशारा करते हैं। नए अपलोड के लिए आपका अपना स्टोरेज चाहिए; एजेंट एक जोड़ सकता है।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">पेमेंट</td>
<td class="py-3 px-4 text-gray-800">सेटिंग में अपने Stripe अकाउंट की सीक्रेट की डालें। Stripe अकाउंट को Anything से तभी छोड़ें जब ऐप यहाँ लाइव हो जाए।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">मोबाइल ऐप</td>
<td class="py-3 px-4 text-gray-800">Publish App वेब ऐप को ऑनलाइन करता है। मोबाइल ऐप वह नहीं बनाता।</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 1: अपना ऐप Anything से निकालें</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>anything.com/migrate</strong> पर साइन इन करें, <strong>Export</strong> चुनें और <strong>Continue to export</strong> दबाएँ।</li>
<li>अपना प्रोजेक्ट चुनें और <strong>Export selected</strong> दबाएँ। Anything आपको एक ZIP फ़ाइल का लिंक ईमेल करता है, जिसमें ऐप का कोड, डेटाबेस, एसेट और सीक्रेट होते हैं।</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>अगर आपके पास सिर्फ़ ऐप का कोड है</strong> (<strong>Code → Download Project</strong>), तो रिकॉर्ड अलग से लें: Anything में डेटाबेस व्यूअर खोलें और <strong>Export database</strong> दबाएँ। मिली ZIP में दो फ़ाइलें होती हैं; <code>production.sql</code> वह है जिसमें आपके लाइव ऐप के रिकॉर्ड हैं। चरण 4 दिखाता है कि उसे कहाँ जोड़ना है।</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 2: डेटाबेस लें</h2>

<p class="mt-4">Anything के भीतर आपके ऐप का डेटाबेस Anything सँभालता है। यहाँ ऐप ऐसे Postgres डेटाबेस का इस्तेमाल करता है जो आपका अपना है। अगर आपके पास Neon पर पहले से एक है, तो उसकी कनेक्शन स्ट्रिंग लें और चरण 3 पर जाएँ। नहीं है, तो मुफ़्त वाला दो मिनट में बन जाता है:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> पर अकाउंट और प्रोजेक्ट बनाएँ। कोई भी रीजन चलेगा; आपके यूज़र के सबसे नज़दीक वाला सबसे अच्छा है।</li>
<li>प्रोजेक्ट के पेज पर <strong>Connect</strong> दबाएँ, <strong>Show password</strong> दबाएँ और कनेक्शन स्ट्रिंग कॉपी करें। वह <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code> जैसी दिखती है।</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>नया, खाली डेटाबेस इस्तेमाल करें।</strong> एक्सपोर्ट के रिकॉर्ड ऐसे डेटाबेस में डाले जाते हैं जिसमें ऐप की कोई टेबल अभी नहीं है।</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 3: एक्सपोर्ट लाएँ</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever में <strong>Create New Project</strong> दबाएँ। पहली स्क्रीन पर <strong>Analyze existing code</strong> चुनें।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Analyze existing code के साथ Think4Ever की शुरुआती स्क्रीन" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Upload a ZIP</strong> चुनें। अगर आप कोड GitHub रिपॉजिटरी में रखते हैं, तो इसके बजाय <strong>Public GitHub URL</strong> या <strong>Connect a repository</strong> चुनें।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Upload a ZIP, Public GitHub URL या Connect a repository में से चुनें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>एक्सपोर्ट की ZIP चुनें और <strong>Import</strong> दबाएँ।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="एक्सपोर्ट फ़ाइल चुनकर प्रोजेक्ट को ZIP के रूप में अपलोड करें" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 4: पब्लिश करें</h2>

<p class="mt-4">एक्सपोर्ट आ जाने पर <strong>Publish App</strong> विंडो अपने आप खुलती है। पहली पंक्ति बताती है कि उसे क्या मिला: Anything से बना, अपने फ़ंक्शन वाला एक React ऐप, PostgreSQL डेटाबेस के साथ। उसके नीचे विंडो बताती है कि क्या साथ आता है और क्या नहीं। वह एक ही चीज़ माँगती है।</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="कनेक्शन स्ट्रिंग डालने से पहले Publish App विंडो" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>पता चुनें। एक नाम पहले से भरा है; चाहें तो बदलें। फ़ील्ड के नीचे की पंक्ति तुरंत बताती है कि पता खाली है या नहीं।</li>
<li>चरण 2 की कनेक्शन स्ट्रिंग को <strong>Database connection string</strong> में पेस्ट करें। वह सीधे उस जगह जाती है जहाँ आपका ऐप चलता है; Think4Ever उसे नहीं रखता।</li>
<li><strong>Publish</strong> दबाएँ।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="पता और कनेक्शन स्ट्रिंग भरी हुई Publish App विंडो" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">कुछ भी बनने से पहले कनेक्शन स्ट्रिंग आज़माई जाती है। अगर पासवर्ड गलत है, उसमें प्लेसहोल्डर बचा है, या डेटाबेस Neon पर नहीं है, तो विंडो तुरंत बता देती है और कुछ पब्लिश नहीं होता।</p>
<p class="mt-4">विंडो हर चरण दिखाती है। इसमें करीब एक मिनट लगता है। आप विंडो बंद कर सकते हैं; पब्लिशिंग चलती रहती है।</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="पब्लिश के हर चरण को दिखाती Publish App विंडो" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">अगर आपकी ZIP में सिर्फ़ कोड है</h3>

<p class="mt-4">तब विंडो बताती है कि रिकॉर्ड प्रोजेक्ट के साथ नहीं आए। <strong>Add the database export (.sql)</strong> दबाएँ और चरण 1 की फ़ाइल <code>production.sql</code> चुनें। पब्लिश करते समय वह आपके डेटाबेस में डाल दी जाती है।</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="ZIP में सिर्फ़ कोड होने पर डेटाबेस एक्सपोर्ट माँगती Publish App विंडो" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 5: आपका ऐप ऑनलाइन है</h2>

<p class="mt-4">विंडो पता दिखाती है। उसके नीचे Think4Ever बताता है कि पब्लिश किए ऐप से पूछने पर उसे क्या मिला: ऐप जवाब देता है, और उसका डेटाबेस भी। अगली पंक्ति बताती है कि कितनी टेबल और रिकॉर्ड लाए गए।</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="ऐप ऑनलाइन है, और उसका डेटाबेस जवाब देता है" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">अगर डेटाबेस जवाब नहीं देता, तो वही जगह बताती है कि क्यों और क्या बदलना है।</p>
<p class="mt-4">ऐप अपने नए पते पर, अपने रिकॉर्ड के साथ:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="अपने नए पते पर, रिकॉर्ड के साथ पब्लिश की गई सामुदायिक फ़ंड साइट" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 6: ऐप बदलें</h2>

<p class="mt-4"><strong>Dev Mode</strong> बटन दबाएँ। आपके ऐप की फ़ाइलें दाईं ओर हैं, डेवलपर एजेंट के साथ चैट बाईं ओर है, और पेज का ऊपरी हिस्सा दिखाता है कि ऐप कहाँ ऑनलाइन है।</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="डेवलपर एजेंट की चैट और ऐप की फ़ाइलों के साथ Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">बदलाव अपने शब्दों में माँगें, जैसे Anything में माँगते थे। एक ही संदेश में बदलाव बताएँ और यह भी कि उसे ऑनलाइन चाहते हैं:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>प्रोजेक्ट में एक लोकेशन जोड़ें: डेटाबेस में "location" नाम का नया टेक्स्ट कॉलम, डिफ़ॉल्ट मान "Riverside district" के साथ। उसे प्रोजेक्ट पढ़ने वाले फ़ंक्शन से लौटाएँ, और होम पेज के हर प्रोजेक्ट कार्ड पर, शीर्षक के नीचे, "Location: ..." के रूप में दिखाएँ। फिर लाइव ऐप अपडेट करें।</p>
</blockquote>

<p class="mt-4">एजेंट पहले दिखाता है कि वह क्या करने जा रहा है। <strong>जब तक आप Confirm &amp; Apply नहीं दबाते, कुछ नहीं बदलता।</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Confirm & Apply के साथ योजनाबद्ध बदलावों की सूची" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">फिर वह कोड बदलता है और लाइव ऐप अपडेट करता है। इस बदलाव के लिए डेटाबेस में नया कॉलम चाहिए था: एजेंट ने उसे प्रोजेक्ट में एक छोटी SQL फ़ाइल के रूप में लिखा, और Think4Ever ने नया वर्शन ऑनलाइन जाने से पहले वह फ़ाइल आपके डेटाबेस में चलाई। इसके लिए कुछ टाइप या पेस्ट नहीं करना पड़ता। इस उदाहरण में इसमें दो मिनट से थोड़ा ज़्यादा लगा।</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="डेवलपर एजेंट बताता है कि बदलाव हो गया और लाइव है" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ऐप अपने पते पर, बदलाव के साथ:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="हर प्रोजेक्ट कार्ड पर लोकेशन दिखाता लाइव ऐप" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">अगर आप बदलाव माँगते हैं पर उसे ऑनलाइन करने को नहीं कहते, तो एजेंट सिर्फ़ कोड बदलता है। उसे बाद में <strong>Update the app</strong> से ऑनलाइन करें।</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 7: ऐप टेस्ट करें</h2>

<p class="mt-4">उसी चैट में पूछें:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>लाइव ऐप टेस्ट करें: होम पेज खोलें और जाँचें कि तीनों प्रोजेक्ट कार्ड में से हर एक "Location: Riverside district" दिखाता है। फिर /admin पेज खोलें और जाँचें कि डैशबोर्ड कुल जुटाई राशि और हाल के दान दिखाता है।</p>
</blockquote>

<p class="mt-4">टेस्टर एजेंट आपका पब्लिश किया ऐप अपने ब्राउज़र में खोलता है, किसी इंसान की तरह उसमें क्लिक करता है और बताता है कि क्या काम करता है और क्या नहीं। उसे जो समस्या मिलती है वह एक इश्यू के रूप में सहेजी जाती है, जिसे आप डेवलपर एजेंट को दे सकते हैं।</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="टेस्टर एजेंट लाइव ऐप में क्लिक करता है और नतीजा बताता है" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">कनेक्शन स्ट्रिंग फिर पेस्ट करें और <strong>Publish</strong> दबाएँ। पता याद रखा जाता है, और आपके रिकॉर्ड आपके डेटाबेस में हैं</td>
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
<img src="/images/tutorials/anything/anything-15.jpg" alt="Take the app offline डायलॉग" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ऐप को फिर शुरू करने के लिए कनेक्शन स्ट्रिंग पेस्ट करें और <strong>Publish</strong> दबाएँ। Think4Ever कनेक्शन स्ट्रिंग नहीं रखता, इसलिए वह एक बार फिर माँगता है; पता याद रखा जाता है।</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Versions बटन के साथ Publish App विंडो, दोबारा पब्लिश करने को तैयार" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">यह कैसे काम करता है, <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening डॉक्यूमेंटेशन</a> में पढ़ें।</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">अक्सर पूछे जाने वाले प्रश्न</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anything कब बंद हो रहा है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (पहले Create) अपनी होस्टिंग 4 जनवरी 2027 को बंद कर देता है, और जो एक्सपोर्ट नहीं हुआ उसे 4 मार्च 2027 को हटा देता है। उससे पहले अपना ऐप एक्सपोर्ट कर लें।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>अपना Anything ऐप ले जाने के लिए मुझे क्या चाहिए?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything से आपके ऐप का एक्सपोर्ट (एक ZIP फ़ाइल), Neon पर आपका अपना Postgres डेटाबेस (मुफ़्त वाला काफ़ी है), और एक Think4Ever अकाउंट।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मेरे रिकॉर्ड ऐप के साथ आते हैं?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>हाँ। Think4Ever Anything के डेटाबेस एक्सपोर्ट से आपके ऐप के रिकॉर्ड आपके अपने डेटाबेस में डालता है। ऐप में अकाउंट हों तो वह साइन-इन की टेबल भी बनाता है।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anything ऐप पब्लिश करने में कितना समय लगता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Publish दबाने के करीब एक मिनट बाद। Think4Ever पहले आपके डेटाबेस का पता जाँचता है, पेज और फ़ंक्शन बनाता है, ऐप को HTTPS वाला पता देता है और पब्लिश किए ऐप से पूछता है कि वह चालू हुआ या नहीं और उसका डेटाबेस जवाब देता है या नहीं।</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever की तुलना अन्य AI ऐप बिल्डर से करें</a></p>
</section>
