---
unlisted: true
title: 'कैसे करें: अपना Lovable ऐप Think4Ever पर ले जाएँ और Production Hardening रिपोर्ट बनाएँ'
seoTitle: "Lovable ऐप Think4Ever पर ले जाएँ: Production Hardening"
date: '2026-12-04'
description: 'अपना Lovable ऐप Think4Ever पर लाएँ। उसे HTTPS के साथ पब्लिश करें, डेटाबेस, सर्वर फ़ंक्शन और AI के साथ या उनके बिना, फिर यहीं उसे बदलते रहें।'
author: 'Sunil'
category: 'माइग्रेशन'
readTime: '13 मिनट का पठन'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">अवलोकन</h2>

<p class="mt-4">अब आप Lovable से बनाया अपना प्रोजेक्ट Think4Ever पर ला सकते हैं, और Think4Ever उसे होस्ट करता है। <strong>आप कोड लाते हैं और Publish दबाते हैं। Think4Ever सब कुछ सेट करता है और आपका ऐप हमारी तरफ़ चलाता है</strong>, अपने पते पर HTTPS के साथ। उसके बाद आप उस पर Think4Ever के भीतर ही काम करते रहते हैं: बदलाव अपने शब्दों में माँगें, जैसे Lovable में माँगते थे, और एजेंट कोड बदलते हैं और लाइव ऐप अपडेट करते हैं।</p>

<p class="mt-4">Lovable ऐप को ले जाने के दो तरीके हैं। आपका कौन-सा है, यह इस पर निर्भर है कि ऐप क्या करता है:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">रास्ता A</span>
<p class="mt-3 text-lg font-bold text-gray-900">डेटाबेस के बिना ऐप</p>
<p class="mt-2 text-sm text-gray-600">वह सर्वर पर कोई डेटा नहीं रखता: एक कैलकुलेटर, एक टूल, एक साइट, एक लैंडिंग पेज।</p>
<p class="mt-3 text-sm text-gray-800"><strong>आपको चाहिए:</strong> सिर्फ़ कोड। जोड़ने के लिए कोई अकाउंट नहीं और डालने के लिए कुछ नहीं।</p>
<p class="mt-2 text-sm text-gray-800"><strong>ऑनलाइन होने में:</strong> करीब एक मिनट।</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">रास्ता B</span>
<p class="mt-3 text-lg font-bold text-gray-900">डेटाबेस, सर्वर फ़ंक्शन या AI वाला ऐप</p>
<p class="mt-2 text-sm text-gray-600">वह डेटा रखता है, लोगों को साइन इन कराता है, सर्वर फ़ंक्शन चलाता है या Lovable का AI इस्तेमाल करता है।</p>
<p class="mt-3 text-sm text-gray-800"><strong>आपको चाहिए:</strong> कोड और आपका अपना Supabase प्रोजेक्ट, जो एक क्लिक से जुड़ता है।</p>
<p class="mt-2 text-sm text-gray-800"><strong>ऑनलाइन होने में:</strong> करीब एक मिनट। टेबल और फ़ंक्शन आपके लिए सेट होते हैं।</p>
</div>
</div>

<p class="mt-6">दोनों रास्ते एक ही तरह शुरू होते हैं: आप कोड Lovable से निकालते हैं और Think4Ever में लाते हैं। वह हिस्सा एक बार बताया गया है। फिर वह रास्ता चुनें जो आपके ऐप पर फ़िट बैठे। दोनों एक ही जगह खत्म होते हैं: एक ऑनलाइन ऐप जिसे आप एक ही विंडो से बदल, टेस्ट, रोक और शुरू कर सकते हैं।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever खुद क्या करता है</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>पहचानता है कि ऐप Lovable से बना था, वह किस तरह का Lovable प्रोजेक्ट है, और उसे क्या चाहिए।</li>
<li>उसे वैसे ही इंस्टॉल और बिल्ड करता है जैसे Lovable ने किया था।</li>
<li>एक पता सुझाता है और जाँचता है कि वह खाली है।</li>
<li><strong>सिर्फ़ रास्ता B:</strong> आपके Supabase प्रोजेक्ट का पता और की भरता है, वहाँ ऐप की टेबल बनाता है और उसके सर्वर फ़ंक्शन लगाता है। वह पता लगाता है कि फ़ंक्शन कौन-सी कुंजियाँ पढ़ते हैं और आपसे सिर्फ़ वही माँगता है।</li>
<li><strong>सिर्फ़ रास्ता B:</strong> आपके फ़ंक्शन Lovable के AI को जो रिक्वेस्ट भेजते हैं, उनका जवाब Claude से दिलवाता है।</li>
<li>ऐप बनाता है, उसे HTTPS वाला पता देता है और ऑनलाइन करता है।</li>
</ul>

<p class="mt-4">शुरू करने से पहले <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> पर Think4Ever के लिए साइन अप करें। मुफ़्त प्लान, Think Free, में कोई प्लैटफ़ॉर्म शुल्क नहीं है और उसमें 500 क्रेडिट शामिल हैं।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 1: कोड Lovable से निकालें</h2>

<p class="mt-4">Lovable पूरा प्रोजेक्ट Git के ज़रिए सौंपता है। यह आप एक बार करते हैं, दोनों रास्तों के लिए।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Lovable में अपना प्रोजेक्ट खोलें। प्रोजेक्ट के नाम वाला मेन्यू खोलें और <strong>Settings</strong> चुनें।</li>
<li><strong>Developer</strong>, फिर <strong>Git</strong> खोलें, और <strong>GitHub</strong> चुनें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovable सेटिंग: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Add connection</strong> दबाएँ और Lovable को अपना GitHub अकाउंट इस्तेमाल करने दें। Lovable आपके प्रोजेक्ट के कोड के साथ एक रिपॉजिटरी बनाता है।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Lovable में GitHub से Add connection" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">रिपॉजिटरी अब आपके GitHub अकाउंट में है। अगले चरण में आपको उसका पता चाहिए। अगर आप फ़ाइल पसंद करते हैं, तो GitHub पर रिपॉजिटरी खोलें और <strong>Code → Download ZIP</strong> चुनें।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">चरण 2: कोड Think4Ever में लाएँ</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever में <strong>Create New Project</strong> दबाएँ। पहली स्क्रीन पर <strong>Analyze existing code</strong> चुनें।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Analyze existing code चुनें" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>चुनें कि कोड कहाँ से आता है: <strong>Public GitHub URL</strong>, निजी के लिए <strong>Connect a repository</strong>, या <strong>Upload a ZIP</strong>।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="चुनें कि कोड कहाँ से आता है" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>रिपॉजिटरी का पता पेस्ट करें, या ZIP चुनें, और <strong>Import</strong> दबाएँ। इम्पोर्ट में कुछ सेकंड लगते हैं।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="प्रोजेक्ट को ZIP के रूप में अपलोड करें और इम्पोर्ट करें" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">कोड आ जाने पर <strong>Publish App</strong> विंडो अपने आप खुलती है। वह आगे क्या माँगती है, यह आपके ऐप पर निर्भर है: अगर आपका ऐप कोई डेटा नहीं रखता तो <strong>रास्ता A</strong> पर जाएँ, और अगर उसमें डेटाबेस, सर्वर फ़ंक्शन या AI है तो <strong>रास्ता B</strong> पर।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">रास्ता A: डेटाबेस के बिना Lovable ऐप</h2>

<p class="mt-4">यह उदाहरण एक न्यूट्रिशन कैलकुलेटर को ले जाता है।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">पब्लिश करें</h3>

<p class="mt-4"><strong>Publish App</strong> विंडो की पहली पंक्ति बताती है कि उसे क्या मिला: एक React ऐप, Lovable से बना। पते के लिए एक नाम पहले से भरा है; चाहें तो बदलें। फ़ील्ड के नीचे की पंक्ति तुरंत बताती है कि पता खाली है या नहीं। <strong>Publish</strong> दबाएँ।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="पते के नाम के साथ Publish App विंडो" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">विंडो हर चरण दिखाती है। इसमें करीब एक मिनट लगता है। आप विंडो बंद कर सकते हैं; पब्लिशिंग चलती रहती है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="पब्लिशिंग की प्रगति, चरण-दर-चरण" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">आपका ऐप ऑनलाइन है</h3>

<p class="mt-4">विंडो पता दिखाती है। <strong>Open</strong> ऐप खोलता है, <strong>Copy</strong> पता कॉपी करता है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="ऐप ऑनलाइन है" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="अपने नए पते पर न्यूट्रिशन कैलकुलेटर" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">न्यूट्रिशन कैलकुलेटर, Lovable से लाया गया, अपने नए पते पर।</figcaption>
</figure>

<p class="mt-4">आपका ऐप आ गया। उसे बदलने, टेस्ट करने, या रोकने और शुरू करने के लिए नीचे <strong>माइग्रेशन के बाद</strong> पर जाएँ।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">रास्ता B: डेटाबेस, सर्वर फ़ंक्शन और AI वाला Lovable ऐप</h2>

<p class="mt-4">यह उदाहरण डेवलपर के लिए इवेंट सूचीबद्ध करने वाली एक साइट को ले जाता है। उसमें चार टेबल, चार सर्वर फ़ंक्शन और साइन-इन हैं, और उसके तीन फ़ंक्शन Lovable के AI का इस्तेमाल करते हैं।</p>

<p class="mt-4"><strong>आपको क्या चाहिए:</strong> एक Supabase अकाउंट जिसमें एक नया, खाली प्रोजेक्ट हो। मुफ़्त वाला काफ़ी है। आप उसमें एक बार साइन इन करते हैं। उससे कुछ कॉपी नहीं करना है और कोई SQL नहीं चलानी है।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">क्या साथ जाता है, और क्या पीछे रहता है</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">ऐप का कोड</td>
<td class="py-3 px-4 text-gray-800">आपके Think4Ever प्रोजेक्ट में। अब से आप उसे यहीं बदलते हैं।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">टेबल, नियम और साइन-इन</td>
<td class="py-3 px-4 text-gray-800">आपके अपने Supabase प्रोजेक्ट में बनते हैं, वैसे ही जैसे वे थे।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">सर्वर फ़ंक्शन</td>
<td class="py-3 px-4 text-gray-800">आपके अपने Supabase प्रोजेक्ट में चलते हैं।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable का AI</td>
<td class="py-3 px-4 text-gray-800">वह सिर्फ़ Lovable के भीतर जवाब देता है। वही रिक्वेस्ट Claude से जवाब पाती हैं, आपकी अपनी Anthropic की से।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable के डेटाबेस की रो और यूज़र अकाउंट</td>
<td class="py-3 px-4 text-gray-800">वे वहीं रहते हैं; नया डेटाबेस खाली शुरू होता है। लोग लाए गए ऐप में दोबारा साइन अप करते हैं।</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">अपना Supabase प्रोजेक्ट जोड़ें</h3>

<p class="mt-4"><strong>Publish App</strong> विंडो की पहली पंक्ति बताती है कि उसे क्या मिला: एक React ऐप, Lovable से बना, Supabase के साथ। विंडो ऐप के सर्वर फ़ंक्शन और उनकी पढ़ी कुंजियाँ भी सूचीबद्ध करती है।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>पता चुनें।</strong> एक नाम पहले से भरा है; चाहें तो बदलें। फ़ील्ड के नीचे की पंक्ति तुरंत बताती है कि पता खाली है या नहीं।</li>
<li><strong>Connect Supabase दबाएँ।</strong> एक Supabase विंडो खुलती है। माँगे जाने पर साइन इन करें, अपना ऑर्गनाइज़ेशन चुनें और <strong>Authorize</strong> दबाएँ। विंडो अपने आप बंद हो जाती है।</li>
<li><strong>इस ऐप के लिए Supabase प्रोजेक्ट चुनें:</strong> नया, खाली वाला। विंडो उस ऑर्गनाइज़ेशन के प्रोजेक्ट सूचीबद्ध करती है।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="ऐप का Supabase प्रोजेक्ट चुनें" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">वह ऑर्गनाइज़ेशन चुनें जिसमें आपका प्रोजेक्ट है। Supabase एक समय में एक ऑर्गनाइज़ेशन के लिए एक्सेस देता है। अगर आपने कोई दूसरा चुना, तो <strong>Connect again</strong> दबाएँ और वहाँ वह ऑर्गनाइज़ेशन चुनें। आप Supabase को एक बार जोड़ते हैं: आपका अगला ऐप सिर्फ़ पूछेगा कि वह कौन-सा Supabase प्रोजेक्ट इस्तेमाल करता है।</p>

<p class="mt-4">अब विंडो आपका Supabase प्रोजेक्ट दिखाती है। उसका पता और उसकी की आपके लिए भर दी गई हैं। टेबल और सर्वर फ़ंक्शन पब्लिश करते समय सेट होते हैं।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase प्रोजेक्ट जुड़ा, सर्वर फ़ंक्शन सूचीबद्ध" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">अपने फ़ंक्शन की कुंजियाँ डालें</h3>

<p class="mt-4">सर्वर फ़ंक्शन अक्सर अन्य सेवाओं की कुंजियाँ पढ़ते हैं। Think4Ever उन कुंजियों के नाम पता लगा लेता है जो आपके फ़ंक्शन पढ़ते हैं, इसलिए आपसे सिर्फ़ वही माँगी जाती हैं। <strong>Enter the keys</strong> दबाएँ।</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="आपके फ़ंक्शन की कुंजियाँ" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>आपकी डाली हुई की सीधे आपके Supabase प्रोजेक्ट में जाती है।</strong> Think4Ever उसे नहीं रखता।</li>
<li><strong>आपकी Anthropic की</strong> तब माँगी जाती है जब कोई फ़ंक्शन Lovable का AI इस्तेमाल करता है। Lovable का AI सिर्फ़ Lovable के भीतर जवाब देता है; आपकी की से वही रिक्वेस्ट Claude से जवाब पाती हैं। आपके फ़ंक्शन दोबारा नहीं लिखे जाते।</li>
<li><strong>बाकी कुंजियाँ</strong> वे हैं जो आपके ऐप में Lovable में पहले से थीं। इस उदाहरण में यह वेब पेज पढ़ने वाली एक सेवा की की है। जो आपका ऐप इस्तेमाल करता है वे डालें; जिस फ़ंक्शन की की गायब है वह तब तक काम नहीं करता जब तक आप उसे न डालें।</li>
</ul>

<p class="mt-4">आप पहले पब्लिश करके कुंजियाँ बाद में डाल सकते हैं: विंडो सूची रखती है और बताती है कि कौन-सी कुंजियाँ अभी नहीं डाली गईं।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">पब्लिश करें</h3>

<p class="mt-4"><strong>Publish</strong> दबाएँ। Think4Ever आपके Supabase प्रोजेक्ट में टेबल बनाता है, फ़ंक्शन लगाता है, ऐप बनाता है और उसे ऑनलाइन करता है। इस उदाहरण में एक मिनट से कम लगा। आप विंडो बंद कर सकते हैं; पब्लिशिंग चलती रहती है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="पब्लिशिंग: आपके Supabase प्रोजेक्ट में टेबल और फ़ंक्शन" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">आपका ऐप ऑनलाइन है</h3>

<p class="mt-4">विंडो पता, Supabase प्रोजेक्ट, और यह दिखाती है कि सभी फ़ंक्शन अपनी जगह पर हैं।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="ऐप अपने Supabase प्रोजेक्ट और फ़ंक्शन के साथ ऑनलाइन है" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>आपके ऐप में लोग साइन इन करते हैं? Supabase को नया पता बताएँ।</strong> विंडो <strong>Left for you to do</strong> के तहत दिखाती है कि क्या डालना है: Supabase में <strong>Authentication → URL Configuration</strong> खोलें और वहाँ दोनों पते सेट करें। इसके बिना, साइन-इन लोगों को पुराने पते पर भेजता है।</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="अपने नए पते पर इवेंट साइट" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">इवेंट साइट, Lovable से लाई गई, अपने नए पते पर।</figcaption>
</figure>

<p class="mt-4">अपने Supabase प्रोजेक्ट में आप देख सकते हैं कि क्या सेट हुआ। ऐप की टेबल:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Supabase में ऐप की टेबल" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">और उसके सर्वर फ़ंक्शन:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Supabase में ऐप के सर्वर फ़ंक्शन" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">माइग्रेशन के बाद: अपना ऐप बदलें, टेस्ट करें और चलाएँ</h2>

<p class="mt-4">यहाँ से हर ऐप एक ही तरह काम करता है, चाहे उसे किसी भी रास्ते से लाया गया हो।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ऐप बदलें</h3>

<p class="mt-4"><strong>Dev Mode</strong> बटन दबाएँ। आपके ऐप की फ़ाइलें दाईं ओर हैं, डेवलपर एजेंट के साथ चैट बाईं ओर है, और पेज का ऊपरी हिस्सा दिखाता है कि ऐप कहाँ ऑनलाइन है।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="डेवलपर एजेंट चैट के साथ Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">बदलाव अपने शब्दों में माँगें, जैसे Lovable में माँगते थे। एक ही संदेश में बदलाव बताएँ और यह भी कि उसे ऑनलाइन चाहते हैं। रास्ता A के न्यूट्रिशन कैलकुलेटर के लिए:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>हेडर में शीर्षक के नीचे एक छोटी पंक्ति जोड़ें: "Free for everyone. No sign-up needed." फिर लाइव ऐप अपडेट करें।</p>
</blockquote>

<p class="mt-4">एजेंट पहले दिखाता है कि वह क्या करने जा रहा है। <strong>जब तक आप Confirm &amp; Apply नहीं दबाते, कुछ नहीं बदलता।</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="डेवलपर एजेंट लागू करने से पहले बदलाव दिखाता है" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">फिर वह कोड बदलता है और लाइव ऐप अपडेट करता है। इस उदाहरण में इसमें करीब दो मिनट लगे।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="एजेंट बताता है कि बदलाव ऑनलाइन है" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="शीर्षक के नीचे नई पंक्ति के साथ कैलकुलेटर" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">ऐप अपने पते पर, बदलाव के साथ।</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">जब बदलाव को डेटाबेस चाहिए</h3>

<p class="mt-4">रास्ता B के ऐप के लिए यह इसी तरह काम करता है। इवेंट साइट के लिए:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>इवेंट में एक वैकल्पिक "Organizer" टेक्स्ट जोड़ें: उसे इवेंट के साथ सहेजें और सेट होने पर इवेंट कार्ड पर दिखाएँ। फिर लाइव ऐप अपडेट करें।</p>
</blockquote>

<p class="mt-4">इस बदलाव को डेटाबेस में नया कॉलम चाहिए, इसलिए योजना में उसके लिए एक फ़ाइल है। जब तक आप <strong>Confirm &amp; Apply</strong> नहीं दबाते, कुछ नहीं बदलता।</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="योजना में डेटाबेस बदलाव शामिल है" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">फिर वह कोड बदलता है और लाइव ऐप अपडेट करता है। इस उदाहरण में इसमें एक मिनट से थोड़ा ज़्यादा लगा।</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="बदलाव पूरा हुआ और पब्लिश हो गया" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever ने अपडेट के दौरान आपके Supabase प्रोजेक्ट में कॉलम जोड़ दिया: इवेंट की टेबल में एक कॉलम और है। <strong>आप हाथ से कुछ नहीं चलाते।</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="इवेंट टेबल में एक कॉलम और है" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">जब कोई बदलाव किसी सर्वर फ़ंक्शन को छूता है, तो अपडेट के दौरान वह फ़ंक्शन फिर से लगाया जाता है। बाकी जैसे हैं वैसे रहते हैं। जो बदलाव डेटा हटाएगा वह पहले आपको दिखाया जाता है और आपके हाँ कहने के बाद ही चलता है।</p>

<p class="mt-4">अगर आप बदलाव माँगते हैं पर उसे ऑनलाइन करने को नहीं कहते, तो एजेंट सिर्फ़ कोड बदलता है। उसे बाद में <strong>Update the app</strong> से ऑनलाइन करें।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ऐप टेस्ट करें</h3>

<p class="mt-4">उसी चैट में पूछें, और बताएँ कि क्या जाँचना है:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>लाइव ऐप टेस्ट करें: जाँचें कि "Free for everyone. No sign-up needed." पंक्ति शीर्षक के नीचे दिखती है, फिर उम्र 35, ऊँचाई 70 और वज़न 180 डालें और जाँचें कि नतीजे निकलते हैं।</p>
</blockquote>

<p class="mt-4">टेस्टर एजेंट आपका पब्लिश किया ऐप अपने ब्राउज़र में खोलता है, किसी इंसान की तरह उसमें क्लिक करता है और बताता है कि क्या काम करता है और क्या नहीं। उसे जो समस्या मिलती है वह एक इश्यू के रूप में सहेजी जाती है, जिसे आप डेवलपर एजेंट को दे सकते हैं।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="टेस्टर एजेंट की रिपोर्ट" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">टेस्टर ऑनलाइन ऐप पर काम करता है, इसलिए टेस्ट माँगने से पहले बदलाव पब्लिश करें। डेटाबेस वाले ऐप के लिए, वह आपका डेटाबेस पढ़ सकता है पर बदल नहीं सकता।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">शुरू करें, रोकें और अपडेट करें</h3>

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
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong> दबाएँ। पता वही रहता है, और रास्ता B के लिए Supabase अब भी जुड़ा है; दोबारा कुछ डालना नहीं पड़ता</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">किसी अन्य सेवा की की बदलना</td>
<td class="py-3 px-4 text-gray-800">आपके सर्वर फ़ंक्शन की कुंजियाँ: <strong>Enter the keys</strong>। अन्य कुंजियाँ: <strong>Settings</strong>, फिर <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> पहले पूछता है। पता करीब आधे मिनट में जवाब देना बंद कर देता है। आपका प्रोजेक्ट और आपका कोड छुए नहीं जाते, और रास्ता B के लिए Supabase की टेबल, फ़ंक्शन और डेटा भी नहीं।</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Take offline की पुष्टि" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ऐप को फिर शुरू करने के लिए <strong>Publish</strong> दबाएँ। पता याद रखा जाता है, और Supabase प्रोजेक्ट भी।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="उसी पते पर फिर पब्लिश करें" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">अपने ऐप को समझें</h3>

<p class="mt-4">Think4Ever आपके लाए कोड को पढ़ सकता है और उससे ऐप का <strong>Living Blueprint</strong> बना सकता है: उसकी स्क्रीन, बिज़नेस फ़्लो, डेटा, रोल और नियम। प्रोजेक्ट खोलें और <strong>Analyze my codebase</strong> दबाएँ। पूरे वॉकथ्रू के लिए देखें <a href="/hi/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">कैसे करें: मौजूदा कोड को Living Blueprint में बदलें</a>।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening रिपोर्ट बनाएँ</h2>

<p class="mt-4">आपका Lovable ऐप अब Think4Ever पर लाइव है, और आप उसे एक ही विंडो से बदल और टेस्ट कर सकते हैं। असली यूज़र को बुलाने से पहले का आखिरी चरण यह पता लगाना है कि कोड प्रोडक्शन के लिए तैयार है या नहीं। Production Hardening रिपोर्ट इसी के लिए है।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Production Hardening क्या करता है</h3>

<p class="mt-4">यह आपके कोड की समीक्षा नौ स्तंभों वाली प्रोडक्शन-रेडीनेस चेकलिस्ट के विरुद्ध करता है: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; और Privacy &amp; Compliance। यह किसी भी स्रोत के कोड पर काम करता है: Lovable जैसे वाइब-कोडिंग प्लैटफ़ॉर्म, कोडिंग एजेंट, या पारंपरिक टीमें। आपको तीन चीज़ें वापस मिलती हैं:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">समीक्षा शुरू करें</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever की ऑनबोर्डिंग स्क्रीन पर <strong>Production Hardening</strong> चुनें।</li>
<li>वही कोड इम्पोर्ट करें जो आपने पहले माइग्रेट किया था: सार्वजनिक GitHub URL पेस्ट करें (आप ब्रांच चुन सकते हैं) या ZIP अपलोड करें। चरण 1 में Lovable ने जो रिपॉजिटरी बनाई वही इस्तेमाल करें। अगर वह निजी है, तो उसे GitHub से ZIP के रूप में डाउनलोड करें (<strong>Code → Download ZIP</strong>) और वह अपलोड करें। निजी रिपॉजिटरी ZIP के रूप में ही इम्पोर्ट करनी होती हैं।</li>
<li>Think4Ever टेक स्टैक पहचानता है (उदाहरण के लिए एक React ऐप, और रास्ता B के ऐप के लिए Supabase) और कोड का विश्लेषण करके उसके बिज़नेस फ़्लो, रोल और अनुमतियाँ, और डेटा ऑब्जेक्ट का नक्शा बनाता है। यह नक्शा तैयार होने पर समीक्षा शुरू होती है।</li>
<li>हर स्तंभ के लिए एक रिव्यूअर एजेंट अपनी जाँचें पूरी करता है, और आप स्तंभ-दर-स्तंभ प्रगति देख सकते हैं। आप विंडो बंद कर सकते हैं; समीक्षा चलती रहती है।</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">रिव्यूअर क्या देखते हैं</h3>

<p class="mt-4">हर रिव्यूअर को कॉन्सेप्ट सारांश, टेक्नोलॉजी प्रोफ़ाइल, वर्कस्पेस फ़ाइल ट्री, और डिपेंडेंसी मैनिफ़ेस्ट, Dockerfile, CI कॉन्फ़िगरेशन, README और एंट्री पॉइंट जैसी मुख्य फ़ाइलें मिलती हैं। वह और फ़ाइलें माँग सकता है, आठ-आठ के अधिकतम तीन दौर तक। <code>.env</code> फ़ाइलों के मान सिर्फ़ वेरिएबल के नामों से बदल दिए जाते हैं, 400 KB से बड़ी फ़ाइलें कभी नहीं पढ़ी जातीं, और पूरी रिपॉजिटरी मॉडल को कभी नहीं भेजी जाती।</p>

<p class="mt-4">समीक्षा सिर्फ़ आपके Think4Ever वर्कस्पेस में कोड की कॉपी पर काम करती है। यह आपके कंप्यूटर या मूल रिपॉजिटरी से कभी नहीं जुड़ती। रन सारांश और हर निर्णय, अपने प्रमाण और सिफ़ारिश के साथ, आपके प्रोजेक्ट के साथ सहेजे जाते हैं।</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>आपकी कुंजियाँ समीक्षा से बाहर रहती हैं।</strong> अपने सर्वर फ़ंक्शन के लिए आपकी डाली कुंजियाँ सीधे आपके Supabase प्रोजेक्ट में गईं और Think4Ever उन्हें नहीं सहेजता, और <code>.env</code> फ़ाइलों के कोई भी मान मॉडल को कुछ भेजे जाने से पहले सिर्फ़ उनके नामों तक सीमित कर दिए जाते हैं।</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">रिपोर्ट पढ़ें</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">निष्कर्ष ठीक करें</h3>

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

<p class="mt-4">यह विकल्प प्लैटफ़ॉर्म क्रेडिट इस्तेमाल करता है। एजेंट सीधे आपके Think4Ever वर्कस्पेस की फ़ाइलों में लिखता है और, अगर प्रोजेक्ट में हों, तो बाद में मौजूदा टेस्ट या लिंट चलाता है। वह आपके लिए पुल रिक्वेस्ट नहीं खोलता और न कमिट करता है; Version Control विंडो (GitHub, GitLab या Bitbucket) से कमिट और पुश करें। फिर <strong>Update the app</strong> दबाएँ (या एजेंट से बदलाव को ऑनलाइन करने को कहें) ताकि फ़िक्स आपके लाइव पते तक पहुँचें। रास्ता B के ऐप के लिए, योजना का कोई भी डेटाबेस बदलाव अपडेट के दौरान लागू होता है, और जो कुछ डेटा हटाएगा वह पहले आपको दिखाया जाता है।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">विकल्प 2: आपका अपना कोडिंग एजेंट (MCP)</h3>

<p class="mt-4">फ़िक्स रिक्वेस्ट को Claude Code, Cursor या Codex में कॉपी करें। उसमें निष्कर्ष, प्रमाण, सुझाए गए फ़िक्स, और वे thinkMCP कॉल होते हैं जिन्हें आपका टूल पूरे नतीजे और ग्रेडिंग नियम लाने के लिए इस्तेमाल कर सकता है। आपका टूल अपने सब्सक्रिप्शन पर आपके कोड की लोकल कॉपी एडिट करता है, इसलिए कोई Think4Ever क्रेडिट इस्तेमाल नहीं होता।</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>महत्वपूर्ण:</strong> समीक्षा हमेशा आपके Think4Ever वर्कस्पेस में कोड की कॉपी का ऑडिट करती है। अगर आप चीज़ें लोकल रूप से ठीक करते हैं, तो समीक्षा दोबारा चलाने से पहले कोड फिर इम्पोर्ट करें या फ़ाइलें API से वापस लिखें। नहीं तो अगला रन पुराने कोड को ग्रेड करेगा।</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">जाँचें और हार्डन बनाए रखें</h3>

<p class="mt-4">कोई अलग सत्यापन चरण नहीं है: अगली समीक्षा ही सत्यापन है। फ़िक्स के हर दौर के बाद और हर रिलीज़ से पहले <strong>Run again</strong> दबाएँ। इससे रिग्रेशन पकड़े जाते हैं, जैसे कोड में वापस घुस आया कोई सीक्रेट या हटा दी गई कोई ऑथराइज़ेशन जाँच। पिछले रन समीक्षा इतिहास में बने रहते हैं ताकि आप समय के साथ स्कोर की तुलना कर सकें, और <strong>PDF</strong> किसी भी रिपोर्ट को अपनी टीम या ग्राहक के साथ साझा करने के लिए एक्सपोर्ट करता है।</p>

<p class="mt-4">Production Hardening कोड पढ़ता है पर ऐप को बनाता, चलाता या टेस्ट नहीं करता। दो चीज़ें इसकी पूरक हैं:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>टेस्टर एजेंट (ऐप टेस्ट करें देखें) फ़िक्स पब्लिश होने के बाद लाइव ऐप को आज़माता है।</li>
<li>बड़ी रिलीज़ से पहले पेनिट्रेशन टेस्ट, क्योंकि पेन टेस्ट चलते हुए एप्लिकेशन पर हमला करता है, जो स्थैतिक समीक्षा नहीं कर सकती।</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">हर रास्ते से क्या उम्मीद करें</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>रास्ता</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>रिपोर्ट आम तौर पर किस पर केंद्रित होती है</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>रास्ता A</strong>: डेटाबेस नहीं</td>
<td class="py-3 px-4 text-gray-800">जिन जाँचों को डेटाबेस या सर्वर चाहिए, जैसे Row Level Security, उन्हें Not applicable चिह्नित किया जाता है और स्कोर से बाहर रखा जाता है। उम्मीद करें कि फ़ोकस कॉन्फ़िगरेशन, बिल्ड और डिप्लॉय, परफ़ॉर्मेंस और फ़्रंट-एंड सुरक्षा पर रहेगा।</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>रास्ता B</strong>: Supabase, फ़ंक्शन, AI</td>
<td class="py-3 px-4 text-gray-800">पूरी चेकलिस्ट लागू होती है। आपका ऐप ब्राउज़र से Supabase से बात करता है, इसलिए क्लाइंट को उजागर डेटाबेस वाली जाँचें, जैसे Row Level Security, लागू होती हैं। पहले Security और Data &amp; Database के निष्कर्ष पढ़ें, और ध्यान से देखें कि साइन-इन हर टेबल और सर्वर फ़ंक्शन को कैसे सुरक्षित करता है।</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>सुझाव:</strong> साइन-इन से जुड़े निष्कर्ष ठीक करने के बाद पक्का करें कि आपने <strong>Left for you to do</strong> के तहत वाला मैन्युअल चरण भी कर लिया है: Supabase <strong>Authentication → URL Configuration</strong> में दोनों पते सेट करना। समीक्षा आपका कोड पढ़ती है, आपकी Supabase सेटिंग नहीं।</p>
</blockquote>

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
<span>मेरा कौन-सा रास्ता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>आपको पहले से तय नहीं करना है। इम्पोर्ट के बाद Publish App विंडो बताती है कि उसे क्या मिला। अगर उसमें Supabase का ज़िक्र है या सर्वर फ़ंक्शन सूचीबद्ध हैं, तो रास्ता B अपनाएँ; नहीं तो रास्ता A।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मेरे Lovable ऐप का डेटा भी साथ जाता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। टेबल, नियम और साइन-इन आपके अपने Supabase प्रोजेक्ट में फिर से बनते हैं, पर Lovable के डेटाबेस की रो और यूज़र अकाउंट वहीं रहते हैं। नया डेटाबेस खाली शुरू होता है, और लोग लाए गए ऐप में दोबारा साइन अप करते हैं।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>मुझे Anthropic की क्यों चाहिए?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>सिर्फ़ तब जब आपके ऐप के फ़ंक्शन Lovable का AI इस्तेमाल करते हैं। वह AI सिर्फ़ Lovable के भीतर जवाब देता है। आपकी अपनी Anthropic की से वही रिक्वेस्ट Claude से जवाब पाती हैं, और आपके फ़ंक्शन दोबारा नहीं लिखे जाते।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या Think4Ever मेरी कुंजियाँ रखता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। अपने फ़ंक्शन के लिए आपकी डाली की सीधे आपके Supabase प्रोजेक्ट में जाती है। Think4Ever उसे नहीं रखता।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>कहें "update the live app"।</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>बदलाव और उसे पब्लिश करने का अनुरोध एक ही संदेश में रखें, और एजेंट दोनों करता है। टेस्ट माँगने से पहले पब्लिश करें: टेस्टर एजेंट हमेशा उसी ऐप पर काम करता है जो ऑनलाइन है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मैं निजी रिपॉजिटरी इम्पोर्ट कर सकता हूँ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>हाँ। <strong>Connect a repository</strong> चुनें, या रिपॉजिटरी को ZIP के रूप में डाउनलोड करें और <strong>Upload a ZIP</strong> चुनें।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>मेरे ऐप को कौन-सा पता मिलता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>thinkapp.ai पर आपकी पसंद का एक नाम, HTTPS के साथ, उदाहरण के लिए <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>। आप <strong>Your own domain</strong> के तहत अपना डोमेन भी जोड़ सकते हैं।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या Think4Ever, Lovable से संबद्ध है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। हमने यह गाइड Lovable बिल्डरों को उनके ऐप Think4Ever पर लाने और यहाँ काम करते रहने में मदद करने के लिए लिखी है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>इसकी कीमत क्या है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>कोई प्लैटफ़ॉर्म शुल्क नहीं है। Think Free $0 का है और उसमें 500 क्रेडिट, एक प्रोजेक्ट शामिल हैं, और आप अपनी AI की लाते हैं। अगर आप एक से ज़्यादा ऐप ले जाते हैं, तो Think New क्रेडिट पैक 500 क्रेडिट के लिए $25 से शुरू होते हैं, असीमित प्रोजेक्ट के साथ, और आप सिर्फ़ उतना भरते हैं जितना इस्तेमाल करते हैं।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मैं Claude Code या Cursor से बनाना जारी रख सकता हूँ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>हाँ। उन्हें Think MCP Server के ज़रिए अपने प्रोजेक्ट से जोड़ें। बाहरी टूल आपके अपने सब्सक्रिप्शन पर चलते हैं और Think4Ever क्रेडिट इस्तेमाल नहीं करते।</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>अपना ऐप ले जाने को तैयार हैं?</strong> <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> पर मुफ़्त शुरू करें, <strong>Analyze existing code</strong> चुनें, और अपना Lovable प्रोजेक्ट ले आएँ।</p>
</section>
