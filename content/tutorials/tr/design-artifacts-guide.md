---
title: "Plan'ı İş Başında Kullanmak"
description: "Think4Ever'ın ürettiği tasarım çıktılarını SDLC aşamasına ve role göre nasıl kullanacağınız: gereksinimler, akışlar, kurallar, veri, mimari, UI ve hazırlık raporları."
seoDescription: "Think4Ever tasarım çıktılarını aşamaya ve role göre kullanın: gereksinimler, akışlar, kurallar, veri, mimari, UI ve hazırlık raporları."
category: "Tasarım ve Geliştirme"
readTime: "8 dk okuma"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Genel Bakış</h2>
<p>Her Think4Ever projesi bir Canlı Plan üretir: gereksinimler, akışlar, kurallar, veri, mimari ve ekranlar; hepsi birbirine bağlı ve gözden geçirilebilir. <strong>Bu kılavuz, bu çıktılara sahip olduğunuzda onlarla ne yapacağınızla ilgilidir</strong>: teslimatın her aşamasında hangileri önemlidir, hangisini kimin açması gerekir ve ekibe neyi kazandırır.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Teslimat yolu:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">İş niyeti</span>
<span class="text-gray-400">veya</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Mevcut kod</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Canlı Plan</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Herhangi bir ajanla geliştirin</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Doğrulayın ve sağlamlaştırın</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Güvenle değiştirin</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yapay zekâ kodu ucuzlattı. Plan onu doğru tutar.</h2>

<p>Kodlama ajanları oturumlarında ne varsa onunla çalışır. İnsanlar sistemin kendi dilimini görür. Think4Ever'ın tasarım çıktıları, ikisinin de okuduğu ortak kayıttır; böylece bir gereksinim incelemesinde alınan karar, ajanın üç hafta sonra üzerine geliştirdiği karardır.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Netlik</h3>
<p class="text-sm text-gray-600">Herkes aynı sistemi, rolüne uyan görünümde görür: analist için bir akış, mühendis için bir ERD, lider için bir hazırlık puanı.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Tutarlılık</h3>
<p class="text-sm text-gray-600">Her ajan ve her geliştirici aynı incelenmiş spesifikasyondan geliştirir; bu spesifikasyon MCP üzerinden Claude Code'a, Cursor'a, Codex'e veya Think4Ever'ın kendi ajanlarına çekilir.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Denetim</h3>
<p class="text-sm text-gray-600">Değişiklikler önce onaylı kurallara ve akışlara göre kontrol edilir; böylece bir çakışma üretimde değil, incelemede ortaya çıkar.</p>
</div>
</div>

<p class="mt-4">Bir cümlelik iş niyetinden (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) veya bir depodan (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>) başlasanız da aynı çıktılar elde edilir. Bu onları tüm yaşam döngüsü boyunca yararlı kılar: yeni yapımlar ve devralınan sistemler aynı biçimde tanımlanır.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Planda neler var ve her biri hangi soruyu yanıtlar</h2>

<p>Beş ailede on üç çıktı. Her kart, çözdüğü soruyu, nasıl kullanılacağını ve kimin en çok yararlandığını belirtir.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Niyet <span class="text-sm font-normal text-gray-500 ml-2">Ne geliştiriyoruz ve kimin için?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Gereksinimler</h4>
<span class="text-xs text-gray-500">sekme &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Kimse kod yazmadan önce hedef üzerinde anlaştık mı?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Hedefler, kullanıcı rolleri, epikler, özellikler ve kullanıcı hikâyeleri; ThinkBrain tarafından amacınızdan ve yanıtlarınızdan üretilir, sonra sizin tarafınızdan onaylanır.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> İstemediğiniz kapsamın işaretini kaldırın, MVP'yi kilitleyin ve sonraki her çıktıya türetildiği tek bir kaynak verin.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">İş yöneticisi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lider</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Kavram haritası</h4>
<span class="text-xs text-gray-500">sekme &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Büyük parçalar neler ve nasıl bağlanıyorlar?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Her ekran ve yapı taşı için, modüle göre gruplanmış kavram blokları; her birinde sade dille bir özet, alanlar, eylemler, bağlantılar ve yol haritası aşaması bulunur.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Tasarımın işlevsel olarak eksiksiz olduğunu kontrol edin, bağımlılıkları haritalayın ve birini kod okumadan göreve alıştırın.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Mimar</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Geliştirici</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">İş yöneticisi</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">İşlevsel mimari</h4>
<span class="text-xs text-gray-500">sekme &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Bu uygulama baştan sona gerçekte ne yapıyor?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Tüm ekranlar ve akışlar, tek bir uygulama kavramı olarak baştan sona haritalanır.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Paydaşlara ürünün tamamını tek görünümde gezdirin veya devraldığınız bir uygulamayı kodu açmadan anlayın.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">İş yöneticisi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Mimar</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ortak</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Davranış <span class="text-sm font-normal text-gray-500 ml-2">Nasıl çalışmalı ve her zaman neyin doğru olması gerekir?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">İş akışları</h4>
<span class="text-xs text-gray-500">sekme &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Bir kullanıcı bunu yaptığında adım adım ne olur?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Tetikleyiciden sonuca her süreç: aktörler, numaralı adımlar, kararlar, başarı ve başarısızlık yolları ve dokunulan veri.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Geliştirmeden önce UX boşluklarını bulun ve test senaryolarını doğrudan başarı ve başarısızlık yollarından türetin.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">İş yöneticisi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Geliştirici</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">İş kuralları</h4>
<span class="text-xs text-gray-500">sekme &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Koddan bağımsız olarak işi hangi mantık yönetir?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Sade dil ve kısa ifade, kural türü, önem derecesi, yol haritası aşaması, bağlı nesneler/akışlar ve ihlal davranışı.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> İş sahibiyle gözden geçirin, kimsenin yazmadığı mantığı yakalayın ve önerilen değişiklikleri onaylı niyete göre kontrol edin.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">İş yöneticisi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Güvenlik</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Geliştirici</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Roller ve izinler</h4>
<span class="text-xs text-gray-500">sekme &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Kim neyi görebilir ve yapabilir?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Kullanıcı türleri ve izin verilen eylemler; ön uç ve API'ler için erişim denetim listesini oluşturur.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Kod var olmadan önce erişimi netleştirin, ardından ona göre test edin ve denetleyin.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Güvenlik</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Mimar</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Yapı <span class="text-sm font-normal text-gray-500 ml-2">Neden oluşuyor ve veri nereye gidiyor?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Veri nesneleri</h4>
<span class="text-xs text-gray-500">sekme &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Bu sistemin isimleri neler?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Alanları, türleri ve anahtarları olan varlıklar ve ilişkiler (örneğin bir evcil hayvan bir kategoriye aittir; evcil hayvan başına siparişler).</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Her ajana gerçek şemayı verin; hiçbiri kendi şemasını uydurmasın.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Geliştirici</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Mimar</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Entegrasyon haritaları ve API'ler</h4>
<span class="text-xs text-gray-500">sekme &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Sistemin dışında neyle konuşuyoruz?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Dış sistemler (ödemeler, yapay zekâ modelleri, kimlik), veri alışverişi noktaları, API uç noktaları, yaşam döngüsü olayları ve yapılandırma.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Üçüncü taraf riskini ve sözleşme değişikliklerini erken fark edin ve ortamları planlayın.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Mimar</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Güvenlik</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Geliştirici</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Teknik mimari ve diyagramlar</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Nasıl yapıldı ve veri nasıl hareket ediyor?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Kaynak dosyalara bağlı katmanlara göre bileşenler ve diyagramlar (ERD, DFD, güvenlik, altyapı, sıra, yığın).</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Tasarım kararlarını gözden geçirin, denetçilere bilgi verin ve diyagramları kodla sürekli uyumlu tutun.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Mimar</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Güvenlik</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lider</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Deneyim <span class="text-sm font-normal text-gray-500 ml-2">İnsanlar ne görecek?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">UI tasarımları</h4>
<span class="text-xs text-gray-500">sekme &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Geliştirmek için ödeme yapmadan önce, bu onayladığımız ürün mü?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Kavram bloğu başına bir ekran, tüm ekranların etkileşimli önizlemesi, masaüstü/tablet/mobil görünümleri, işaretle ve iste düzenlemeleri.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Görünüm ve akış için erken onay alın; kodlama ajanları planlanan UI'a göre ekran ekran geliştirir.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">İş yöneticisi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Geliştirici</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lider</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Teslimat ve güvence <span class="text-sm font-normal text-gray-500 ml-2">Ne teslim ediyoruz, hangi sırayla ve hazır mı?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Gereksinim belgeleri</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Giriş yapmayacak paydaşa ne gönderiyorum?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Concept Summary, Functional Spec, Technical Spec ve Database Design; canlı plandan yeniden üretilir.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Sponsorlara, müşterilere ve denetçilere gerçekte geliştirilenle eşleşen resmî spesifikasyonlar verin.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Lider</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Ortak</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">İş yöneticisi</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Yol haritası aşamaları ve geliştirme planı</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Önce neyi geliştiriyoruz ve kim geliştiriyor?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> Tasarımdan türetilen aşamalar ve her adımın sayfaları, API'leri, ajanı ve hedef ekranı adlandırdığı, gözden geçirilebilir plan.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Dilimler hâlinde yayınlayın, hiçbir şey çalışmadan önce planı onaylayın ve ilerlemeyi adım adım izleyin.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">İş yöneticisi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Mimar</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lider</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Üretime hazırlık raporu</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Bunu gerçek kullanıcıların önüne koymak güvenli mi?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">İçerik</strong> 9 sütunda 39 kontrol; bulgular, hazırlık puanı ve A&ndash;E notu ile birlikte, MCP üzerinden Fix findings devriyle.</div>
<div><strong class="text-gray-900 block font-semibold">Şunun için kullanın</strong> Bir sürümü kapıdan geçirin, düzeltmeleri önem derecesine göre önceliklendirin ve nelerin denetlendiğine dair kanıtı koruyun.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Hedef kitle:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Güvenlik</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Lider</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Mimar</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Hangi çıktı hangi aşamada işe yarar</h2>

<p>Plan, rafa kaldırılan bir tasarım aşaması çıktısı değildir. Çıktıların çoğu geliştirme, test ve değişiklik boyunca çalışmaya devam eder.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Açıklama:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Birincil:</strong> çıktı burada kararları yönlendirir
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Destekleyici:</strong> danışılır veya ona göre kontrol edilir
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Çıktı</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Keşif ve tanım</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Tasarım</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Geliştirme</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Test ve doğrulama</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Yayın ve sağlamlaştırma</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; İşletme ve değişiklik</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Gereksinimler</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Kavram haritası</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">İşlevsel mimari</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">İş akışları</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">İş kuralları</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Roller ve izinler</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Veri nesneleri</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Entegrasyon haritaları ve API'ler</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Teknik mimari ve diyagramlar</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">UI tasarımları</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Gereksinim belgeleri</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Yol haritası ve geliştirme planı</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Üretime hazırlık raporu</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Destekleyici"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Birincil"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Planın karşılığını verdiği altı an</h2>

<p>Her aşama için: içinde bulunduğunuz an, açılacak çıktılar, onlarla ne yapılacağı ve ekibin karşılığında ne alacağı. Ekran görüntüleri gerçek Think4Ever projelerindendir; büyütmek için herhangi birine tıklayın.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Aşama 1 &middot; Keşif ve Tanım</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Bir iş hedefini herkesin imzaladığı kapsama dönüştürün</h3>
<p class="text-sm italic text-gray-600 mb-4">Bir fikriniz, bir özetiniz veya bir Jira backlog'unuz var ve her biri farklı bir şey hayal eden bir odada insan var.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Hedefi bir sonuç olarak yazın.</strong> &ldquo;Müşteriler iade talep edebilir, yöneticiler istisnaları inceler, her karar müşteri tarafından görülebilir kalır.&rdquo; Varsa spesifikasyonları ekleyin veya Jira'dan içe aktarın.</li>
<li><strong>ThinkBrain'in sorularını yanıtlayın</strong> Requirements Analysis içinde. Emin olmadığınız yerlerde şunu kullanın: <em>Let AI decide</em> ve seçimini sonra gözden geçirin.</li>
<li><strong>Oluşturulan gereksinimleri</strong> birlikte gözden geçirin: hedefler, roller, epikler, kullanıcı hikâyeleri. Kapsam dışı olanların işaretini kaldırın, ardından Approve &amp; Build.</li>
<li><strong>İş kurallarını</strong> iş sahibiyle birlikte sesli okuyun. Çoğunlukla örtük bırakılan kararlar bunlardır.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Elde ettikleriniz</span>
Sonraki her çıktının ve her ajanın türetildiği, onaylı, sade dille yazılmış bir ürün tanımı. Anlaşmazlıklar bir sprint demosunda değil, bir incelemede ortaya çıkar.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Uygulamanın neyi başarması gerektiğini soran, iş hedefi kutusu ve hazır çözüm tasarımları olan bir uygulama tasarım ekranı" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Sonuçtan başlayın.</strong> Hedef kutusu ve başlangıç için 299 hazır çözüm tasarımı.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Oluşturulan kullanıcı hikâyelerini onay kutularıyla ve bir Approve and Build düğmesiyle listeleyen gereksinim incelemesi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Hiçbir şey geliştirilmeden önce onaylayın.</strong> Roller, epikler ve kullanıcı hikâyeleri; her biri işaretlenebilir.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Aşama 2 &middot; Tasarım</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Geliştirmek için ödeme yapmadan önce sistemin tamamını görün</h3>
<p class="text-sm italic text-gray-600 mb-4">Gereksinimler onaylandı. Şimdi soru, tasarımın eksiksiz, tutarlı ve geliştirilebilir olup olmadığıdır.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Concept Ready özetini açın.</strong> Oluşturulanları sayar: kavram blokları, veri nesneleri, akışlar, kurallar, entegrasyonlar ve roller.</li>
<li><strong>İş akışlarını</strong> ana yolculuklar için gözden geçirin. Her kararın hem başarı hem başarısızlık yolu olduğunu ve her adımın doğru veriye dokunduğunu kontrol edin.</li>
<li><strong>UI ekranları oluşturun</strong>, kavram bloğu başına bir tane, ve ürünü bir maket olarak gezmek için şuna tıklayın: Preview Designs.</li>
<li><strong>Mimariyi ve veri nesnelerini</strong> teknik lider ile gözden geçirin. Burada her şeyi, sohbetle veya doğrudan düzenleyerek, hâlâ ucuzken düzeltin.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Elde ettikleriniz</span>
Geliştirmeden önce uygulamanın 360 derecelik görünümü: iş niyeti, teknik spesifikasyon, görünüm ve his ve operasyonel iş akışları; birbirine bağlıdır, bu yüzden birindeki bir değişiklik diğerlerinde görünür.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Kavram haritasının üzerinde kavram bloklarının, veri nesnelerinin, akışların, kuralların, entegrasyonların ve rollerin sayılarını listeleyen Concept Ready iletişim kutusu" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Emeklilik planlama örneği için, bir paragraflık niyetten 75 plan öğesi.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Süreç adımlarını ve dalları gösteren iş akışları tuvali" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>İş akışları</strong> her adım için kararlar ve verilerle.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Üretilmiş ekranlardan oluşan bir ızgarası olan UI Designs sekmesi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>UI tasarımları,</strong> kavram bloğu başına bir ekran.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Aşama 3 &middot; Geliştirme</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Her kodlama ajanına aynı incelenmiş spesifikasyonu verin</h3>
<p class="text-sm italic text-gray-600 mb-4">Kod yazılmak üzere; muhtemelen birkaç kişi ve birkaç ajan tarafından aynı anda.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Kimin geliştireceğini seçin.</strong> Platformdaki Think4Ever ajanları veya kendi aboneliğinizdeki Claude Code, Cursor, Codex ve diğer MCP araçları. Plan her iki durumda da makine tarafından okunabilir bir spesifikasyondur.</li>
<li><strong>Ajanınızı bir kez bağlayın</strong> MCP &amp; Tools üzerinden. Sonra kavramları, akışları, kuralları, veri nesnelerini ve ekranları tahmin etmek yerine okur.</li>
<li><strong>Yol haritası aşamasına göre planlayın.</strong> Yalnızca şimdi geliştirilecek aşamaları işaretleyin, Draft plan'a tıklayın ve Confirm and run'dan önce her adımın sayfalarını, API'lerini, verisini, ajanını ve hedef ekranını gözden geçirin.</li>
<li><strong>Ekran ekran geliştirin</strong> planlanan UI'a göre. UI tasarımını atlayan ekipler ekranları kodlama aracına uydurtur ve bu kendini belli eder.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Elde ettikleriniz</span>
Ajanlar bir sistem üretmek yerine belirtilmiş bir sistemi uygular. Bir Claude Code oturumunda ajan, Think4Ever'dan 23 varlıklı bir ERD'yi ve adlandırılmış kuralları çekti ve yeniden anlatmaya gerek kalmadan onlara göre kod yazdı.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Sayfaları, API'leri ve ajanlarıyla geliştirme adımlarını listeleyen plan inceleme iletişim kutusu" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Planı gözden geçirin.</strong> Her adım neyi geliştirdiğini ve hangi ajanın yaptığını belirtir. Siz onaylayana kadar hiçbir şey çalışmaz.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Claude Code, Cursor, Codex ve Think4Ever Agents seçenekleriyle nasıl geliştirmek istediğinizi soran iletişim kutusu" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Sizin ajanınız, bizim planımız.</strong> Harici araçlar Think4Ever kredisi kullanmaz.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Claude Code, Codex, Cursor, VS Code, Gemini CLI ve Devin'e bağlanan Think MCP Server" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> planı herhangi bir MCP istemcisine sunar.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Aşama 4 &middot; Test ve Doğrulama</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Kodlananı değil, onaylananı test edin</h3>
<p class="text-sm italic text-gray-600 mb-4">Uygulama çalışıyor. Çalışan bir uygulama, geliştirmenin sonucudur; her gereksinimin karşılandığının kanıtı değildir.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Akışları test senaryolarına dönüştürün.</strong> Her akışın tetikleyicisi, aktörleri, adımları ve başarısızlık yolları hazır bir test taslağıdır.</li>
<li><strong>Her kuralın ihlal yolunu test edin.</strong> Kurallar, ihlal edildiklerinde tam olarak ne olması gerektiğini belirtir (400 ile reddet, yeniden kimlik doğrula, yeniden biçimlendir); beklenen sonuç zaten yazılıdır.</li>
<li><strong>Erişimi Roller ve izinlere göre kontrol edin,</strong> her seferinde bir rol.</li>
<li><strong>Geliştirilen ekranları UI tasarımlarıyla karşılaştırın</strong> ve uyuşmazlıkları plan bağlamı eklenmiş görevler olarak açın.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Elde ettikleriniz</span>
Onaylı kuraldan test sonucuna izlenebilir bir hat. Think4Ever sitesinin kendi örneği: 24 saat olarak onaylanan ama 48 saat olarak uygulanan bir iade penceresi, müşteri şikâyetinden sonra değil, sürümden önce işaretlenir.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Kural türünü, önem derecesini, aşamayı, ifadeyi, bağlı nesneleri ve akışları ve ihlal davranışını gösteren iş kuralları listesi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>İş kuralları, Petstore.</strong> &ldquo;Kullanıcı adı benzersiz iş anahtarıdır&rdquo;: ifade <code>!exists(user, user.username)</code>, kayıt ve profile bağlı, ihlalde 400 ile reddedilir.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Tetikleyici, aktörler ve numaralı adımları olan iş akışı ayrıntı paneli" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Akış ayrıntısı.</strong> Pet Search &amp; Discovery: durumu doğrula, sorgula, listeyi veya 400 döndür. Bu bir test senaryosudur.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Aşama 5 &middot; Yayın ve Sağlamlaştırma</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Kararı kanıta dayanarak verin: devam mı, dur mu</h3>
<p class="text-sm italic text-gray-600 mb-4">Birinin onay vermesi gerekir. Bugün bu çoğu zaman, kimsenin tam olarak incelemediği kod hakkında bir sezgi kararıdır.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Production Hardening çalıştırın.</strong> Her sütun için bir inceleyici ajan kavramı, dosya ağacını ve kodu okur, ardından 39 kontrolü puanlar.</li>
<li><strong>Önce özeti okuyun.</strong> Kontrol listesinden önce, en acil düzeltmeyi sade dille söyler.</li>
<li><strong>Fix findings'e tıklayın</strong> ve başarısız kontrolleri Think4Ever ajanlarına veya MCP üzerinden kendi ajanınıza devredin, sonra yeniden çalıştırın.</li>
<li><strong>Gereksinim belgelerini yeniden oluşturun</strong> böylece sponsora, müşteriye veya denetçiye verdiğiniz spesifikasyonlar sürümle eşleşsin.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Elde ettikleriniz</span>
Bir toplantıdaki güvence yerine, dışa aktarıp saklayabileceğiniz bir hazırlık puanı, bir not ve bir bulgu listesi.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Puanı 57, notu D olan; 2 başarısız, 15 uyarı, 5 geçen ve bir güvenlik kontrol listesi içeren Natter üretime hazırlık raporu" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Natter hazırlık raporu.</strong> 86 dosya altı dakikadan kısa sürede incelendi: puan 57, not D. En önemli bulgu SEC-03, sunucu tarafı yetkilendirmenin eksik olmasıdır: bağlı herhangi bir kullanıcı herkesin kimliğine bürünebilirdi.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Concept Summary, Functional Specification, Technical Specification ve Database Design kartlarıyla Requirements Documents sayfası" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Gereksinim belgeleri</strong>, her birinde Open ve Rebuild var; güncel plandan yeniden üretilir.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Aşama 6 &middot; İşletme ve Değişiklik</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Mevcut bir sistemi bozmadan değiştirin</h3>
<p class="text-sm italic text-gray-600 mb-4">Uygulama canlı veya devralınmış ve onu yazanlar artık ortada olmayabilir. Her değişiklik bir risktir.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Kodu haritalayın.</strong> Analyze existing code'u seçin, depoyu ve dalı gösterin. Kaynak depo değiştirilmez.</li>
<li><strong>Özetlerle göreve alıştırın.</strong> Yeni ekip üyeleri önce ekran özetlerini ve iş akışlarını, sonra mimariyi okur. Kod okumaktan çok daha hızlıdır.</li>
<li><strong>Değişikliği planda planlayın.</strong> Bloğu, öğelerini, bağlantılarını veya aşamasını düzenleyin, ardından hangi akışlara, kurallara ve nesnelere dokunduğunu kontrol edin.</li>
<li><strong>Dış değişikliklerden sonra yeniden tarayın.</strong> Kod Think4Ever dışında değiştiyse yeni bir tarama planı yeniden uyumlu hâle getirir.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Elde ettikleriniz</span>
Hiç belgesi olmayan sistemler için kurtarılan dokümantasyon, daha hızlı göreve alıştırma ve devreye girmeden önce etkisi kontrol edilen değişiklikler.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Müşteri yolculuğuyla modüllere göre gruplanmış OpenAPI Petstore ekranı ve blok mimarisi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Koddan haritalanan Petstore.</strong> Dört modül ve müşteri yolculuğu: yetkilendir, gez, bir evcil hayvanı görüntüle, sipariş ver ve yönet.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Katmanlara göre gruplanmış bileşenlerle uygulama teknik mimarisi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Katmanlara göre teknik mimari</strong> , her blok dosyalarına bağlı.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Aşama, öğeler ve bağlantıları olan Edit Block iletişim kutusu" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Bir bloğu düzenleyin</strong>: aşama, öğeler ve bağlantılar.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Aynı plan, farklı ilk tıklama</h2>

<p>Personalar projenin Value and Differentiation taslağını izler. Her panel, kişinin gerçekte ne sorduğunu, önce hangi çıktıların açılacağını, kısa bir rutini ve sonrasında neyi öne sürebileceğini söyler.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">İş lideri &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Yapay zekâ geliştirmeye harcadığımız paranın denetimini ve getirisini alıyor muyuz?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Önce açın:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Üretime hazırlık raporu</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Gereksinim belgeleri</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Yol haritası aşamaları</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Her sürüm adayında hazırlık puanını ve notunu kontrol edin.</li>
<li>Sponsor olduğunuz programlar için Concept Summary'yi okuyun.</li>
<li>Yol haritası aşamalarını bütçeden önce isteyin, sonra değil.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Sonuç:</strong> Ekipler, tedarikçiler ve ajanlar arasında tek bir yönetilen kayıt; şirkette kalan bilgi; denetçiler veya müşteriler sorduğunda hazır kanıt.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Neyin geliştirildiğinin denetimini kaybetmeden yapay zekâ geliştirmeyi ölçekleyin.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">İş yöneticisi &middot; Ürün sahibi, BA, teslimat yöneticisi</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Teslim edilen, onayladığımızla eşleşecek mi?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Önce açın:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Gereksinimler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">İş akışları</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">İş kuralları</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI tasarımları</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Gereksinimleri onaylayın ve kapsam dışı olanların işaretini kaldırın.</li>
<li>Ana akışları gezin ve paydaşlarla UI önizlemesini tıklayarak inceleyin.</li>
<li>Her kuralın önem derecesini ve ihlal davranışını gözden geçirin, ardından geliştirme planını aşamaya göre onaylayın.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Sonuç:</strong> Teslim edilen, onaylananla eşleşir; geç sürprizler azalır ve kuraldan koda izlenebilir bir hat olur.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Niyeti onaylayın. Geliştirildiğini bilin.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Mimar &middot; Teknik lider</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;On ajan kod yazarken tasarımı nasıl bozulmadan tutarım?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Önce açın:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Katmanlara göre teknik mimari</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Veri nesneleri</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Entegrasyon haritaları</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Kavram haritası</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Geliştirme başlamadan önce mimariyi katmanlara göre ve ERD'yi gözden geçirin.</li>
<li>Ekibin ajanlarını MCP üzerinden bağlayın; böylece aynı sözleşmeleri okurlar.</li>
<li>Bir değişikliği onaylamadan önce etkisini planda kontrol edin; her sürümden önce sağlamlaştırma çalıştırın.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Sonuç:</strong> Yalnızca belgelenmiş değil, uygulanan bir mimari ve eski sistemlerin güvenli yeniden düzenlenmesi ve modernizasyonu.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Mimariniz, her ajanda uygulanır.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Geliştirici</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Bu ürünü neden her ajana yeniden anlatıyorum?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Önce açın:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Kavram haritası ve özetler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Veri nesneleri</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">İş kuralları</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">UI tasarımları</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Claude Code'u, Cursor'ı veya Codex'i projeye bir kez bağlayın.</li>
<li>Ajandan kod yazmadan önce kavramı, şemayı ve kuralları çekmesini isteyin.</li>
<li>Devralınan bir depoda önce blok özetlerini ve akışları okuyun.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Sonuç:</strong> Daha az yeniden istem ve yeniden iş, şema uydurmayı bırakan ajanlar ve yabancı koda satır satır okumadan alışma.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Ürününüzü her ajana yeniden anlatmayı bırakın.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Güvenlik &middot; Risk ve Uyumluluk</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Bunun ne yapması gerekiyordu ve yaptığını kanıtlayabilir miyim?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Önce açın:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">İş akışları</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">İş kuralları</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Roller ve izinler</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Hazırlık raporu</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Test senaryolarını akış başarısızlık yollarından ve kural ihlallerinden türetin.</li>
<li>Erişimi izin matrisine göre her seferinde bir rolle test edin.</li>
<li>DFD'leri, güvenlik diyagramlarını ve sağlamlaştırma raporunu inceleme kanıtı olarak kullanın.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Sonuç:</strong> Kendilerinin yazmadığı kod için dokümantasyon, veri akışları ve bağlı kurallar; ve önem derecesine göre sıralanmış bulgular.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Yalnızca farkı değil, sistemi inceleyin.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Danışmanlık ve Teslimat Ortağı</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Yönetilen bir sonucu nasıl teslim eder ve temiz biçimde devrederim?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Önce açın:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">İşlevsel mimari</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Gereksinim belgeleri</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Geliştirme planı</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>İlk hafta müşterinin mevcut sistemini haritalayın.</li>
<li>Kapsamı ve aşamaları slaytlarda değil, plan üzerinde kararlaştırın.</li>
<li>Planı ve yeniden üretilen spesifikasyonları kodla birlikte teslim edin.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Sonuç:</strong> Bir sonuç olarak satabilecekleri, tekrarlanabilir bir teslimat yöntemi ve müşteriye temiz biçimde aktarılan bilgi.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Anlayın, kodlayın, geliştirin, yönetin.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Baştan sona üç proje</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Niyetten</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Yapay zekâ emeklilik planlayıcısı</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Tek paragraf: bir yatırım bankacısı gibi tavsiye veren bir kişisel emeklilik planlama uygulaması. Tam keşiften ve tek bir onaydan sonra ThinkBrain aşağıdaki planı üretti.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">blok</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">veri nesnesi</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">akış</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">kural</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">entegrasyon</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">rol</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Login'den Scenario Modeling'e ve Admin Console'a üç yol haritası aşamasında 23 ekran. Ajanlar lansmana kadar 22 adımlık bir planı tamamladı.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Mevcut koddan</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Evcil hayvanlar, siparişler ve kullanıcılar için GitHub'dan içe aktarılan (26 dosya) herkese açık bir Spring Boot API'si. Kimse bir tasarım belgesi yazmadı; Think4Ever bir tane kurtardı.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">ekran</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">akış</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">kural</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">nesne</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">rol</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">modül</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">&ldquo;Kullanıcı adı benzersizdir&rdquo; ve &ldquo;Oturum belirteci 1 saat sonra sona erer&rdquo; gibi kurallar, onay için doğrudan sade dile kurtarıldı.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production Hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Natter mesajlaşma uygulaması</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Lovable ile geliştirilmiş bir React mesajlaşma ön yüzü. Bitmiş görünüyordu. Hazırlık incelemesi aksini söyledi.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">hazırlık</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">not</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">dosya</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">başarısız</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">uyarı</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">geçen</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Kimlik tamamen istemci tarafından sağlanıyordu; bu yüzden herkes herkesin kimliğine bürünebilirdi. Fix findings aracılığıyla doğrudan bir ajana devredildi.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Kod analizi sırasında alana göre dolan Proje Yapısı Haritası" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Yapı haritası</strong> Petstore analiz edilirken alana göre doluyor.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Bir ekranın sade dille özeti: nereye oturduğu ve kimin kullandığı" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Blok özeti</strong>: burada neler yapabileceğiniz, kimin kullandığı, bilinmesi gerekenler.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="İlişkileri olan Pet, User, Order, Category ve Tag veri nesneleri" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Veri nesneleri</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Stack, güvenlik, altyapı, ERD, DFD ve diğer diyagram kartlarını içeren Technical Diagrams galerisi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Teknik diyagramlar</strong> galerisi (Dev mode).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tasarım çıktıları canlı olduğunda ne değişir</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">An</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Canlı plan olmadan</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Think4Ever'ın çıktılarıyla</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Başlangıç</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Slaytlarda ve biletlerde gereksinimler, her ekip tarafından farklı yorumlanır</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Her sonraki çıktının türetildiği onaylı hedefler, roller, epikler ve hikâyeler</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Tasarım incelemesi</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Bir kez çizilmiş, bir sonraki sprint'e kadar bayatlamış diyagram</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Birlikte üretilen ve birbirine bağlı tutulan kavram, akışlar, veri ve ekranlar</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Ajan oturumu</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Her oturumun ilk bölümü veri modelini ve kuralları yeniden anlatmakla geçer</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Ajan şemayı, kuralları ve ekranları MCP üzerinden çeker ve onlara göre geliştirir</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Test</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Yazılan koddan tersine mühendislikle çıkarılan test senaryoları</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Onaylı akışlardan ve kural ihlal yollarından alınan test senaryoları</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Yayın</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Güvene dayalı devam/dur kararı</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Hazırlık puanı, not ve sıralı bulgular; düzeltmeler ajanlara devredilir</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Değişiklik ve göreve alıştırma</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Kodu okuyun, geriye kalana sorun</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Özetleri ve akışları okuyun, etkiyi planda kontrol edin, uyumlu kalmak için yeniden tarayın</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Kaynaklar ve notlar</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Çıktı açıklamaları:</strong> think4ever.com belgeleri (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), Think4Ever User Manual v1.1 ve nasıl yapılır kılavuzları <a href="/tr/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Niyetten Uygulama Geliştirme</a>, <a href="/tr/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Mevcut Kodu Bir Canlı Plan'a Dönüştürme</a> ve <a href="/tr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Think'te Tasarlayın, Claude'da Kodlayın</a>.</li>
<li><strong>Örnekler ve sayılar:</strong> Bu kılavuzlardan, Production Hardening teknik incelemesinden (Natter) ve <em>One Spec, Every Agent</em> teknik incelemesinden (Claude Code oturumu) alınmıştır. 24 saate karşı 48 saatlik iade örneği, think4ever.com Nasıl çalışır sayfasındandır.</li>
<li><strong>Personalar, sonuçlar ve mesajlar:</strong> Projenin Value and Differentiation taslağından gelir. Persona rutinleri ve aşama haritası, bu kılavuz için yazılmış önerilerdir; otomatik ürün davranışı değildir.</li>
<li><strong>Ekran görüntüleri:</strong> Teknik diyagram ve gereksinim belgesi ekran görüntüleri kullanıcı kılavuzundan gelir ve daha önceki Dev-mode arayüzünü gösterir.</li>
</ul>
</section>

</div>
