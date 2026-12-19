---
title: "Nasıl Yapılır: Mevcut Kodu Bir Canlı Plan'a Dönüştürme"
date: '2026-10-10'
description: "Think4Ever'ın mevcut deponuzu nasıl analiz ettiğini ve kodla güncel kalan eksiksiz bir tasarım yapıları kümesi oluşturduğunu öğrenin."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Genel Bakış</h2>
<p>Geliştiriciler yapay zekâ asistanlarıyla her zamankinden hızlı kod yazıyor; bu çoğu zaman mimari bağlam ve iş kuralları pahasına oluyor. Elle yapılan kod incelemeleri ve testler bazı sorunları yakalar, ancak biri tarafından elle güncel tutulan tasarım belgelerine bağlıdır. Think4Ever mevcut deponuzu analiz eder ve şunu oluşturur: <strong>Canlı Plan</strong>: kodla güncel kalan eksiksiz bir tasarım yapıları kümesi.</p>

<p class="mt-4">Think4Ever kodunuzdan şunları oluşturur:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Gereksinim spesifikasyonları</strong></li>
<li><strong>İşlevsel mimari:</strong> her ekran ve akış, uçtan uca</li>
<li><strong>Uygulama teknik mimarisi:</strong> ön yüz arayüzü, arka uç API'leri ve veri modeli; her blok kendi dosyalarına eşlenir</li>
<li><strong>Kavram haritası:</strong> ekranların ve yapı taşlarının, düz dille özetlerle birlikte bir sistem haritası</li>
<li><strong>İş akışları</strong> ve <strong>iş kuralları</strong></li>
<li><strong>Arayüz tasarımları</strong> ve <strong>veri nesneleri</strong></li>
<li><strong>Roller ve izinler</strong>ayrıca entegrasyon haritaları, API uç noktaları, durum ve yaşam döngüsü olayları, işler, ortamlar ve yapılandırma</li>
</ul>

<p class="mt-4">Bunu geliştiricileri onboarding'e almak, bir sistemi değiştirmeden önce gözden geçirmek veya mevcut bir uygulamayı Think4Ever'a getirmek için kullanın; böylece yeni iş tasarıma sadık kalır.</p>

<p class="mt-4">Bu kılavuz herkese açık <a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a> örneğini izler: evcil hayvanlar, siparişler ve kullanıcılar için bir Spring Boot API'si. Mevcut kodu analiz etmek iki başlangıç noktasından biridir. Diğeri niyetten tasarım yapmaktır; şurada ele alınır: <a href="/tr/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Nasıl Yapılır: Think4Ever'da Niyetten Uygulama Geliştirme</a>. İkisi de aynı Canlı Plan'a çıkar.</p>

<p class="mt-4"><strong>Önce izleyin:</strong> tüm akışı iki dakikalık <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Code &rarr; Design videosunda</a>görün; ayrıca <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> ana sayfasında da.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 1: Kodunuzu getirin</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Analyze existing code'u seçin.</strong> Bir proje başlattığınızda Think4Ever şunu sorar: <em>"What do you need to understand or change?"</em> Şunu seçin: <strong>Analyze existing code &rarr; Analyze a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="Neyi anlamak veya değiştirmek istiyorsunuz?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Think4Ever'ı depoya yönlendirin.</strong> Bu kılavuz herkese açık bir GitHub URL'sinden içe aktarır. Şunu girin: <strong>Repository URL</strong>, örneğin <code>https://github.com/OpenAPITools/openapi-petstore.git</code>, ve <strong>Branch</strong>, örneğin <code>main</code>.</li>
<li><strong>Import'a tıklayın.</strong> Think4Ever deponun bir anlık görüntüsünü proje klasörünüze indirir ve sistemi haritalamaya başlar.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="Herkese açık bir GitHub URL'sinden içe aktarma" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 2: Think4Ever'ın kodu analiz etmesine izin verin</h2>
<p>Think4Ever kod tabanını dosya dosya okur ve ilerledikçe kavramı, iş akışlarını, veri nesnelerini ve izinleri oluşturur. Üstteki bir çubuk ilerlemeyi gösterir; örneğin <strong>0/26 files</strong>. Sayfayı açık tutun: analiz bittiğinde kavram otomatik olarak senkronize olur.</p>

<p class="mt-4">Çalışırken <strong>Project Structure Map</strong> dolar. İlişkili kod, Pet Inventory Management, Order Management ve User Account Management gibi alanlarda gruplanır. Her bulgu düz bir dille yazılır, alan, rol ve teknolojiye göre etiketlenir ve geldiği kaynak dosyalara bağlanır.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="Project Structure Map" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Analiz bittiğinde kod tabanı için eksiksiz bir Uygulama Planınız olur. Sonraki adım onu nasıl keşfedeceğinizi gösterir.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 3: Planı keşfedin</h2>
<p>Plan, projenin üstündeki sekmelerde düzenlenir: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong>, <strong>UI Designs</strong> ve daha fazlası. Petstore için Think4Ever 10 ekran, 10 iş akışı, 11 iş kuralı, 6 veri nesnesi ve 4 rol buldu.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ekranlar ve yapı taşları</h3>
<p> <strong>Concept</strong> sekmesi, her kod modülünün ve blokların nasıl ilişkili olduğunun bir sistem haritasıdır. Bir bakışta genel görünüm için tam görünümle başlayın, ardından ayrıntıya inmek için herhangi bir düğüme yaklaşın. Tasarımı bütün olarak anlamak, işlevsel olarak eksiksiz olduğunu kontrol etmek ve bağımlılıkları haritalamak için kullanın.</p>

<p class="mt-4">Her ekran ve blok, içerdiği alanları, düğmeleri ve bağlantıları gösterir. Petstore dört modül olarak çıktı: API Portal &amp; Auth, Pet Management, Store &amp; Orders ve User Management. Müşteri yolculuğu da gösterilir: yetkilendirme, gezinme, bir evcil hayvanı görüntüleme, sipariş verme ve siparişi yönetme.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="Concept sekmesi sistem haritası" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Özetini okumak için herhangi bir bloğu açın: <strong>Summary</strong>: ekranda neler yapabileceğiniz, uygulamada nereye oturduğu, onu kimin kullandığı ve bilinmesi gerekenler. Özeti kopyalayabilir veya yeniden oluşturabilirsiniz.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="Özet penceresi" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">İşlevsel ve teknik mimari</h3>
<p> <strong>Functional Architecture</strong> sekmesi tüm uygulama kavramını haritalar: tüm ekranlar ve akışlar, uçtan uca. Uygulamanın ne yaptığını anlamak için artık kodu okumanız gerekmez.</p>

<p class="mt-4"> <strong>uygulama teknik mimarisi</strong> tam yığını kapsar: ön yüz arayüzü, arka uç API'leri ve veri modeli. Bileşenler katmana göre gruplanır; örneğin istemci, web/API sunucusu, uygulama servisleri, veri deposu, güvenlik ve yetkilendirme ve CI/CD ve dağıtım. Her blok teknolojilerini ve arkasındaki belirli dosyalara, betiklere ve yapılandırma modüllerine bağlantıları listeler. Çalışma zamanını, bileşenlerini, kaynak dosyalarını ve ilişkilerini görmek için bir gruba tıklayın.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="Teknik mimari" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">İş akışları</h3>
<p> <strong>Business Flows</strong> sekmesi her süreci tetikleyiciden sonuca kadar haritalar; başarı ve hata yolları ve her adımın dokunduğu veri dahil. Açıklamasını, tetikleyicisini, aktörlerini ve numaralı adımlarını görmek için bir akışa tıklayın. Örneğin Pet Search &amp; Discovery: durum değerlerini doğrula, depoyu sorgula, ardından evcil hayvan listesini veya 400 hatasını döndür.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="Business Flows" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tasarımın eksiksiz olması için akışları kullanarak UX etkileşimlerini, durum değişikliklerini ve iş mantığını kontrol edin ve tamamlayın.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">İş kuralları</h3>
<p> <strong>Business Rules</strong> sekmesi koddaki gizli kuralları düz bir dille ve kısa bir ifade olarak listeler. Her kural türünü (kısıt, doğrulama veya otomasyon), önem derecesini, ait olduğu yol haritası aşamasını, dokunduğu nesneleri ve akışları ve <strong>ihlal durumunda</strong>ne olduğunu gösterir. Örneğin: "Kullanıcı adı benzersiz iş anahtarıdır"; kullanıcı adı zaten varsa 400 hatasıyla reddedilir.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="Business Rules" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Uygulama, iş veya uyumluluk gereksinimleri değiştikçe buraya yeni kurallar ekleyin; böylece plan, kodun neden öyle davrandığını kaydetmeye devam eder.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Veri nesneleri</h3>
<p> <strong>Data Objects</strong> görünümü her varlığın alanlarını, türlerini ve anahtarlarını ve varlıkların birbiriyle nasıl ilişkili olduğunu gösterir; örneğin bir kategoriye ait evcil hayvan veya evcil hayvan başına birçok sipariş.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="Data Objects" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 4: Sistemi güvenle değiştirin</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Tasarımı geliştirin</h3>
<p> <strong>Concept</strong> sekmesinde bir bloğu açın ve değiştirmek için düzenle'ye tıklayın:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>adı ve açıklaması</li>
<li>ait olduğu <strong>yol haritası aşaması</strong> ; örneğin Phase 2: Security &amp; Authorization</li>
<li> <strong>öğeleri</strong>: ekrandaki alanlar, düğmeler ve onay kutuları. Şunları kullanın: <strong>Add New Item</strong> ya da <strong>Remove</strong>.</li>
<li> <strong>bağlantıları</strong> diğer ekranlarla, onları birbirine bağlayan eylemle birlikte. Şunu kullanın: <strong>Add New Connection</strong> ya da <strong>Remove</strong>.</li>
</ul>

<p class="mt-4">Ardından şuna tıklayın: <strong>Save</strong>. Ayrıca değişiklikleri sizin için yapması için sohbette ThinkBrain'den isteyebilirsiniz.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="Edit Block penceresi" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Her değişikliği niyete sadık tutun</h3>
<p>Kodu değiştirmeden önce değişiklikleri plana göre planlayın. Önerilen bir uygulamayı onaylı iş kurallarıyla karşılaştırın ve bir değişikliğin başka neleri etkilediğini görmek için akışları, veri nesnelerini ve mimariyi kullanın.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Zaten kullandığınız araçlarla geliştirin</h3>
<p> <strong>Think MCP Server</strong> gözden geçirilmiş planı, Claude Code, Codex, Cursor, VS Code, Gemini CLI, Devin ve Windsurf dahil kodlama araçlarınıza Model Context Protocol üzerinden sunar. Kodu hangi araç veya model yazarsa yazsın aynı tasarımdan çalışır. Claude Code ile tam kurulum için bkz. <a href="/tr/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Nasıl Yapılır: Think'te Tasarlayın, Claude'da Kodlayın</a>. Think4Ever ajanlarının uygulamayı geliştirmesini veya genişletmesini isterseniz bunun yerine şunun 4. adımını izleyin: <a href="/tr/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Nasıl Yapılır: Think4Ever'da Niyetten Uygulama Geliştirme</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="Think MCP Server" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Netlik, tutarlılık ve kontrol</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Netlik</strong> tüm sistemin her rol için nasıl çalıştığı konusunda</li>
<li><strong>Tutarlılık</strong> her değişikliğin etkileri konusunda, onaylı iş kurallarına göre kontrol edilir</li>
<li><strong>Kontrol</strong> kodlama araçlarınız, modelleriniz ve ortamlarınız genelinde işin üzerinde</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">İpuçları ve SSS</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Analiz sırasında sayfayı açık tutun.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kavram, analiz bittiğinde otomatik olarak senkronize olur.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Özetlerle başlayın.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Birini onboarding'e almak için önce ekran özetlerini ve iş akışlarını, ardından mimariyi okumasını sağlayın. Kodu okumaktan çok daha hızlıdır.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>İş kurallarını kontrol edin.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Think4Ever'ın bulduğu kurallar çoğu zaman kimsenin yazmadığı mantıktır. Onları iş sahibiyle gözden geçirin ve niyete uymayan her şeyi düzeltin.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever deponuzu değiştirir mi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>İçe aktarma, deponun bir anlık görüntüsünü Think4Ever proje klasörünüze alır. Kaynak depo kendisi değiştirilmez.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kod daha sonra değişirse ne olur?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Think4Ever'dan kodu yeniden taramasını isteyin. Yapıyı ve kavramları günceller; böylece plan yeniden koda uyar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bir fikirden başlayabilir miyim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Evet. Şunu seçin: <strong>Design from intent</strong>. Bkz. <a href="/tr/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Nasıl Yapılır: Think4Ever'da Niyetten Uygulama Geliştirme</a>.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Denemeye hazır mısınız? İlk Canlı Plan'ınızı şurada ücretsiz oluşturun: <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> ve şunu seçin: <strong>Analyze existing code</strong>.</p>
</section>
