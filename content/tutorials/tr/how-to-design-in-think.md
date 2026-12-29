---
title: "Nasıl Yapılır: Think'te Tasarlayın, Claude'da Kodlayın"
date: "2026-10-07"
description: "Claude Code'u Think4Ever'a bağlamayı ve projenizi geliştirmeyi öğrenin."
author: 'Sunil'
category: "Geliştirme"
readTime: "5 dk okuma"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Genel Bakış</h2>
<p>Think4Ever projenizin tasarımını tutar: kavramlar, gereksinimler, akışlar, arayüz ekranları ve görevler. Claude Code kodu yazar. Think MCP sunucusu ikisini birbirine bağlar; böylece Claude Code Think tasarımınızı okur ve ona göre geliştirir.</p>

<p class="mt-4">Bu kılavuz şunları nasıl yapacağınızı gösterir:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Bir Claude Code projesini yaklaşık iki dakikada Think4Ever'a bağlama</li>
<li>Kodun nasıl ve nerede geliştirileceğini seçme</li>
<li>Uygulamayı herkese açık bir Think4Ever URL'sinde geliştirme, test etme ve çalıştırma</li>
<li>Think4Ever ile kodunuzu senkron tutma</li>
</ul>

<p class="mt-4">Aynı adımlar, Cursor veya OpenAI Codex gibi MCP'yi destekleyen her kodlama ajanıyla çalışır.</p>

<p class="mt-4"><strong>Kimin için.</strong> Küçük bir projede tek başınıza çalışıyorsanız Claude Code tek başına yeterli olabilir. Birden fazla geliştirici bir projeyi paylaştığında veya arkasındaki iş akışlarını görmeniz ve kontrol etmeniz gerektiğinde Think4Ever'ı Claude Code ile birlikte kullanın. Think4Ever projenin ortak "beynini" tuttuğu için ekip üyeleri kendi Claude Code oturumlarından paralel çalışabilir.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Parçalar nasıl bağlanır" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Parçalar nasıl bağlanır</figcaption>
</figure>

<p>Claude Code tasarımı Think4Ever projenizden okur ve kodu, uygulamanın çalıştığı Think4Ever çalışma alanına yazar.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Başlamadan önce</h2>
<p>Şunlara ihtiyacınız var:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Bir Think4Ever hesabı ve kavramı hazır bir proje (gereksinimler, akışlar ve ideal olarak arayüz ekranları)</li>
<li>Windows veya macOS'ta kurulu Claude Code</li>
<li>Bu proje için bilgisayarınızda boş bir klasör</li>
<li>İsteğe bağlı: Kodun kendi deponuzda olmasını istiyorsanız Git veya başka bir sürüm kontrol sistemi</li>
</ul>

<p class="mt-4"><strong>İpucu:</strong> kodlamaya başlamadan önce arayüz ekranlarını Think4Ever'da tasarlayın. Demo uygulama bu adımı atladığı için ekranları Claude Code kendisi tasarladı. Ekranlar önce Think4Ever'da planlandığında uygulama bunlara göre ekran ekran geliştirilir ve sonuç çok daha iyi görünür.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Adım 1: Claude Code'u Think4Ever'a bağlayın</h2>
<p>Projeye bir kez bağlanırsınız. Yaklaşık iki dakika sürer.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Bilgisayarınızda proje için bir klasör oluşturun, bir terminal açın, <code>cd</code> komutuyla klasöre geçin ve Claude Code'u başlatın.</li>
<li>Think4Ever'da projenizi açın ve şunu seçin: <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="MCP ve Araçlar menüsü" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Şuna tıklayın: <strong>Create token</strong> ve belirteci hemen kopyalayın. Yalnızca bir kez gösterilir. Belirteçleri daha sonra şuradan yönetebilir veya iptal edebilirsiniz: <strong>API → Access Tokens</strong>.</li>
<li>Aynı sayfadaki <strong>Add the server</strong> komutunu kopyalayın. Şöyle görünür:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="MCP Claude Code sayfası" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Komutu terminalinize yapıştırın veya Claude Code'a yapıştırıp çalıştırmasını sağlayın. Claude Code, Think4Ever MCP sunucusunun eklendiğini ve bağlandığını doğrular.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Claude Code terminal kurulumu" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Claude Code'u aynı klasörde yeniden başlatın. Yeni bir MCP sunucusunun araçları yalnızca yeni bir oturumda yüklenir. Ayrıca yüklendiklerini doğrulamak için <code>/mcp</code> komutunu çalıştırabilirsiniz.</li>
<li>Bağlantıyı kontrol edin. Claude Code'a şuna benzer bir şey sorun: <em>"Think4Ever projemi görüyor musun?"</em> Projenizin adını söylemelidir.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Claude Code ile bağlantıyı kontrol etme" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kurulumu ekibinizle paylaşmak için aynı sayfa ayrıca şunları sunar: <code>--scope user</code> (her projede kullanılabilir) ve depoya işleyebileceğiniz bir <code>.mcp.json</code> dosyası. Token'ınızı commit ettiğiniz bir dosyaya asla koymayın. Paylaşılan dosyanın token'ı bir ortam değişkeninden okumasını sağlayın ve herkes kendi token'ını oluştursun.</p>

<p class="mt-4">Bağlandıktan sonra Claude Code, projenizi okumak ve değiştirmek için Think MCP araçlarını kullanabilir:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Alan</th><th class="px-6 py-3 border border-gray-200">Ajanın yapabilecekleri</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projeler</td><td class="px-6 py-4 border border-gray-200">Projeleri listeleme, getirme, oluşturma ve güncelleme</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Kavram</td><td class="px-6 py-4 border border-gray-200">Etkin kavramı getirme, teknoloji seçeneklerini listeleme</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Görevler</td><td class="px-6 py-4 border border-gray-200">Görevleri listeleme, bir görevi getirme</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Dosyalar</td><td class="px-6 py-4 border border-gray-200">Dosya ağacını getirme, dosyaları arama, dosyaların içinde arama, bul ve değiştir, dosyaları silme</td></tr>
</tbody>
</table>
</div>

<p>Her aracı görmek için Think4Ever projenizde şunu açın: <strong>MCP & Tools → Tools & Test</strong> ve şuna tıklayın: <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="MCP Araçları listesi" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Adım 2: Nasıl geliştireceğinizi seçin</h2>
<p>Claude Code'a bu projeyi nasıl geliştirebileceğinizi sorun; örneğin: <em>"Hangi geliştirme seçeneklerimiz var?"</em> Yerel veya bulut demenize gerek yok. Think MCP sunucusu seçenekleri zaten Claude Code'a bildirir ve sizin için listeler.</p>

<p class="mt-4">Her senaryoda tasarımı Think4Ever'da yaparsınız. Değişen şey, kodu kimin geliştirdiği ve nerede çalıştığıdır.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Senaryo</th>
<th class="px-6 py-3 border border-gray-200">Kim geliştirir</th>
<th class="px-6 py-3 border border-gray-200">Nerede çalışır</th>
<th class="px-6 py-3 border border-gray-200">Yapay zekâ kullanımı</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Think4Ever'da tasarlayın, Think4Ever'da geliştirin</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever ajanları (Developer, Database, Security, Test Cases ve diğerleri) kodu tasarımınızdan yazar</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever bulutu</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever yapay zekâ kredileri</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Think4Ever'da tasarlayın, Claude Code ile yerelde geliştirin</td>
<td class="px-6 py-4 border border-gray-200">Claude Code tasarımı MCP üzerinden okur ve uygulamayı yerel klasörünüzde geliştirir</td>
<td class="px-6 py-4 border border-gray-200">Makineniz. Uygulama sunucusunu, veritabanını ve servisleri yerelde çalıştırırsınız (örneğin Node ve MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code planınız</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Think4Ever'da tasarlayın, Claude Code ile Think4Ever bulutunda geliştirin (önerilen)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code tasarımı okur ve kodu doğrudan Think4Ever çalışma alanınıza yazar</td>
<td class="px-6 py-4 border border-gray-200">Think4Ever bulut araçları: uygulama sunucusu, veritabanı, servisler ve herkese açık bir URL</td>
<td class="px-6 py-4 border border-gray-200">Claude Code planınız</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code bunlar için kendi adlarını kullanabilir. Demoda bunlara "Develop inside Think4Ever" (1. senaryo), "Develop locally with me" (2. senaryo) ve "Hybrid" (3. senaryo) dedi.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Claude Code geliştirme seçenekleri" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Önerilen: 3. senaryo.</strong> Claude Code kodlamayı kendi planınızda yapar; Think4Ever ise tasarımı, barındırılan uygulamayı ve veritabanını ekibinizin paylaştığı tek bir yerde tutar.</p>

<p class="mt-4">3. senaryo için Claude Code ardından <strong>kodun Think4Ever içinde nasıl geliştirileceğini</strong>sorar. Şunu seçin: <strong>I write it into Think4Ever</strong>. Claude Code bu durumda her dosyayı doğrudan Think4Ever çalışma alanınıza yazar. Diğer seçenekler kodlamayı Think4Ever ajanlarına devreder; bu 1. senaryodur ve Think4Ever yapay zekâ kredilerini kullanır.</p>

<p class="mt-4">Claude Code yine de dosyaları yerel olarak yazmaya başlarsa şunu söyleyin: <em>"yerel olarak değil"</em>. Yerel iskeleti silmek isteyip istemediğinizi sorar ve Think4Ever'a yazmaya geçer.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Kodun nasıl geliştirileceğini seçme" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Adım 3: Uygulamayı geliştirin, test edin ve çalıştırın</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Geliştirmeyi başlatın.</strong> Claude Code'a geliştirmeye başlamasını söyleyin. Dosyaları Think4Ever projenize yazar; yazıldıkça projenin dosya gezgininde belirdiklerini izleyebilirsiniz.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Dosyaların Think4Ever'da belirmesini izleme" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Servisi başlatın.</strong> Claude Code'a servisi başlatmasını söyleyin. Think4Ever uygulamayı barındırır ve herkesin açabileceği herkese açık bir URL verir. Bu URL'yi Claude Code ile paylaşın.</li>
<li><strong>Claude Code'un test etmesine izin verin.</strong> Claude Code herkese açık URL'yi bir tarayıcıda açar, sayfaları kontrol eder ve bulduğu hataları düzeltir. Tüm hata ayıklama Claude Code'da gerçekleşir.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code uygulamayı test ediyor" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Demo veri ekleyin.</strong> Yeni bir uygulama boştur. Claude Code'dan şunu yapmasını isteyin: <em>"demo veri de ekle"</em>. Demoda, demo sanatçılar ve kapak görselli parçalar içeren bir tohum betiği ekledi.</li>
<li><strong>Sorunları Think4Ever'ın da düzeltmesine izin verin.</strong> Think4Ever ajanı, Claude Code'un gönderdiği koddaki sorunları tespit edebilir. Bunları düzeltilmek üzere Think4Ever'dan gönderin. Burada iki ajan aynı proje üzerinde çalışır.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever ve Claude Code birlikte çalışıyor" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Gözden geçirin ve yineleyin.</strong> Herkese açık URL'yi açın, uygulamayı kontrol edin ve Claude Code'dan tasarım veya özellik değişiklikleri isteyin.</li>
</ol>

<p class="mt-4"><strong>Claude Code'un ne kadar derin düşüneceğini kontrol edin.</strong> Claude Code'da çaba düzeyini ayarlayabilirsiniz (örneğin yüksek, orta veya maksimum). Daha yüksek çaba, her adımda daha uzun akıl yürütme ve daha fazla token kullanımı anlamına gelir.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">İpuçları ve sorun giderme</h2>

<p class="mt-4"><strong>Think4Ever'da geliştirmesini söylememe rağmen Claude Code yerelde geliştiriyor.</strong> Claude Code her zaman talimatları izlemez. Önce makinenizde geliştirip test edebilir, ardından Think4Ever'a gönderebilir. Bunu istemiyorsanız en başta açıkça söyleyin: <em>"Hiçbir şeyi yerelde çalıştırma. Yalnızca Think4Ever içinde geliştir ve çalıştır."</em> Yoldan sapıyorsa ona hatırlatın.</p>

<p class="mt-4"><strong>İki ajan birbirinin kodunun üzerine yazıyor.</strong> Claude Code ile Think4Ever ajanının aynı dosyaları aynı anda değiştirmesine izin vermeyin. Diğeri başlamadan önce birinin bitmesini bekleyin veya birini durdurun.</p>

<p class="mt-4"><strong>Think4Ever'daki uygulama son değişikliklerimi göstermiyor.</strong> Claude Code hâlâ dağıtım yapıyor olabilir veya yerelde geliştirip henüz göndermemiş olabilir. Dağıtımın bitmesini bekleyin, ardından uygulamayı Think4Ever'da yeniden çalıştırın.</p>

<p class="mt-4"><strong>Kodu taşıdıktan sonra bağlantılar yerel bir veritabanını gösteriyor.</strong> Önce makineniz için yazılan kod (veritabanı bağlantıları, bağlantı dizeleri) Think4Ever'da çalışmadan önce güncellenmelidir. Claude Code'dan bunları Think4Ever ortamı için düzeltmesini isteyin.</p>

<p class="mt-4"><strong>Kodlamadan sonra Think4Ever'ın kavramı güncel değil.</strong> Think4Ever'dan kodun yeni bir taramasını başlatmasını isteyin. Proje yapısını ve kavramları buna uyacak şekilde günceller.</p>

<p class="mt-4"><strong>Sürüm kontrolü.</strong> İki seçeneğiniz var: kodu yerelde tutup makinenizden Git veya SVN bağlamak ya da Think4Ever'ın sürüm kontrolünü kullanmak. Ekibinize uyanı seçin.</p>

<p class="mt-4"><strong>Ekip olarak çalışma.</strong> Ekip arkadaşlarınıza Think4Ever projesine erişim verin. Her biri kendi Claude Code oturumunu bağlar (Adım 1) ve birbirlerinin işini bozmadan paralel çalışır.</p>

<p class="mt-4"><strong>Diğer kodlama ajanları.</strong> Cursor, OpenAI Codex ve MCP'yi destekleyen diğer ajanlar aynı şekilde bağlanır ve aynı Think MCP araçlarını alır.</p>
</section>

</div>