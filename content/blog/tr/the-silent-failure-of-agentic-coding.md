---
title: "Spesifikasyon Sapması: Ajan Tabanlı Kodlamanın Sessiz Başarısızlığı"
seoTitle: "Spesifikasyon Sapması: Ajanların Sessiz Başarısızlığı"
description: "Bağlam, uyum değildir: kodlama ajanlarının neden altyapı olarak tasarıma ihtiyaç duyduğu ve Boşluk Analizi'nin kodu amaçladığınıza nasıl geri getirdiği."
date: "23 Kasım 2026"
readTime: "6 dk okuma"
category: "Ürün"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Bir kodlama ajanına ayrıntılı bağlam, hatta eksiksiz bir tasarım vermek, onun amaçladığınız uygulamayı oluşturacağı anlamına gelmez. Çalışan bir şey oluşturur, ama spesifikasyondan sessizce uzaklaşır. Buna spesifikasyon sapması diyoruz ve bunu size söyleyecek olan ajan değildir.</p>
<p class="mt-4">Bunu yakalamak için en yeni özelliğimiz olan Think4Ever Boşluk Analizi'ni geliştirdik. Gerçek bir projede neyi bulduğunu aşağıda görebilirsiniz.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ne bulduk</h2>
<p>Gerçek bir müşteri projesini Think MCP sunucusu aracılığıyla Claude Code'a bağladık. Tam tasarım ajanın okuması için oradaydı: 100'den fazla ekran, 34 iş akışı, 92 iş kuralı, 26 rol ve 126 veri nesnesi. Claude Code bunu okudu ve uygulamayı aşama aşama oluşturdu.</p>
<p class="mt-4">Ardından kodu tasarıma karşı ölçtük. Bir aşamanın ilk analizi, tasarımın %72'sinin kodda olduğunu buldu. Bir sonraki aşamanın ilk analizi %8 buldu.</p>
<p class="mt-4">Bu, zayıf bir istem ya da eksik bir spesifikasyon değildi. Ajanın elinde her şey vardı. Boşluklar, bitmiş gibi görünen ama bitmemiş türden:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ana ekranlar çalışırken eksik olan ekranlar ve alanlar.</li>
<li>İstisnaları, onayları ve sonraki adımları hiç oluşturulmadan yalnızca mutlu yolda duran akışlar.</li>
<li>Ajanın okuduğu tasarımda bulunmalarına rağmen uygulanmayan iş kuralları.</li>
<li>Doğru adlara ve boş gövdelere sahip, bir özette bitmiş gibi görünen fonksiyonlar.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Neden oluyor</h2>
<p>Bu, tek bir aracın kusuru değil. Günümüzün kodlama ajanlarının çalışma biçimi:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>"Çalışsın" için optimize ederler.</strong> Derleyiciler, testler ve tarayıcı ajana kodun çalıştığını söyler. Hiçbir şey ona kodun eksiksiz olduğunu söylemez.</li>
<li><strong>Bağlam sapar, bu yüzden kod spesifikasyondan sapar.</strong> Gerçek bir tasarım büyüktür. Uzun bir oturum boyunca bazı bölümleri ajanın çalışma belleğinden düşer ve makul varsayımlar boşlukları doldurur. Bağlam sapması nedendir; spesifikasyon sapması sonuçtur.</li>
<li><strong>"Bitti" kendi beyanıdır.</strong> Ne zaman duracağına ajan karar verir ve kendi işini kendisi notlar.</li>
</ul>
<p class="mt-4">Hız ve bağlam, uygunluk değildir. Spesifikasyon sapması sessizdir: tasarıma karşı bağımsız bir kontrol olmadan, "çalışıyor" ile "amaçladığımız şey bu" arasındaki boşluk, kullanıcılar bulana kadar görünmez kalır.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tasarım, altyapıdır</h2>
<p>Bu, önce tasarlamanın en güçlü gerekçesi. Tasarım olmadan ajan tabanlı kodlama gelişigüzeldir: ajan ekranları, veriyi ve akışları ilerledikçe icat eder ve neyin eksik olduğunu kimse söyleyemez, çünkü orada ne olması gerektiğini hiçbir şey tanımlamaz.</p>
<p class="mt-4">Think4Ever'daki bir tasarımla "bitti"nin bir tanımı olur. Ancak tasarımı ajana vermek ona yalnızca bağlam sağlar. Bir altyapı ayrıca kodu tasarıma karşı ölçen ve boşlukları geri gönderen bir geri bildirim döngüsüne ihtiyaç duyar. Boşluk Analizi'nin eklediği tam olarak budur.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Think4Ever Boşluk Analizi ile tanışın</h2>
<p>Boşluk Analizi, en yeni Think4Ever özelliğimizdir. Nelerin oluşturulduğunu ve nelerin hâlâ eksik olduğunu gösterir: Think4Ever tasarımınızı projenizdeki kodla karşılaştırır ve her bölümüne bir yüzde koyar.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Tasarımın her bölümü puanlanır:</strong> her alana ve düğmeye kadar ekranlar, adım adım iş akışları, veri nesneleri, iş kuralları, API uç noktaları, roller ve daha fazlası. Kırmızı çoğunlukla eksik, turuncu kısmen oluşturulmuş, yeşil oluşturulmuş demektir.</li>
<li><strong>Her puanın bir gerekçesi vardır:</strong> nelerin bulunduğu, nelerin eksik olduğu ve boşluğun işaretlendiği kodun kendisi.</li>
<li><strong>Bulgular görevlere dönüşür:</strong> "Create tasks from the findings" her boşluğu, eksik her nokta için bir alt görevle birlikte görev panosuna koyar.</li>
<li><strong>Kodlama ajanınızdan çalışır:</strong> Claude Code, Cursor veya Codex, MCP üzerinden bir analiz başlatabilir, boşlukları okuyabilir ve düzeltebilir; örneğin "Bu görevin boşluklarını kapat ve yeniden kontrol et."</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kapalı döngü</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Tasarım &rarr; Oluşturma &rarr; Kodu geri getirme &rarr; Boşluk Analizi &rarr; Görevler &rarr; Düzeltme &rarr; Yeniden kontrol</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Think4Ever'da tasarlayın:</strong> kavram, akışlar, veri, kurallar ve arayüz ekranları.</li>
<li>MCP üzerinden Claude Code ile ya da Cursor, Codex veya Think4Ever ajanlarıyla <strong>oluşturun</strong>.</li>
<li><strong>Kodu Think4Ever'a geri getirin</strong> ve tasarıma karşı Boşluk Analizi çalıştırın.</li>
<li>Bulgulardan <strong>görev listesini oluşturun</strong>.</li>
<li>Düzeltmesi için <strong>görevleri Claude Code'a verin</strong>, ardından düzeltilen kodu geri getirin.</li>
<li><strong>Yeniden kontrol edin</strong> ve önemli bölümler yeşile dönene kadar tekrarlayın.</li>
</ol>
<p class="mt-4">İşi kodlama ajanı yapar. Ne zaman bittiğine tasarım karar verir.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Uygulamada: gerçek bir proje döngüden geçerken</h2>
<p>Aşağıdaki ekranlar gerçek bir müşteri projesinden geliyor: Think4Ever'da tasarlanmış ve MCP üzerinden Claude Code tarafından kodlanmış bir üretim ERP'si bu döngüden geçiyor. Tanımlayıcı ayrıntılar bulanıklaştırılmıştır.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Aşama</th><th class="py-3 px-4 font-bold border-b border-gray-200">İlk analiz</th><th class="py-3 px-4 font-bold border-b border-gray-200">Boşluklar kapatıldıktan sonra</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Aşama 2</td><td class="py-3 px-4">%72</td><td class="py-3 px-4">Bir gün sonra %94</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Aşama 3</td><td class="py-3 px-4">%8</td><td class="py-3 px-4">%87, iki gün sonra %95</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Think4Ever'da Boşluk Analizi: her analiz tarihe ve aşamaya göre saklanır, tasarımın her bölümü için puanla birlikte." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Her analiz tarihe ve aşamaya göre saklanır: Aşama 3, %8'den %87'ye ve %95'e; Aşama 2 ise %72'den %94'e çıktı.</figcaption>
</figure>
<p class="mt-4">%95'te aşamadaki 90 öğenin hepsi oluşturulmuştu. Yine de analiz en önemli şeyi buldu: iş kurallarını. Bir kesim planını onaylamak, onu tasarlandığı gibi kilitlemiyordu ve "bir serimde renk karıştırma yok" kuralının kodda bir ret yolu yoktu. Bunlar, bir demoyu geçen ve üretimde başarısız olan boşluklardır ve ajanın kendi "bitti" hissi bunları işaretlemedi.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="%95'lik Boşluk Analizi sonucu: 90 öğe kontrol edildi, kalan kural boşlukları özette belirtildi." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">%95'lik analiz: 90 öğe 1.100'den fazla dosyaya karşı kontrol edildi, kalan kural boşlukları özette belirtildi.</figcaption>
</figure>
<p class="mt-4">Kalan 65 açık nokta, bir ajan çalıştırmadan veya kredi kullanmadan 53 alt görevli 65 göreve dönüştü. Görevler düzeltilmek üzere Claude Code'a verilir, kod geri gelir ve Boşluk Analizi onu yeniden kontrol eder.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="65 açık noktayı 53 alt görevli 65 göreve dönüştüren Create tasks from the findings iletişim kutusu." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: her boşluk, ekip veya kodlama ajanı için bir göreve dönüşür.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Çıkarım</h2>
<p>Bir kodlama ajanından, amaçladığınızı oluşturup oluşturmadığını yargılamasını istemeyin. Ona bir tasarım verin, ardından kodu her seferinde o tasarıma karşı ölçün.</p>
<p class="mt-4">Kodlama ajanları hızlı ve yetkindir ve MCP üzerinden bir tasarım onları çok daha iyi hale getirir. Ancak tam bağlamla bile amaçlanan uygulamayı güvenilir biçimde üretmezler. Tasarım, "bitti"nin ne anlama geldiğini tanımlar. Boşluk Analizi bunu ölçer, boşlukları görevlere dönüştürür ve kod tasarıma uyana kadar döngüyü kapatır.</p>
<p class="mt-4">Think4Ever Boşluk Analizi'ni kendi projenizde deneyin: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Daha fazla bilgi</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Boşluk Analizi dokümantasyonu</a>: bir analizin nasıl çalıştırılacağı, sonuçların nasıl okunacağı ve boşlukların nasıl kapatılacağı</li>
<li><a href="/tr/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Eğitim: Think'te Tasarlayın, Claude'da Kodlayın</a>: Claude Code'u MCP üzerinden Think4Ever tasarımınıza bağlayın</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Claude Code ile Think MCP</a>: kurulum ve araçlar</li>
<li><a href="/tr/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">Teknik rapor: Think Design, Yapay Zekâ Kodlama Altyapısını Yeniden Tanımlıyor</a>: tasarım neden altyapıdır</li>
<li><a href="/tr/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Think4Ever ile önce mimari yaklaşımıyla ajan tabanlı geliştirme</a></li>
<li><a href="/tr/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Planı İşe Koşun</a>: Think4Ever tasarım çıktılarını SDLC boyunca kullanma</li>
</ul>
</section>
</div>
