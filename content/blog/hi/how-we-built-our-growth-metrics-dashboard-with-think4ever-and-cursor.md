---
title: "think4ever और Cursor से ग्रोथ मेट्रिक्स डैशबोर्ड बनाना"
description: "think4ever में सिस्टम डिज़ाइन करें, Cursor को बिल्ड ब्रीफ़ दें और डिज़ाइन से परिणाम जांचें। जानें हमने दो दिनों में अपना ग्रोथ मेट्रिक्स डैशबोर्ड कैसे बनाया।"
date: "17 नवंबर 2026"
readTime: "8 मिनट का पठन"
category: "प्रोडक्ट"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>think4ever में हर आंतरिक टूल think4ever में एक डिज़ाइन के रूप में शुरू होता है और किसी AI कोडिंग एजेंट द्वारा लिखे गए कोड के रूप में समाप्त होता है। हम think4ever में सिस्टम डिज़ाइन करते हैं, फिर काम के लिए जो भी एजेंट उपयुक्त हो उसे बिल्ड ब्रीफ़ सौंपते हैं: Codex, Claude या, इस पोस्ट में, Cursor।</p>
<p class="mt-4">यहाँ एक वास्तविक उदाहरण है: वह डैशबोर्ड जिसका उपयोग हमारी लीडरशिप टीम यह देखने के लिए करती है कि think4ever कैसे बढ़ रहा है। यह हमारे <a href="/hi/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think में डिज़ाइन करें, Codex में कोड करें</a> ट्यूटोरियल के समान पैटर्न का पालन करता है, जिसमें कोड Cursor लिखता है।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="तैयार डैशबोर्ड: हर डेटा स्रोत एक ही स्थान पर।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">तैयार डैशबोर्ड: हर डेटा स्रोत एक ही स्थान पर।</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">समस्या: हमारे आँकड़े आठ स्थानों पर बिखरे थे</h2>
<p>हमारा ग्रोथ डेटा आठ टूल्स में फैला हुआ था, जिनमें से प्रत्येक फ़नल के एक अलग हिस्से को मापता था, ओवरलैपिंग आँकड़ों के साथ और उन्हें डी-डुप्लिकेट करने का कोई आसान तरीका नहीं था। लीडरशिप अधिग्रहण और रूपांतरण की प्रगति का एक ही दृश्य देखना चाहती थी, और यह जानना चाहती थी कि सबसे बड़ी रुकावट कहाँ है — उस क्षण से जब कोई विज्ञापन देखता है और उस क्षण तक जब वह प्रोजेक्ट बनाता है।</p>
<p class="mt-4">इसलिए हमने एक ऐसा एकल डैशबोर्ड बनाने का लक्ष्य रखा जो:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>हर महीने नए खातों और विज्ञापन इम्प्रेशन से लेकर प्रोजेक्ट बनाने तक पूरे फ़नल को ट्रैक करे</li>
<li>प्लेटफ़ॉर्म के अनुसार विज्ञापन खर्च और चैनल के अनुसार लैंडिंग पेज विज़िट दिखाए</li>
<li>HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn और Google Ads से डेटा लाए</li>
<li>कंपनी के सिंगल साइन-ऑन के साथ केवल हमारी टीम को साइन इन करने दे</li>
</ul>
<p class="mt-4">अंदर, प्रत्येक व्यक्ति की तीन भूमिकाओं में से एक होती है:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">भूमिका</th><th class="py-3 px-4 font-bold border-b border-gray-200">कौन</th><th class="py-3 px-4 font-bold border-b border-gray-200">वे क्या कर सकते हैं</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">वह टीम जो डैशबोर्ड बनाती है</td><td class="py-3 px-4">सब कुछ: डेटा स्रोतों को कनेक्ट और सिंक करना, डेटा संपादित करना और लीडरशिप के लिए मेट्रिक्स तैयार करना</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">लीडरशिप और कोई भी जिसे आँकड़ों की आवश्यकता है</td><td class="py-3 px-4">हर मेट्रिक देखें</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">मार्केटिंग टीम</td><td class="py-3 px-4">वह सब कुछ जो एक रीडर कर सकता है, साथ ही विज्ञापन लोडर: एक बार विज्ञापन अपलोड करें और उसे Meta, LinkedIn और Google Ads पर प्रकाशित करें</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">चरण 1: इसे think4ever में डिज़ाइन करें</h2>
<p>हमने कोड एडिटर में शुरुआत नहीं की। हमने think4ever में "Design from intent" से शुरुआत की।</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>लक्ष्य का वर्णन करें।</strong> हमने वे मेट्रिक्स लिखे जो हम चाहते थे, उन्हें अनुभागों में कैसे विभाजित करना है, डैशबोर्ड का उपयोग कौन करेगा और "पूर्ण" कैसा दिखता है।</li>
<li><strong>बड़े निर्णयों को पहले तय करें।</strong> think4ever ने खुले प्रश्नों को पहले ही सामने रखा: डेटा कितनी बार रिफ्रेश होता है, कौन-सा डेटाबेस उपयोग करना है, सक्रिय उपयोगकर्ता को कैसे परिभाषित करना है और प्रत्येक डेटा स्रोत को कैसे कनेक्ट करना है।</li>
<li><strong>आवश्यकताओं के प्रश्नों का उत्तर दें।</strong> तीन दौर में हमने मेट्रिक परिभाषाएँ, दिनांक सीमाएँ और एक्सेस नियम तय किए। हमने AI को केवल वहाँ निर्णय लेने दिया जहाँ विकल्प मायने नहीं रखता था।</li>
<li><strong>ब्लूप्रिंट को स्वीकृत करें।</strong> हमने लक्ष्यों, भूमिकाओं, नियमों, वर्कफ़्लो और तकनीकी निर्णयों की समीक्षा की, फिर Approve &amp; Build पर क्लिक किया।</li>
<li><strong>स्क्रीन की समीक्षा करें।</strong> think4ever ने साइन-इन से लेकर टाइमलाइन नोट्स तक सभी नौ स्क्रीन जनरेट किए। हमने उन्हें Preview Designs में जांचा और कोई भी कोड लिखने से पहले कमियों को ठीक किया।</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="आवश्यकताएँ: लक्ष्य, भूमिकाएँ और फ़ीचर, किसी भी कोड से पहले तय।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">आवश्यकताएँ: लक्ष्य, भूमिकाएँ और फ़ीचर, किसी भी कोड से पहले तय।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="think4ever में ब्लूप्रिंट: डैशबोर्ड की हर स्क्रीन और ब्लॉक।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever में ब्लूप्रिंट: डैशबोर्ड की हर स्क्रीन और ब्लॉक।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="समीक्षा के लिए तैयार नौ जनरेट की गई स्क्रीन।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">समीक्षा के लिए तैयार नौ जनरेट की गई स्क्रीन।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="think4ever में डिज़ाइन की गई डेटा स्रोत स्क्रीन।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever में डिज़ाइन की गई डेटा स्रोत स्क्रीन।</figcaption>
</figure>
<p class="mt-4">परिणाम सत्य का एक एकल स्रोत था: हर मेट्रिक परिभाषित और हर स्क्रीन सहमत। इसी वजह से अगला कदम तेज़ हुआ।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">चरण 2: डिज़ाइन Cursor को सौंपें</h2>
<p>डिज़ाइन स्वीकृत होने के साथ, हमने Cursor को कोड लिखने दिया। Cursor MCP के माध्यम से सीधे think4ever से डिज़ाइन पढ़ता है, इसलिए कॉपी-पेस्ट स्पेक में कुछ भी खोता नहीं है। हमारे <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP दस्तावेज़</a> बताते हैं कि Claude, Codex और Cursor को कैसे कनेक्ट करना है।</p>
<p class="mt-4"><strong>Cursor को एक बार कनेक्ट करें।</strong> प्रोजेक्ट में MCP &amp; Tools खोलें और एक एक्सेस टोकन बनाएँ। Cursor की MCP सेटिंग्स में think4ever सर्वर जोड़ें, Cursor को रीस्टार्ट करें और जांचें कि think4ever टूल्स लोड हो रहे हैं। चरण हमारे <a href="/hi/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think में डिज़ाइन करें, Codex में कोड करें</a> ट्यूटोरियल के समान हैं।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever आपको Cursor सेटअप स्निपेट देता है। आपका टोकन केवल एक बार दिखाया जाता है।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever आपको Cursor सेटअप स्निपेट देता है। आपका टोकन केवल एक बार दिखाया जाता है।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="Cursor में कनेक्टेड think4ever।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor में कनेक्टेड think4ever।</figcaption>
</figure>
<p class="mt-4"><strong>बिल्ड ब्रीफ़ कॉपी करें।</strong> UI Designs में Build UI पर क्लिक करें और ब्रीफ़ कॉपी करें। यह एजेंट को कोई भी कोड लिखने से पहले कॉन्सेप्ट, तकनीकी आवश्यकताओं और स्क्रीन डिज़ाइनों को लोड करने के लिए कहता है।</p>
<p class="mt-4"><strong>खाली फ़ोल्डर में शुरुआत करें।</strong> हमने Cursor में एक नया फ़ोल्डर खोला, ब्रीफ़ पेस्ट किया और Cursor को डिज़ाइन खींचने दिया।</p>
<p class="mt-4">वहाँ से, Cursor ने MySQL डेटाबेस और साधारण JavaScript फ्रंटएंड के साथ एक Node.js और Express ऐप बनाया। इसने डेटा स्रोतों को जोड़ा और स्वीकृत डिज़ाइनों के अनुसार प्रत्येक स्क्रीन का निर्माण किया। बिल्ड Cursor में चलता है, इसलिए इसमें कोई think4ever क्रेडिट खर्च नहीं होता।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="think4ever डिज़ाइन से डैशबोर्ड बनाता हुआ Cursor।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever डिज़ाइन से डैशबोर्ड बनाता हुआ Cursor।</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">कोड को वापस लाना</h3>
<p>डिज़ाइन और कोड को एक साथ रखने के लिए, हमने प्रोजेक्ट को think4ever के वर्जन कंट्रोल के माध्यम से GitHub से जोड़ा। Cursor से एक पुश और think4ever में एक पुल, और think4ever ने कोड पढ़ लिया तथा Cursor ने जो बनाया था उसे मैप कर दिया।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="GitHub पर डैशबोर्ड का कोड।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">GitHub पर डैशबोर्ड का कोड।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever कोड को वापस पढ़ता है और उसे डिज़ाइन से मैप करता है।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever कोड को वापस पढ़ता है और उसे डिज़ाइन से मैप करता है।</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="हिस्से कैसे जुड़ते हैं: डैशबोर्ड द्वारा पढ़े जाने से पहले हर स्रोत एक डेटाबेस में आता है।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">हिस्से कैसे जुड़ते हैं: डैशबोर्ड द्वारा पढ़े जाने से पहले हर स्रोत एक डेटाबेस में आता है।</figcaption>
</figure>
<p class="mt-4">think4ever ने हमारे अपने बिल्ड नियमों के विरुद्ध भी कोड की जांच की। इसने चिह्नित किया कि सभी API रूट अलग फ़ोल्डरों के बजाय एक ही सर्वर फ़ाइल में हैं। अभी किसी आंतरिक टूल के लिए यह ठीक है, और हमारी प्रोडक्शन हार्डनिंग (सुरक्षा सुदृढ़ीकरण) समीक्षा हमें बताएगी कि इसके बढ़ने से पहले इसे विभाजित करना है या नहीं।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">चरण 3: डिज़ाइन के विरुद्ध इसकी जांच करें</h2>
<p>क्योंकि डिज़ाइन think4ever में रहता है, "क्या यह पूरा हो गया?" का स्पष्ट उत्तर है। हमने Cursor से ब्लूप्रिंट के विरुद्ध अपने काम की जांच करने को कहा:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>डिज़ाइन की हर स्क्रीन का एक पेज हो</li>
<li>कोड में मेट्रिक परिभाषाएँ हमारी सहमत परिभाषाओं से मेल खाती हों</li>
<li>भूमिकाएँ लागू हों: रीडर डेटा संपादित नहीं कर सकते या स्रोतों को सिंक नहीं कर सकते</li>
<li>हर चार्ट में खाली, लोडिंग और त्रुटि स्थितियाँ हों</li>
<li>क्लीन चेकआउट से टेस्ट और बिल्ड पास होते हों</li>
</ul>
<p class="mt-4">जब कोड भटका, तो हमने एजेंट से बहस नहीं की। हमने उसे think4ever से प्रासंगिक स्क्रीन और नियमों को फिर से लोड करने और कमी को ठीक करने के लिए कहा। जब हमें कोई बदलाव चाहिए था, तो हमने पहले उसे डिज़ाइन में किया, फिर Cursor से अपडेट किए गए ब्रीफ़ से रीबिल्ड कराया।</p>
<p class="mt-4">पहले प्रॉम्प्ट से लेकर उस डैशबोर्ड तक जिसे टीम हर दिन उपयोग करती है, दो दिन लगे, जिसमें टीम के सदस्यों द्वारा समानांतर में किए गए बदलाव भी शामिल हैं।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">एक डिज़ाइन, कई कोडिंग एजेंट</h2>
<p>यह डैशबोर्ड कोई एक बार का काम नहीं है। हम जो भी आंतरिक टूल बनाते हैं वह उसी लूप का पालन करता है: think4ever में डिज़ाइन करें, काम के अनुकूल किसी भी AI कोडिंग एजेंट के साथ निर्माण करें, और परिणाम को डिज़ाइन के विरुद्ध जांचें।</p>
<p class="mt-4">इससे हम अपने काम करने के तरीके को बदले बिना प्रति प्रोजेक्ट एजेंट चुन सकते हैं: जब हम एडिटर में रहना चाहते हैं तो Cursor, लंबे स्वायत्त रन के लिए Codex, और किसी टूल की समीक्षा करने व उसके तर्क में कमियाँ खोजने के लिए Claude। इसके बजाय बिल्डर के रूप में Claude Code का उपयोग करने के लिए, हमारा <a href="/hi/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Think में डिज़ाइन करें, Claude में कोड करें</a> ट्यूटोरियल देखें। डिज़ाइन, नियम और चेकलिस्ट वही रहते हैं।</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="think4ever में एक डिज़ाइन हर कोडिंग एजेंट को फ़ीड करता है।" class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">think4ever में एक डिज़ाइन हर कोडिंग एजेंट को फ़ीड करता है।</figcaption>
</figure>
<p class="mt-4">इस तरह हमने जो अन्य टूल्स बनाए हैं उनमें हमारे अर्ली बिल्डर्स प्रोग्राम के लिए एक टूल और Research Hub शामिल हैं, जो यह ट्रैक करता है कि हमने क्या किया है और अभी क्या बाकी है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">हमने क्या सीखा</h2>
<p><strong>कोड से पहले मेट्रिक्स परिभाषित करें।</strong> अधिकांश डैशबोर्ड बग परिभाषा बग होते हैं। आवश्यकताओं के दौरान यह तय कर लेने से कि सक्रिय उपयोगकर्ता क्या माना जाएगा, हमारा रीवर्क बच गया।</p>
<p class="mt-4"><strong>प्रॉम्प्ट नहीं, डिज़ाइन बदलें।</strong> जब कुछ बदलने की आवश्यकता हो, तो इसे think4ever में अपडेट करें और फिर से बनाएँ। डिज़ाइन सत्य का स्रोत बना रहता है।</p>
<p class="mt-4"><strong>ब्रीफ़ को ताज़ा रखें।</strong> जब भी आप डिज़ाइन बदलें या प्रोजेक्ट बदलें तो इसे फिर से कॉपी करें, अन्यथा एजेंट पुराने संस्करण पर काम करता है।</p>
<p class="mt-4"><strong>टोकन को पासवर्ड की तरह मानें।</strong> उन्हें कोड और स्क्रीनशॉट से बाहर रखें, और जो भी लीक हो जाए उसे तुरंत निरस्त करें।</p>
<p class="mt-4"><strong>प्रत्येक टूल का उपयोग उसी काम के लिए करें जो वह सबसे अच्छा करता है।</strong> पहले से कहीं अधिक AI एजेंट हैं। असली काम यह जानना है कि प्रत्येक कार्य के लिए कौन-सा फिट बैठता है और उन्हें जोड़ना है। think4ever उस जुड़ाव को आसान बनाता है और संदर्भ को खोने से बचाता है।</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">इसे स्वयं आज़माएँ</h2>
<p>एक ऐसा आंतरिक टूल चुनें जिसे आप टाल रहे थे। इसे think4ever में डिज़ाइन करें, अपने पसंदीदा कोडिंग एजेंट को कनेक्ट करें और उसे ब्रीफ़ से बनाने दें। आप 500 क्रेडिट्स के साथ <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">मुफ़्त शुरुआत</a> कर सकते हैं।</p>
<p class="mt-4">चरण-दर-चरण सेटअप चाहिए? हमारा ट्यूटोरियल <a href="/hi/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think में डिज़ाइन करें, Codex में कोड करें</a> देखें। यही चरण Cursor के लिए भी काम करते हैं।</p>
</section>
</div>
