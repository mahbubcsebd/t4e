---
title: "Nasıl Yapılır: Think'te Tasarlayın, Codex'te Kodlayın"
date: '2026-10-15'
description: "OpenAI Codex'i MCP üzerinden Think4Ever'a bağlamayı ve projenizi geliştirmeyi öğrenin."
category: "Geliştirme"
readTime: "5 dk okuma"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Genel Bakış</h2>
<p>Uygulamayı Think4Ever'da tasarlarsınız: iş niyetinden onaylanmış plana ve arayüz ekranlarına kadar. Ardından OpenAI Codex, tasarımı MCP üzerinden Think4Ever'dan okuyarak uygulamayı bilgisayarınızda geliştirir. Codex kodu yazıp test ederken, kendi OpenAI aboneliğinizle çalışır ve Think4Ever tasarımın doğruluk kaynağı olarak kalır.</p>

<p class="mt-4">Bu kılavuz gerçek bir örneği izler: <strong>AppointFlow</strong>. Müşterileri hizmet sağlayıcılarla buluşturan, müşteriler, sağlayıcılar ve yöneticiler için ayrı panolara sahip bir randevu rezervasyon sistemi. Kılavuz şunları kapsar:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Uygulamayı niyetten tasarlama ve planı onaylama</li>
<li>Bir tema seçme ve arayüz ekranlarını oluşturma</li>
<li>Codex'i Think4Ever'a bağlama</li>
<li>Codex'e bir geliştirme özeti verme ve geliştirdiklerini doğrulama</li>
</ul>

<p class="mt-4">Aynı yaklaşım Claude Code ile de çalışır. Bkz. <a href="/tr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Nasıl Yapılır: Think'te Tasarlayın, Claude'da Kodlayın</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Başlamadan önce</h2>
<p>Şunlara ihtiyacınız var:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Bir Think4Ever hesabı</li>
<li>Kurulu ve OpenAI hesabınızla oturum açılmış Codex</li>
<li>Codex'in onu Think4Ever'a bağlayan npx köprüsünü çalıştırabilmesi için Node.js</li>
<li>Uygulama için bilgisayarınızda boş bir klasör</li>
</ul>

<p class="mt-4">Erişim belirteçlerini ekran görüntülerinin ve kaynak kontrolünün dışında tutun.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Adım 1: Uygulamayı Think4Ever'da tasarlayın</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Design from intent'i seçin.</strong> Bir proje oluşturun ve şunu seçin: <strong>Design from intent &rarr; Design a system</strong>. Bu yol, tek bir satır kod yazılmadan önce bir iş sonucunu gözden geçirilebilir bir sistem tasarımına dönüştürür.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Think4Ever'da Design from intent'i seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>İş hedefini anlatın.</strong> Uygulamanın neyi başarması gerektiğini yazın: kullanıcılar, ana iş akışları, iş kısıtları, tercih edilen teknoloji yığını, entegrasyonlar ve başarının neye benzediği. Önemliyse spesifikasyonlar veya maketler ekleyin. Ardından şuna tıklayın: <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="İş hedefini anlatın" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>İlk kararları çözün.</strong> Think4Ever, açıklamanızdaki çatışmaları ve açık seçimleri işaretler; örneğin teknoloji yığını uyumsuzluğu, ORM, ödeme modeli ve bildirim kanalları. Tasarımın gizli varsayımlara dayanmaması için her biri için amaçlanan seçeneği belirleyin, ardından şuna tıklayın: <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="İlk kararları çözün" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Requirements Analysis turlarını tamamlayın.</strong> Her tur daha spesifik sorular sorar; örneğin rezervasyon slotlarının nasıl oluşturulduğu, depozitoların nasıl çalıştığı veya müşterilerin misafir olarak rezervasyon yapıp yapamayacağı. Eşleşen seçeneği seçin, kendi yanıtınızı <strong>Add new item</strong>ile ekleyin ya da <strong>Let AI decide</strong> seçeneğini yalnızca seçim gerçekten önemli değilse işaretleyin. Her turdan sonra <strong>Submit Answers</strong> düğmesine tıklayın.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis Tur 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis Tur 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Planı onaylayın.</strong> Bir araya getirilen hedefleri, rolleri, kuralları, iş akışlarını ve teknik kararları gözden geçirin. Eksik veya çelişkili olan her şeyi düzeltin, ardından şuna tıklayın: <strong>Approve &amp; Build</strong>. Bu, ürün tanımından oluşturulan tasarıma geçiştir.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Planı onaylayın" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Bir tema seçin.</strong> Ürüne uyan görsel temayı seçin. Bir temayı keşfetmek için <strong>Full Demo</strong> seçeneğine tıklayın, ardından şunu seçin: <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Bir tema seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Arayüzü oluşturun.</strong> Arayüz oluşturmayı başlatın ve bitmesini bekleyin. Ekranlar tamamlandıkça görünür. AppointFlow, müşteri, sağlayıcı ve yönetici akışlarını kapsayan 21 ekran aldı.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Arayüz ekranlarını oluşturun" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Ekranları gözden geçirin.</strong> Şunu açın: <strong>UI Designs</strong> ve galeriyi ve tüm ana akışlardaki etkileşimli <strong>Preview Designs</strong> maketini kontrol edin. Kodlamaya başlamadan önce eksik ekranları veya ürün kararlarını Think4Ever'da düzeltin.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Arayüz ekranlarını gözden geçirin" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Adım 2: Codex'i Think4Ever'a bağlayın</h2>

<p>Bağlantıyı bir kez kurarsınız. Bundan sonra bilgisayarınızdaki her Codex oturumu Think4Ever tasarımlarınızı okuyabilir.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever projenizde şunu açın: <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Şuna tıklayın: <strong>Create token</strong> ve hemen kopyalayın. Yalnızca bir kez gösterilir. Belirteçleri daha sonra şuradan yönetebilir veya iptal edebilirsiniz: <strong>API &rarr; Access Tokens</strong>.</li>
<li>Oluşturulan yapılandırma bloğunu Codex yapılandırma dosyanıza kopyalayın: <code>~/.codex/config.toml</code>. Codex, Think4Ever'ın HTTP sunucusuna mcp-remote köprüsü üzerinden ulaşır. Blok, kendi sunucu adresiniz ve belirtecinizle şöyle görünür:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>Dosyayı kaydedin ve Codex'i yeniden başlatın. Think4Ever araçları yeni oturumda yüklenir.</li>
<li>Bağlantıyı kontrol edin: Codex'ten Think4Ever araçlarını listelemesini veya etkin projenizin adını söylemesini isteyin.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="MCP and Tools — Think4Ever'daki Codex paneli" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Belirteci asla deponuza işlemeyin.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Adım 3: Codex'e geliştirme özetini verin</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Build with Codex'i seçin.</strong> UI Designs içinde şuna tıklayın: <strong>Build UI</strong>. Şu soruda: <strong>How do you want to build it?</strong>, şunu seçin: <strong>Codex</strong>. Codex, OpenAI aboneliğinizle bilgisayarınızda geliştirir; bu nedenle hiçbir Think4Ever kredisi kullanılmaz.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="UI Designs içinde Build with Codex'i seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Özeti kopyalayın.</strong> Codex paneli tek seferlik bağlantıyı özetler (şu bağlantıyla: <strong>Open the connection guide</strong>) ve projeye özel bir geliştirme özeti gösterir. Şuna tıklayın: <strong>Copy the brief</strong>. Özet projenizi ve kavramınızı adlandırır ve Codex'e kod yazmadan önce etkin kavramı, teknik gereksinimleri, her kavram bloğunu ve her arayüz tasarımını yüklemesini söyler. Projeleri değiştirdiğinizde veya kavramı yeniden oluşturduğunuzda yeniden kopyalayın.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Codex panelinden geliştirme özetini kopyalayın" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Boş bir proje klasörü açın.</strong> Codex'te boş bir klasör oluşturun veya seçin ve proje kökü olarak açın. Codex uygulamayı ve proje talimatlarını oraya yazar.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Codex'te boş bir proje klasörü açın" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Özeti yapıştırın ve gönderin.</strong> Yeni bir görev başlatın, özetin tamamını yapıştırın ve gönderin. Codex herhangi bir dosya oluşturmadan önce tasarımı Think4Ever'dan yüklesin. Özet ayrıca Codex'e spesifikasyon belirsiz olduğunda tahmin etmek yerine sormasını ve geliştirmeyi bitmiş saymadan önce kodunu Think4Ever'ın sağlamlaştırma kontrol listesine göre kontrol etmesini söyler.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Özeti yapıştırın ve Codex'e gönderin" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Adım 4: Uygulamayı geliştirin ve doğrulayın</h2>

<p>Codex uygulamayı iskeletler, bağımlılıkları kurar, kontrollerini çalıştırır ve sonucu Think4Ever tasarımıyla karşılaştırır. Her komutu yalnızca projenize ve ortamınıza uyduğunda onaylayın.</p>

<p class="mt-4">Bittiğinde şunları kontrol edin:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Teknoloji yığını Think4Ever teknik gereksinimleriyle eşleşiyor</li>
<li>Think4Ever'daki her önemli ekranın bir rotası veya uygulama durumu var</li>
<li>Roller, izinler, doğrulama, hata durumları ve iş kuralları kodda uygulanıyor</li>
<li>Yerleşim, formlar, gezinme ve duyarlı davranış arayüz tasarımlarıyla eşleşiyor</li>
<li>Testler ve üretim derlemesi geçiyor ve uygulama temiz bir checkout'tan başlıyor</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Yararlı takip istemleri</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"Mevcut uygulamayı her Think UI tasarımıyla karşılaştır ve kodu değiştirmeden önce kalan farkları listele."</em></li>
<li><em>"Testleri ve üretim derlemesini çalıştır, hataları düzelt, ardından komutları ve sonuçları özetle."</em></li>
<li><em>"Think rol tanımlarını yeniden yükle ve her rotada eksik izin uygulamasını kontrol et."</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sorun giderme</h2>

<p class="mt-4"><strong>Codex Think4Ever araçlarını görmüyor.</strong> Codex'i, <code>config.toml</code>dosyasını değiştirdikten sonra yeniden başlatın. Köprü başlamazsa Node.js ve npx'in kurulu olduğunu kontrol edin.</p>

<p class="mt-4"><strong>Kimlik doğrulama hataları.</strong> Think4Ever'da yeni bir belirteç oluşturun, eskisini <code>config.toml</code>içinde değiştirin ve Codex'i yeniden başlatın. Açığa çıkan her belirteci iptal edin.</p>

<p class="mt-4"><strong>Codex yanlış tasarımı açıyor.</strong> Yeni bir geliştirme özeti kopyalayın ve proje ve kavram kimliklerini kontrol edin.</p>

<p class="mt-4"><strong>Uygulama tasarımdan sapıyor.</strong> Codex'ten daha fazla kod düzenlemeden önce ilgili Think4Ever ekranlarını ve iş kurallarını yeniden yüklemesini isteyin.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kaynaklar</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/tr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Nasıl Yapılır: Think'te Tasarlayın, Claude'da Kodlayın</a>, Claude Code ile aynı iş akışı</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAI Codex MCP belgeleri</a></li>
</ul>
</section>

</div>
