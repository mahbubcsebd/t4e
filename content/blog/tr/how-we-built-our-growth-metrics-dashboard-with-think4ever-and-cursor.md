---
title: "Büyüme Metrikleri Panomuzu Think4Ever ve Cursor ile Nasıl Oluşturduk"
seoTitle: "Büyüme Panomuzu Think4Ever ve Cursor ile Nasıl Kurduk"
description: "Sistemi Think4Ever'da tasarlayın, Cursor'a bir geliştirme özeti verin ve sonucu tasarımla karşılaştırın. Dahili büyüme metrikleri panomuzu iki günde bu şekilde oluşturduk."
seoDescription: "Sistemi Think4Ever'da tasarlayın, Cursor'a geliştirme özeti verin, sonucu tasarımla karşılaştırın. Büyüme panomuzu iki günde böyle oluşturduk."
date: "17 Kasım 2026"
readTime: "8 dk okuma"
category: "Ürün"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Think4Ever'daki her dahili araç, Think4Ever'da bir tasarım olarak başlar ve bir yapay zekâ kodlama ajanının yazdığı kodla biter. Sistemi Think4Ever'da tasarlar, ardından işe uygun ajana bir geliştirme özeti veririz: Codex, Claude ya da bu yazıda Cursor.</p>
<p class="mt-4">İşte gerçek bir örnek: yönetim ekibimizin Think4Ever'ın nasıl büyüdüğünü görmek için kullandığı pano. Kodu Cursor'ın yazdığı bu çalışma, <a href="/tr/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think'te Tasarlayın, Codex'te Kodlayın</a> eğitimimizdeki aynı düzeni izliyor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Tamamlanan pano: tüm veri kaynakları tek yerde." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Tamamlanan pano: tüm veri kaynakları tek yerde.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sorun: rakamlarımız sekiz farklı yerde duruyordu</h2>
<p>Büyüme verilerimiz, her biri hunisinin farklı bir bölümünü ölçen sekiz araca dağılmıştı; rakamlar çakışıyor ve bunları tekilleştirmenin kolay bir yolu yoktu. Yönetim ekibi, bir kişinin reklamı gördüğü andan proje oluşturduğu ana kadar edinim ve dönüşümün nasıl gittiğini ve en büyük sürtünmenin nerede olduğunu tek bir görünümde görmek istiyordu.</p>
<p class="mt-4">Bu yüzden şunları yapan tek bir pano oluşturmaya karar verdik:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Her ayki yeni hesapları ve reklam gösteriminden proje oluşturmaya kadar tüm hunisini izler</li>
<li>Platforma göre reklam harcamasını ve kanala göre açılış sayfası ziyaretlerini gösterir</li>
<li>Verileri HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn ve Google Ads'ten çeker</li>
<li>Yalnızca ekibimizin şirket çoklu oturum açma (SSO) ile giriş yapmasına izin verir</li>
</ul>
<p class="mt-4">Pano içinde her kişinin üç rolden biri vardır:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Rol</th><th class="py-3 px-4 font-bold border-b border-gray-200">Kim</th><th class="py-3 px-4 font-bold border-b border-gray-200">Neler yapabilir</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Yönetici</td><td class="py-3 px-4">Panoyu geliştiren ekip</td><td class="py-3 px-4">Her şeyi: veri kaynaklarını bağlama ve eşitleme, verileri düzenleme ve metrikleri yönetim için hazırlama</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Okuyucu</td><td class="py-3 px-4">Yönetim ve rakamlara ihtiyacı olan herkes</td><td class="py-3 px-4">Tüm metrikleri görüntüleme</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Reklam</td><td class="py-3 px-4">Pazarlama ekibi</td><td class="py-3 px-4">Okuyucunun yapabildiği her şey ve ayrıca reklam yükleyici: bir reklamı bir kez yükleyip Meta, LinkedIn ve Google Ads'te yayınlama</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Adım 1: Think4Ever'da tasarlayın</h2>
<p>İşe kod düzenleyicide başlamadık. Think4Ever'da, Design from intent ile başladık.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Hedefi tanımlayın.</strong> İstediğimiz metrikleri, bunları bölümlere nasıl ayıracağımızı, panoyu kimin kullanacağını ve "tamamlandı"nın neye benzediğini yazdık.</li>
<li><strong>Büyük kararları önce verin.</strong> Think4Ever açık soruları en baştan ortaya koydu: verilerin ne sıklıkla yenileneceği, hangi veritabanının kullanılacağı, aktif kullanıcının nasıl tanımlanacağı ve her veri kaynağının nasıl bağlanacağı.</li>
<li><strong>Gereksinim sorularını yanıtlayın.</strong> Üç tur boyunca metrik tanımlarını, tarih aralıklarını ve erişim kurallarını netleştirdik. Yapay zekânın karar vermesine yalnızca bir seçimin önemli olmadığı yerlerde izin verdik.</li>
<li><strong>Planı onaylayın.</strong> Hedefleri, rolleri, kuralları, iş akışlarını ve teknik kararları gözden geçirdik, ardından Approve &amp; Build düğmesine tıkladık.</li>
<li><strong>Ekranları gözden geçirin.</strong> Think4Ever, oturum açmadan zaman çizelgesi notlarına kadar dokuz ekranın tamamını oluşturdu. Ortada henüz kod yokken Preview Designs bölümünde kontrol ettik ve eksikleri giderdik.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Gereksinimler: hedefler, roller ve özellikler, herhangi bir kod yazılmadan önce üzerinde uzlaşıldı." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Gereksinimler: hedefler, roller ve özellikler, herhangi bir kod yazılmadan önce üzerinde uzlaşıldı.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="think4ever'daki plan: panonun her ekranı ve bloğu." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever'daki plan: panonun her ekranı ve bloğu.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Oluşturulan dokuz ekran, gözden geçirmeye hazır." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Oluşturulan dokuz ekran, gözden geçirmeye hazır.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="think4ever'da tasarlandığı haliyle Veri Kaynakları ekranı." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever'da tasarlandığı haliyle Veri Kaynakları ekranı.</figcaption>
</figure>
<p class="mt-4">Sonuç tek bir doğruluk kaynağı oldu: her metrik tanımlanmış ve her ekran üzerinde uzlaşılmıştı. Sonraki adımı hızlı yapan da buydu.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Adım 2: Tasarımı Cursor'a verin</h2>
<p>Tasarım onaylandıktan sonra kodu Cursor'ın yazmasına izin verdik. Cursor tasarımı doğrudan Think4Ever'dan MCP üzerinden okuduğu için kopyala-yapıştır yapılan bir şartnamede hiçbir şey kaybolmaz. Claude, Codex ve Cursor'ın nasıl bağlanacağı <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP belgelerimizde</a> açıklanıyor.</p>
<p class="mt-4"><strong>Cursor'ı bir kez bağlayın.</strong> Projede MCP &amp; Tools bölümünü açın ve bir erişim belirteci oluşturun. Think4Ever sunucusunu Cursor'ın MCP ayarlarına ekleyin, Cursor'ı yeniden başlatın ve Think4Ever araçlarının yüklendiğini kontrol edin. Adımlar <a href="/tr/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think'te Tasarlayın, Codex'te Kodlayın</a> eğitimimizdekilerle aynıdır.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever size Cursor kurulum parçacığını verir. Belirteciniz yalnızca bir kez gösterilir." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever size Cursor kurulum parçacığını verir. Belirteciniz yalnızca bir kez gösterilir.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever, Cursor'a bağlandı." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever, Cursor'a bağlandı.</figcaption>
</figure>
<p class="mt-4"><strong>Geliştirme özetini kopyalayın.</strong> UI Designs içinde Build UI düğmesine tıklayın ve özeti kopyalayın. Özet, ajana herhangi bir kod yazmadan önce kavramı, teknik gereksinimleri ve ekran tasarımlarını yüklemesini söyler.</p>
<p class="mt-4"><strong>Boş bir klasörde başlayın.</strong> Cursor'da yeni bir klasör açtık, özeti yapıştırdık ve Cursor'ın tasarımı çekmesine izin verdik.</p>
<p class="mt-4">Cursor buradan MySQL veritabanı ve sade JavaScript ön yüzü olan bir Node.js ve Express uygulaması oluşturdu. Veri kaynaklarını bağladı ve her ekranı onaylanmış tasarımlara göre geliştirdi. Geliştirme Cursor'da çalışır; bu nedenle hiçbir Think4Ever kredisi harcamaz.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor, panoyu think4ever tasarımından oluşturuyor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor, panoyu Think4Ever tasarımından oluşturuyor.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Kodu geri getirme</h3>
<p>Tasarım ile kodu uyumlu tutmak için projeyi Think4Ever'ın sürüm kontrolü üzerinden GitHub'a bağladık. Cursor'dan tek bir push ve Think4Ever'da tek bir pull yeterli oldu; Think4Ever kodu okudu ve Cursor'ın oluşturduklarını haritaladı.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Panonun GitHub'daki kodu." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Panonun GitHub'daki kodu.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever kodu geri okur ve tasarımla eşleştirir." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever kodu geri okur ve tasarımla eşleştirir.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Parçalar nasıl bir araya geliyor: pano okumadan önce her kaynak tek bir veritabanına iner." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Parçalar nasıl bir araya geliyor: pano okumadan önce her kaynak tek bir veritabanına iner.</figcaption>
</figure>
<p class="mt-4">Think4Ever ayrıca kodu kendi geliştirme kurallarımıza göre kontrol etti. API rotalarının ayrı klasörlerde değil, tek bir sunucu dosyasında yer aldığını işaretledi. Dahili bir araç için şimdilik bu sorun değil; büyümeden önce bölünüp bölünmemesi gerektiğini üretim sağlamlaştırma incelememiz gösterecek.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Adım 3: Tasarımla karşılaştırarak kontrol edin</h2>
<p>Tasarım Think4Ever'da durduğu için "tamamlandı mı?" sorusunun net bir yanıtı var. Cursor'dan çalışmasını plana göre kontrol etmesini istedik:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Tasarımlardaki her ekranın bir sayfası var</li>
<li>Koddaki metrik tanımları üzerinde uzlaştıklarımızla eşleşiyor</li>
<li>Roller uygulanıyor: okuyucular verileri düzenleyemez veya kaynakları eşitleyemez</li>
<li>Her grafiğin boş, yükleniyor ve hata durumları var</li>
<li>Testler ve derleme temiz bir checkout'ta geçiyor</li>
</ul>
<p class="mt-4">Kod tasarımdan saptığında ajanla tartışmadık. Ona ilgili ekranları ve kuralları Think4Ever'dan yeniden yüklemesini ve boşluğu gidermesini söyledik. Bir değişiklik istediğimizde önce tasarımda yaptık, ardından Cursor'ın güncellenmiş özetten yeniden oluşturmasını sağladık.</p>
<p class="mt-4">İlk istemden ekibin her gün kullandığı bir panoya kadar iki gün sürdü; buna ekip üyelerinin paralel yaptığı değişiklikler de dahildir.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tek tasarım, birçok kodlama ajanı</h2>
<p>Pano tek seferlik bir iş değil. Geliştirdiğimiz her dahili araç aynı döngüyü izler: Think4Ever'da tasarlayın, işe uygun herhangi bir yapay zekâ kodlama ajanıyla geliştirin ve sonucu tasarımla karşılaştırarak kontrol edin.</p>
<p class="mt-4">Bu sayede çalışma biçimimizi değiştirmeden her proje için ajanı seçebiliyoruz: düzenleyicide kalmak istediğimizde Cursor, uzun otonom çalışmalar için Codex, bir aracı gözden geçirip mantığındaki boşlukları bulmak için Claude. Claude Code'u geliştirici olarak kullanmak isterseniz <a href="/tr/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Think'te Tasarlayın, Claude'da Kodlayın</a> eğitimimize bakın. Tasarım, kurallar ve kontrol listesi aynı kalır.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="think4ever'daki tek bir tasarım her kodlama ajanını besler." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever'daki tek bir tasarım her kodlama ajanını besler.</figcaption>
</figure>
<p class="mt-4">Bu şekilde geliştirdiğimiz diğer araçlar arasında erken geliştiriciler programımız için bir araç ve yaptıklarımızı ve hâlâ eksik olanları izleyen Research Hub bulunuyor.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Neler öğrendik</h2>
<p><strong>Koddan önce metrikleri tanımlayın.</strong> Pano hatalarının çoğu tanım hatasıdır. Gereksinimler sırasında aktif kullanıcının ne sayıldığını netleştirmek bizi yeniden işten kurtardı.</p>
<p class="mt-4"><strong>İstemi değil, tasarımı değiştirin.</strong> Bir şeyin değişmesi gerektiğinde Think4Ever'da güncelleyin ve yeniden oluşturun. Tasarım doğruluk kaynağı olarak kalır.</p>
<p class="mt-4"><strong>Özeti güncel tutun.</strong> Tasarımı değiştirdiğinizde veya proje değiştirdiğinizde özeti yeniden kopyalayın; aksi hâlde ajan eski bir sürümle çalışır.</p>
<p class="mt-4"><strong>Belirteçlere parola gibi davranın.</strong> Onları koddan ve ekran görüntülerinden uzak tutun, sızanları iptal edin.</p>
<p class="mt-4"><strong>Her aracı en iyi yaptığı iş için kullanın.</strong> Her zamankinden fazla yapay zekâ ajanı var. Asıl iş, hangisinin hangi işe uyduğunu bilmek ve onları birbirine bağlamak. Think4Ever bu bağlantıyı kolaylaştırır ve bağlamın kaybolmasını önler.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kendiniz deneyin</h2>
<p>Ertelediğiniz bir dahili aracı seçin. Think4Ever'da tasarlayın, en sevdiğiniz kodlama ajanını bağlayın ve özetten geliştirmesine izin verin. 500 kredi ile <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">ücretsiz başlayabilirsiniz</a>.</p>
<p class="mt-4">Adım adım kurulumu mu istiyorsunuz? Eğitimimize bakın: <a href="/tr/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Think'te Tasarlayın, Codex'te Kodlayın</a>Aynı adımlar Cursor için de geçerlidir.</p>
</section>
</div>
