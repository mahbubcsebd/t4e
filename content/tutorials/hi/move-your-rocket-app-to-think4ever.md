---
title: 'कैसे करें: अपना Rocket.new ऐप Think4Ever पर ले जाएँ'
seoTitle: "Rocket.new बंद हो रहा है: ऐप Think4Ever पर ले जाएँ"
date: '2026-12-03'
description: 'Rocket.new 31 दिसंबर 2026 को बंद हो रहा है। अपना Rocket.new कोड एक्सपोर्ट करें, उसे HTTPS के साथ Think4Ever पर पब्लिश करें, अपना Supabase डेटा बनाए रखें, फिर ऐप बदलें, टेस्ट करें और चलाएँ।'
seoDescription: "Rocket.new 31 दिसंबर 2026 को बंद हो रहा है। अपना कोड एक्सपोर्ट करें, Think4Ever पर HTTPS के साथ पब्लिश करें और अपना Supabase डेटा बनाए रखें।"
author: 'Sunil'
category: 'माइग्रेशन'
readTime: '10 मिनट का पठन'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">अवलोकन</h2>

<p class="mt-4">Rocket.new 31 दिसंबर 2026 को बंद हो रहा है। उसने अपने उपयोगकर्ताओं से इस तारीख से पहले अपना कोड और डेटा डाउनलोड करने को कहा है और नए प्लान बेचना बंद कर दिया है (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>)। 31 दिसंबर के बाद आपका ऐप Rocket पर ऑनलाइन रहेगा, इस पर भरोसा न करें। अगर आपने Rocket पर ऐप बनाया है, तो उससे पहले उसे नया घर चाहिए।</p>

<p class="mt-4">Think4Ever आपका पहले से मौजूद कोड लेकर उसे वापस ऑनलाइन कर देता है, आम तौर पर एक से दो मिनट में। कुछ भी शुरू से दोबारा नहीं बनता: <strong>आप अपना कोड लाते हैं, Publish दबाते हैं, और आपका ऐप अपने नए पते पर HTTPS के साथ चलता है</strong>। अगर आपका ऐप अपना डेटा Supabase में रखता है, तो वह आपके अपने Supabase प्रोजेक्ट में ही रहता है और उसी डेटा के साथ काम करता रहता है।</p>

<p class="mt-4">ऐप ऑनलाइन होने के बाद आप सरल शब्दों में कहकर उसे बनाते रहते हैं। डेवलपर एजेंट कोड बदलता है और लाइव ऐप अपडेट करता है, टेस्टर एजेंट उसे किसी विज़िटर की तरह जाँचता है, और Think4Ever आपके कोड को <strong>Living Blueprint</strong> में बदल सकता है: आपके ऐप की हर स्क्रीन, बिज़नेस फ़्लो, नियम और डेटा ऑब्जेक्ट का नक्शा।</p>

<p class="mt-4">यह गाइड तीन रास्ते बताती है। वह चुनें जो आपके ऐप पर फ़िट बैठे:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>रास्ता 1: आपके Rocket ऐप में डेटाबेस नहीं है।</strong> एक साइट, एक स्टोरफ़्रंट या एक लैंडिंग पेज। आप कोड लाते हैं और Publish दबाते हैं। जोड़ने के लिए कोई अकाउंट नहीं और डालने के लिए कुछ नहीं।</li>
<li><strong>रास्ता 2: आपका Rocket ऐप Supabase डेटाबेस इस्तेमाल करता है।</strong> आप कोड लाते हैं, एक क्लिक से अपना Supabase अकाउंट जोड़ते हैं और Publish दबाते हैं। आपका डेटा नहीं हिलता।</li>
<li><strong>रास्ता 3: आपके पास लाने के लिए कोड नहीं है, या आप नए सिरे से शुरू करना चाहते हैं।</strong> ऐप को अपने शब्दों में बताएँ। Think4Ever उसे डिज़ाइन करता है, Next.js और Supabase पर बनाता है और ऑनलाइन करता है।</li>
</ul>

<p class="mt-4">तीनों रास्ते एक ही जगह खत्म होते हैं: एक ऑनलाइन ऐप जिसे आप एक ही विंडो से बदल, टेस्ट, रोक और शुरू कर सकते हैं। वह हिस्सा तीनों रास्तों के बाद एक बार बताया गया है।</p>

<p class="mt-4"><strong>आखिरी हफ़्ते का इंतज़ार न करें।</strong> अपना कोड अभी Rocket से एक्सपोर्ट कर लें, भले ही उसे बाद में ले जाएँ। Think4Ever, Rocket से संबद्ध नहीं है; हमने यह गाइड Rocket बिल्डरों को उनके ऐप चालू रखने में मदद करने के लिए लिखी है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">शुरू करने से पहले: अपना कोड Rocket से निकालें</h2>

<p class="mt-4">Think4Ever आपके ऐप का कोड दो में से किसी भी रूप में इम्पोर्ट करता है:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>आपके Rocket प्रोजेक्ट से डाउनलोड की हुई <strong>ZIP</strong>।</li>
<li>एक <strong>GitHub रिपॉजिटरी</strong>, अगर आपने Rocket में GitHub सिंक चालू किया था। सार्वजनिक और निजी, दोनों रिपॉजिटरी चलती हैं।</li>
</ul>

<p class="mt-4">31 दिसंबर से पहले इनमें से कोई एक इस्तेमाल करें। हो सके तो GitHub सिंक इस्तेमाल करें: Rocket की ZIP में डेटाबेस सेटअप का कुछ हिस्सा छूट सकता है, और आपकी अपलोड की फ़ाइल .zip ही होनी चाहिए। अगर कुछ गायब है, तो Think4Ever बताता है कि क्या, और जब ठीक हो सके तो कैसे ठीक करें यह भी सुझाता है। Rocket पर कोड डाउनलोड और GitHub सिंक पेड-प्लान के फ़ीचर हैं। अगर आप Rocket के मुफ़्त प्लान पर थे और एक्सपोर्ट नहीं कर सकते, तो <strong>रास्ता 3</strong> अपनाएँ और अपने ऐप का वर्णन करें।</p>

<p class="mt-4">अगर आपका ऐप Supabase इस्तेमाल करता है, तो डेटाबेस से कुछ एक्सपोर्ट नहीं करना है। डेटाबेस, आपके यूज़र और आपकी फ़ाइलें पहले से आपके अपने Supabase प्रोजेक्ट में हैं, और ऐप Think4Ever से उससे फिर जुड़ जाता है।</p>

<p class="mt-4">फिर <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> पर Think4Ever के लिए साइन अप करें। मुफ़्त प्लान, Think Free, में कोई प्लैटफ़ॉर्म शुल्क नहीं है और उसमें 500 क्रेडिट शामिल हैं। आपके रखे हर प्रोजेक्ट में हर महीने 90 क्रेडिट लगते हैं। Think Free में एक प्रोजेक्ट बिना शुल्क शामिल है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">रास्ता 1: डेटाबेस के बिना Rocket ऐप</h2>

<p class="mt-4">ऐसे ऐप के लिए जो सर्वर पर कोई डेटा नहीं रखता: एक साइट, एक स्टोरफ़्रंट, एक लैंडिंग पेज। यह उदाहरण एक केक शॉप की साइट को ले जाता है। इम्पोर्ट से ऑनलाइन तक कुछ मिनट लगते हैं, और जोड़ने के लिए कोई अकाउंट नहीं है।</p>

<p class="mt-4"><strong>Think4Ever खुद क्या करता है:</strong> Rocket के एक्सपोर्ट को पहचानता है, एक पता सुझाता है और जाँचता है कि वह खाली है, ऐप बनाता है, उसे HTTPS वाला पता देता है और ऑनलाइन करता है।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 1: कोड लाएँ</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Analyze existing code चुनें।</strong> <strong>Create New Project</strong> दबाएँ। पहली स्क्रीन पर <strong>Analyze existing code</strong> चुनें।</li>
<li><strong>चुनें कि कोड कहाँ से आता है:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, या निजी के लिए <strong>Connect a repository</strong>।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="चुनें कि कोड कहाँ से आता है" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>रिपॉजिटरी का पता पेस्ट करें, या ZIP चुनें, और Import दबाएँ।</strong> इम्पोर्ट में कुछ सेकंड लगते हैं।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="रिपॉजिटरी या ZIP इम्पोर्ट करें" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 2: पब्लिश करें</h3>

<p class="mt-4">कोड आ जाने पर <strong>Publish App</strong> विंडो अपने आप खुलती है। उसे पहले से पता है कि उसे क्या मिला: Rocket से आया एक Next.js ऐप। पते के लिए एक नाम भरा हुआ है; चाहें तो बदलें। फ़ील्ड के नीचे की पंक्ति तुरंत बताती है कि पता खाली है या नहीं।</p>

<p class="mt-4"><strong>Other settings</strong> उन सेवाओं की कुंजियों के लिए हैं जिन्हें आपका ऐप इस्तेमाल कर सकता है, जैसे एनालिटिक्स। अगर आपका ऐप किसी का इस्तेमाल नहीं करता तो फ़ील्ड खाली छोड़ दें। <strong>Publish</strong> दबाएँ।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="पते के नाम के साथ Publish App विंडो" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">विंडो हर चरण दिखाती है। इसमें एक से दो मिनट लगते हैं। आप विंडो बंद कर सकते हैं; पब्लिशिंग चलती रहती है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="पब्लिशिंग की प्रगति, चरण-दर-चरण" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 3: आपका ऐप ऑनलाइन है</h3>

<p class="mt-4">विंडो पता दिखाती है। <strong>Open</strong> ऐप खोलता है, <strong>Copy</strong> पता कॉपी करता है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="ऐप ऑनलाइन है" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="अपने नए पते पर केक शॉप" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">केक शॉप, Rocket से लाई गई, अपने नए पते पर।</figcaption>
</figure>

<p class="mt-4">आपका ऐप आ गया। उसे बदलने, टेस्ट करने, या रोकने और शुरू करने के लिए नीचे <strong>माइग्रेशन के बाद</strong> पर जाएँ। अगर आपके ऐप को बाद में डेटा सहेजना है, जैसे कॉन्टैक्ट फ़ॉर्म, तो डेवलपर एजेंट से उसके लिए कहें: वह Supabase सुझाएगा, और उसके बाद ऐप रास्ता 2 की तरह काम करता है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">रास्ता 2: Supabase डेटाबेस वाला Rocket ऐप</h2>

<p class="mt-4">Rocket से बने ऐसे ऐप के लिए जो अपना डेटा Supabase में रखता है। वह नए पते से उसी डेटा के साथ काम करता रहता है। यह उदाहरण एक टास्क मैनेजर को ले जाता है।</p>

<p class="mt-4"><strong>आपका डेटा नहीं हिलता।</strong> आपका डेटाबेस, आपके यूज़र और आपकी फ़ाइलें आपके अपने Supabase प्रोजेक्ट में रहती हैं। माइग्रेशन से उसमें कुछ नहीं बदलता।</p>

<p class="mt-4"><strong>Think4Ever खुद क्या करता है:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Rocket के एक्सपोर्ट को और ऐप को क्या चाहिए यह पहचानता है।</li>
<li>आपके Supabase प्रोजेक्ट का पता और की भरता है। कुछ कॉपी नहीं करना है और कोई SQL नहीं चलानी है।</li>
<li>वहाँ जो टेबल और डेटा हैं उन्हें जैसा है वैसा छोड़ता है।</li>
<li>ऐप बनाता है, उसे HTTPS वाला पता देता है और ऑनलाइन करता है।</li>
<li>बाद में, जब किसी बदलाव को नई टेबल या कॉलम चाहिए, तो अपडेट के दौरान उसे आपके Supabase प्रोजेक्ट में जोड़ता है।</li>
</ul>

<p class="mt-4"><strong>आपको क्या चाहिए:</strong> आपके ऐप का कोड (Rocket की ZIP, या उसकी GitHub रिपॉजिटरी) और वह Supabase अकाउंट जो आपका ऐप पहले से इस्तेमाल करता है। आप Supabase में एक बार साइन इन करते हैं।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 1: कोड लाएँ</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Create New Project</strong> दबाएँ। पहली स्क्रीन पर <strong>Analyze existing code</strong> चुनें।</li>
<li>चुनें कि कोड कहाँ से आता है: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, या निजी के लिए <strong>Connect a repository</strong>।</li>
<li>फ़ाइल चुनें और <strong>Import</strong> दबाएँ। इम्पोर्ट में कुछ सेकंड लगते हैं।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="ऐप का कोड इम्पोर्ट करें" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 2: Supabase जोड़ें और पब्लिश करें</h3>

<p class="mt-4">कोड आ जाने पर <strong>Publish App</strong> विंडो अपने आप खुलती है। पहली पंक्ति बताती है कि उसे क्या मिला: Rocket से आया एक Next.js ऐप, Supabase के साथ।</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>पता चुनें।</strong> एक नाम पहले से भरा है; चाहें तो बदलें। फ़ील्ड के नीचे की पंक्ति तुरंत बताती है कि पता खाली है या नहीं।</li>
<li><strong>Connect Supabase दबाएँ।</strong> एक Supabase विंडो खुलती है। माँगे जाने पर साइन इन करें, अपना ऑर्गनाइज़ेशन चुनें और <strong>Authorize</strong> दबाएँ। विंडो अपने आप बंद हो जाती है।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Publish App विंडो से Supabase जोड़ें" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">वह ऑर्गनाइज़ेशन चुनें जिसमें आपके ऐप का प्रोजेक्ट है। Supabase एक समय में एक ऑर्गनाइज़ेशन के लिए एक्सेस देता है। अगर आपने कोई दूसरा चुना, तो विंडो बताती है और <strong>Connect again</strong> सुझाती है।</p>

<p class="mt-4">अब विंडो आपका Supabase प्रोजेक्ट दिखाती है। उसका पता और उसकी की आपके लिए भर दी गई हैं, और ऐप की टेबल अपनी जगह मिल जाती हैं। अगर ऑर्गनाइज़ेशन में कई Supabase प्रोजेक्ट हैं, तो वह चुनें जो यह ऐप इस्तेमाल करता है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase प्रोजेक्ट जुड़ा, टेबल मिलीं" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> आपके ऐप की इस्तेमाल की जा सकने वाली अन्य सेवाओं की कुंजियों के लिए हैं। अगर आपका ऐप किसी का इस्तेमाल नहीं करता तो फ़ील्ड खाली छोड़ दें।</li>
<li><strong>Publish दबाएँ।</strong> विंडो हर चरण दिखाती है। इसमें एक से दो मिनट लगते हैं। आप विंडो बंद कर सकते हैं; पब्लिशिंग चलती रहती है।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Supabase के साथ ऐप पब्लिश हो रहा है" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 3: आपका ऐप ऑनलाइन है</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="टास्क मैनेजर ऑनलाइन है" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="अपने नए पते पर टास्क मैनेजर" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">टास्क मैनेजर अपने नए पते पर, उसी डेटा के साथ जो उसमें पहले था।</figcaption>
</figure>

<p class="mt-4">आप Supabase को एक बार जोड़ते हैं। आपका अगला ऐप सिर्फ़ पूछेगा कि वह कौन-सा Supabase प्रोजेक्ट इस्तेमाल करता है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">रास्ता 3: वर्णन से नए सिरे से शुरू करें</h2>

<p class="mt-4">उन Rocket बिल्डरों के लिए जिनके पास एक्सपोर्ट करने को कोड नहीं है, या जो अपना ऐप साफ़-सुथरे ढंग से फिर बनाना चाहते हैं। आप ऐप का वर्णन करते हैं; Think4Ever उसे डिज़ाइन करता है, Next.js और Supabase पर लिखता है, उसका डेटाबेस सेट करता है और उसे ऑनलाइन करता है। यह उदाहरण कंपनी के वर्कशॉप डे का एक साइन-अप पेज है।</p>

<p class="mt-4"><strong>आपको क्या चाहिए:</strong> एक Supabase अकाउंट जिसमें एक प्रोजेक्ट हो। मुफ़्त वाला काफ़ी है। आप उसमें एक बार साइन इन करते हैं; उससे कुछ कॉपी नहीं करना है और कोई SQL नहीं चलानी है।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 1: ऐप का वर्णन करें</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Create New Project</strong> दबाएँ। पहली स्क्रीन पर <strong>Design from intent</strong> चुनें।</li>
<li>अपने शब्दों में लिखें कि ऐप को क्या करना चाहिए। अगर आप अपना Rocket ऐप फिर बना रहे हैं, तो वर्णन करें कि वह क्या करता है: उसके पेज, विज़िटर क्या कर सकते हैं, और वह क्या सहेजता है।</li>
<li><strong>Where the app will run</strong> के तहत <strong>Next.js + Supabase</strong> चुनें, और <strong>Continue</strong> दबाएँ।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="ऐप का वर्णन करें और चुनें कि वह कहाँ चलेगा" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">इस उदाहरण में इस्तेमाल किया गया वर्णन:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>कंपनी के वर्कशॉप डे के लिए एक साइन-अप ऐप। विज़िटर पेज खोलता है, इवेंट (उसका नाम, तारीख और जगह) देखता है और एक फ़ॉर्म से साइन अप करता है: नाम, ईमेल, वह किस सेशन में शामिल होगा (सुबह, दोपहर या दोनों) और एक छोटा नोट। फ़ॉर्म के नीचे सभी को साइन-अप की सूची दिखती है, नवीनतम पहले। दूसरा पेज, Summary, दिखाता है कि हर सेशन में कितने लोग शामिल हो रहे हैं और साइन-अप की कुल संख्या। कोई साइन इन नहीं करता।</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 2: कुछ सवालों के जवाब दें</h3>

<p class="mt-4">असिस्टेंट वर्णन पढ़ता है और वह सब पूछता है जो उसमें खुला रह गया है। कोई जवाब चुनें, अपना जोड़ें, या <strong>Let AI decide</strong> टिक करें। <strong>Submit Answers</strong> दबाएँ।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="असिस्टेंट के सवाल" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">फिर वह वे आवश्यकताएँ दिखाता है जिनसे वह बनाएगा। जो नहीं चाहिए उसे अनटिक करें और <strong>Approve &amp; Build</strong> दबाएँ।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 3: ब्लूप्रिंट और स्क्रीन डिज़ाइन</h3>

<p class="mt-4">Think4Ever ऐप का ब्लूप्रिंट बनाता है: उसकी स्क्रीन, बिज़नेस फ़्लो, डेटा, रोल और नियम। आप उसे बनते हुए देख सकते हैं; इस उदाहरण में तीन मिनट से कम लगे। हर स्क्रीन एक कार्ड है जिसमें उसके टेक्स्ट, फ़ील्ड और बटन हैं।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="ऐप का ब्लूप्रिंट" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>UI Designs</strong> टैब खोलें और <strong>Build UI screens</strong> दबाएँ।</li>
<li>थीम चुनें और <strong>Create Design</strong> दबाएँ। स्क्रीन पूरी होते ही टैब में दिखने लगती हैं।</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="UI Designs टैब में स्क्रीन डिज़ाइन" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> उन्हें एक ऐसे ऐप के रूप में खोलता है जिसमें आप क्लिक करके घूम सकते हैं, डेस्कटॉप, टैबलेट या फ़ोन पर।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 4: ऐप बनाएँ</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Dev Mode</strong> बटन दबाएँ।</li>
<li><strong>What's next?</strong> विंडो में <strong>Develop the app</strong> दबाएँ और <strong>Think4Ever Agents</strong> चुनें। आप Think MCP Server के ज़रिए डिज़ाइन Claude Code, Cursor या Codex को भी दे सकते हैं।</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="चुनें कि ऐप कैसे बनाना है" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Draft plan</strong> दबाएँ। प्लान देखें और <strong>Confirm and run</strong> दबाएँ।</li>
</ol>

<p class="mt-4">एजेंट ब्लूप्रिंट और डिज़ाइन से पूरा ऐप चरण-दर-चरण लिखते हैं। इस उदाहरण में आठ मिनट लगे।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">चरण 5: पब्लिश करें</h3>

<p class="mt-4">ऐप बन जाने पर <strong>Publish App</strong> विंडो अपने आप खुलती है। उसे आपसे दो चीज़ें चाहिए: आपके ऐप का पता, और आपका Supabase प्रोजेक्ट। <strong>Connect Supabase</strong> दबाएँ, साइन इन करें, अपना ऑर्गनाइज़ेशन चुनें और <strong>Authorize</strong> दबाएँ, जैसा रास्ता 2 में किया था।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Supabase के साथ Publish App विंडो" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Publish</strong> दबाएँ। Think4Ever आपके Supabase प्रोजेक्ट में ऐप की टेबल बनाता है, ऐप बनाता है और उसे ऑनलाइन करता है। इसमें एक से दो मिनट लगते हैं।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="अपने पते पर वर्कशॉप साइन-अप ऐप" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">वर्कशॉप साइन-अप ऐप अपने पते पर। विज़िटर फ़ॉर्म से जो भेजते हैं वह आपके Supabase प्रोजेक्ट में सहेजा जाता है।</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">माइग्रेशन के बाद: अपना ऐप बदलें, टेस्ट करें और चलाएँ</h2>

<p class="mt-4">यहाँ से हर ऐप एक ही तरह काम करता है, चाहे उसे किसी भी रास्ते से लाया गया हो।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ऐप बदलें</h3>

<p class="mt-4"><strong>Dev Mode</strong> बटन दबाएँ। आपके ऐप की फ़ाइलें दाईं ओर हैं, डेवलपर एजेंट के साथ चैट बाईं ओर है, और पेज का ऊपरी हिस्सा दिखाता है कि ऐप कहाँ ऑनलाइन है।</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="डेवलपर एजेंट चैट के साथ Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">बदलाव अपने शब्दों में माँगें। एक ही संदेश में बदलाव बताएँ और यह भी कि उसे ऑनलाइन चाहते हैं:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>टास्क में एक वैकल्पिक नियत तारीख जोड़ें: नए टास्क के फ़ॉर्म में "Due date" नाम का एक तारीख फ़ील्ड, जो टास्क के साथ सहेजा जाए और सूची में टास्क के बगल में दिखे। फिर लाइव ऐप अपडेट करें।</p>
</blockquote>

<p class="mt-4">एजेंट पहले दिखाता है कि वह क्या करने जा रहा है। <strong>जब तक आप Confirm &amp; Apply नहीं दबाते, कुछ नहीं बदलता।</strong> फिर वह कोड बदलता है और लाइव ऐप अपडेट करता है। छोटा बदलाव आम तौर पर करीब दो मिनट में ऑनलाइन हो जाता है।</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="डेवलपर एजेंट लागू करने से पहले बदलाव दिखाता है" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">जब किसी बदलाव को डेटाबेस में नया कॉलम चाहिए, तो Think4Ever अपडेट के दौरान उसे आपके Supabase प्रोजेक्ट में जोड़ देता है। आप हाथ से कुछ नहीं चलाते। आपके ऐप की पहले से मौजूद टेबल और डेटा को अपडेट कभी नहीं छूता, और जो बदलाव डेटा हटाएगा वह पहले आपको दिखाया जाता है और आपके हाँ कहने के बाद ही चलता है।</p>

<p class="mt-4">अगर आप बदलाव माँगते हैं पर उसे ऑनलाइन करने को नहीं कहते, तो एजेंट सिर्फ़ कोड बदलता है। उसे बाद में <strong>Update the app</strong> से ऑनलाइन करें।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ऐप टेस्ट करें</h3>

<p class="mt-4">उसी चैट में पूछें:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>लाइव ऐप टेस्ट करें: नियत तारीख के साथ एक टास्क जोड़ें, जाँचें कि वह अपनी नियत तारीख के साथ सूची में दिखता है, और डेटाबेस में जाँचें कि वह सहेजा गया।</p>
</blockquote>

<p class="mt-4">टेस्टर एजेंट आपका पब्लिश किया ऐप अपने ब्राउज़र में खोलता है, उसे किसी इंसान की तरह इस्तेमाल करता है, डेटाबेस में झाँकता है और बताता है कि क्या काम करता है और क्या नहीं। उसे जो समस्या मिलती है वह एक इश्यू के रूप में सहेजी जाती है, जिसे आप डेवलपर एजेंट को दे सकते हैं।</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="टेस्टर एजेंट की रिपोर्ट" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">टेस्टर ऑनलाइन ऐप पर काम करता है, इसलिए टेस्ट माँगने से पहले बदलाव पब्लिश करें। वह सिर्फ़ आपका ऐप खोलता है, और डेटाबेस पढ़ सकता है पर बदल नहीं सकता।</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">शुरू करें, रोकें और अपडेट करें</h3>

<p class="mt-4">सब कुछ एक ही विंडो, <strong>Publish App</strong>, में है। Dev Mode में वह <strong>Run</strong> मेन्यू में है; Design Mode में <strong>MCP &amp; Tools</strong> के तहत।</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Run मेन्यू में Publish App" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800"><strong>Publish</strong> दबाएँ। पता वही रहता है, और Supabase अब भी जुड़ा है; दोबारा कुछ डालना नहीं पड़ता</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">चल रहा पब्लिश रोकना</td>
<td class="py-3 px-4 text-gray-800">प्रगति दृश्य में <strong>Stop</strong> दबाएँ</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">देखना कि ऐप ऑनलाइन है या नहीं</td>
<td class="py-3 px-4 text-gray-800">Dev Mode का ऊपरी हिस्सा देखें, या एजेंट से पूछें: "is my app online?"</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, फिर <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> पहले पूछता है। पता करीब आधे मिनट में जवाब देना बंद कर देता है। आपका प्रोजेक्ट, आपका कोड और Supabase में आपका डेटा छुए नहीं जाते। ऐप को फिर शुरू करने के लिए <strong>Publish</strong> दबाएँ; पता और Supabase प्रोजेक्ट याद रखे जाते हैं।</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Take offline की पुष्टि" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">अपने ऐप को समझें</h3>

<p class="mt-4">Think4Ever आपके लाए कोड को पढ़ सकता है और उससे ऐप का <strong>Living Blueprint</strong> बना सकता है: उसकी स्क्रीन, बिज़नेस फ़्लो, डेटा, रोल और नियम। प्रोजेक्ट खोलें और <strong>Analyze my codebase</strong> दबाएँ। ब्लूप्रिंट से आप हर स्क्रीन का डिज़ाइन भी पा सकते हैं: <strong>UI Designs</strong> खोलें और <strong>Build UI screens</strong> दबाएँ। पूरे वॉकथ्रू के लिए देखें <a href="/hi/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">कैसे करें: मौजूदा कोड को Living Blueprint में बदलें</a>।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">सुझाव और अक्सर पूछे जाने वाले प्रश्न</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>अभी एक्सपोर्ट करें।</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket ने अपने उपयोगकर्ताओं से 31 दिसंबर से पहले अपना कोड और डेटा डाउनलोड करने को कहा है। अपना कोड अभी निकाल लें, भले ही उसे बाद में ले जाएँ।</p>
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
<p>बदलाव और उसे पब्लिश करने का अनुरोध एक ही संदेश में रखें, और एजेंट दोनों करता है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>टेस्ट करने से पहले पब्लिश करें।</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>टेस्टर एजेंट हमेशा उसी ऐप पर काम करता है जो ऑनलाइन है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या Think4Ever, Rocket से संबद्ध है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। Rocket ने घोषणा की है कि वह 31 दिसंबर 2026 को बंद हो जाएगा, और हमने यह गाइड उसके बिल्डरों को उनके ऐप ले जाने में मदद करने के लिए लिखी है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या मेरा डेटा हिलता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। अगर आपका ऐप Supabase इस्तेमाल करता है, तो आपका डेटाबेस, यूज़र और फ़ाइलें आपके अपने Supabase प्रोजेक्ट में रहती हैं। Think4Ever ऐप को उससे जोड़ देता है और मौजूदा टेबल और डेटा को जैसा है वैसा छोड़ता है।</p>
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
<p>हाँ। <strong>Connect a repository</strong> चुनें, या Rocket से डाउनलोड की हुई ZIP अपलोड करें।</p>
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
<p>thinkapp.ai पर आपकी पसंद का एक नाम, HTTPS के साथ, उदाहरण के लिए <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>। आप <strong>Your own domain</strong> के तहत अपना डोमेन भी जोड़ सकते हैं।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>अगर मेरे Rocket ऐप में डेटाबेस नहीं था और मैं बाद में जोड़ना चाहूँ तो?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>डेवलपर एजेंट से वह माँगें जो आपको चाहिए, उदाहरण के लिए संदेश सहेजने वाला कॉन्टैक्ट फ़ॉर्म। वह Supabase सुझाएगा, और उसके बाद ऐप रास्ता 2 की तरह काम करता है।</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>मैं Rocket के मुफ़्त प्लान पर था और अपना कोड एक्सपोर्ट नहीं कर सकता। क्या मैं फिर भी ले जा सकता हूँ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>हाँ। रास्ता 3 अपनाएँ: बताएँ कि आपका ऐप क्या करता है, और Think4Ever उसे Next.js और Supabase पर फिर डिज़ाइन और बिल्ड करता है।</p>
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
<p>कोई प्लैटफ़ॉर्म शुल्क नहीं है। Think Free $0 का है और उसमें 500 क्रेडिट, एक प्रोजेक्ट शामिल हैं, और आप अपनी AI की लाते हैं। अगर आप एक से ज़्यादा ऐप ले जाते हैं, तो Think New क्रेडिट पैक 500 क्रेडिट के लिए $25 से शुरू होते हैं, अधिकतम 10 प्रोजेक्ट के साथ, और आप सिर्फ़ उतना भरते हैं जितना इस्तेमाल करते हैं। आपके रखे हर प्रोजेक्ट में हर महीने 90 क्रेडिट लगते हैं।</p>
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

<p class="mt-8 text-gray-600"><strong>अपना ऐप ले जाने को तैयार हैं?</strong> <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> पर मुफ़्त शुरू करें, <strong>Analyze existing code</strong> चुनें, और 31 दिसंबर से पहले अपना Rocket ऐप ले आएँ।</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">अक्सर पूछे जाने वाले प्रश्न</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket.new कब बंद हो रहा है, और मैं अब भी क्या कर सकता हूँ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new 31 दिसंबर 2026 को बंद हो रहा है। उसने अपने उपयोगकर्ताओं से इस तारीख से पहले अपना कोड और डेटा डाउनलोड करने को कहा है और नए प्लान बेचना बंद कर दिया है। 31 दिसंबर तक आप अपना कोड एक्सपोर्ट कर सकते हैं; उसके बाद आपका ऐप Rocket पर ऑनलाइन रहेगा, इस पर भरोसा न करें।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>मैं अपना कोड Rocket.new से कैसे निकालूँ?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>अपने Rocket प्रोजेक्ट से ZIP डाउनलोड करें, या GitHub सिंक इस्तेमाल करें और रिपॉजिटरी इम्पोर्ट करें, सार्वजनिक या निजी। GitHub सिंक ज़्यादा सुरक्षित विकल्प है, क्योंकि Rocket की ZIP में डेटाबेस सेटअप का कुछ हिस्सा छूट सकता है। Rocket पर कोड डाउनलोड और GitHub सिंक पेड-प्लान के फ़ीचर हैं; मुफ़्त प्लान पर इसके बजाय अपने ऐप का वर्णन करें (रास्ता 3)।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>क्या ले जाने पर मेरा Supabase डेटा खो जाता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>नहीं। डेटाबेस, आपके यूज़र और आपकी फ़ाइलें पहले से आपके अपने Supabase प्रोजेक्ट में हैं। ऐप Think4Ever से उससे फिर जुड़ जाता है, इसलिए आपका डेटा नहीं हिलता और उसी डेटा के साथ काम करता रहता है।</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>माइग्रेशन में कितना समय लगता है, और क्या मेरा ऐप दोबारा बनता है?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>आम तौर पर एक से दो मिनट। कुछ भी शुरू से दोबारा नहीं बनता: आप अपना कोड लाते हैं, Publish दबाते हैं, और आपका ऐप अपने नए पते पर HTTPS के साथ चलता है।</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever की तुलना अन्य AI ऐप बिल्डर से करें</a></p>
</section>
