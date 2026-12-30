---
title: "Nasıl Yapılır: Rocket.new Uygulamanızı Think4Ever'a Taşıyın"
seoTitle: "Rocket.new Kapanıyor: Uygulamanızı Think4Ever'a Taşıyın"
date: "2026-12-03"
description: "Rocket.new 31 Aralık 2026'da kapanıyor. Rocket.new kodunuzu dışa aktarın, Think4Ever'da HTTPS ile yayınlayın, Supabase verilerinizi koruyun, ardından uygulamanızı değiştirin, test edin ve çalıştırın."
seoDescription: "Rocket.new 31 Aralık 2026'da kapanıyor. Kodunuzu dışa aktarın, Think4Ever'da HTTPS ile yayınlayın, Supabase verilerinizi koruyun ve geliştirmeye devam edin."
author: 'Sunil'
category: "Taşıma"
readTime: "10 dk okuma"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Genel Bakış</h2>

<p class="mt-4">Rocket.new 31 Aralık 2026'da kapanıyor. Kullanıcılarından kodlarını ve verilerini bu tarihten önce indirmelerini istedi ve artık yeni plan satmıyor (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Uygulamanızın 31 Aralık'tan sonra Rocket'ta çevrimiçi kalacağına güvenmeyin. Rocket'ta bir uygulama geliştirdiyseniz, ondan önce yeni bir yuvaya ihtiyacı var.</p>

<p class="mt-4">Think4Ever zaten sahip olduğunuz kodu alır ve genellikle bir ila iki dakikada yeniden çevrimiçi yapar. Hiçbir şey sıfırdan yeniden üretilmez: <strong>kodunuzu getirirsiniz, Publish'e basarsınız ve uygulamanız yeni adresinde HTTPS ile çalışır</strong>. Uygulamanız verilerini Supabase'te tutuyorsa veriler kendi Supabase projenizde kalır ve aynı verilerle çalışmaya devam eder.</p>

<p class="mt-4">Uygulamanız çevrimiçi olduktan sonra onu düz sözcüklerle isteyerek geliştirmeye devam edersiniz. Geliştirici ajan kodu değiştirir ve canlı uygulamayı günceller, test ajanı onu bir ziyaretçi gibi kontrol eder ve Think4Ever kodunuzu şuna dönüştürebilir: <strong>Canlı Plan</strong>: uygulamanızdaki her ekranın, iş akışının, kuralın ve veri nesnesinin haritası.</p>

<p class="mt-4">Bu kılavuz üç yolu kapsar. Uygulamanıza uyanı seçin:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Yol 1: Rocket uygulamanızın veritabanı yok.</strong> Bir site, bir mağaza vitrini veya bir açılış sayfası. Kodu getirir ve Publish'e basarsınız. Bağlanacak hesap ve girilecek bir şey yoktur.</li>
<li><strong>Yol 2: Rocket uygulamanız bir Supabase veritabanı kullanıyor.</strong> Kodu getirirsiniz, Supabase hesabınızı tek tıkla bağlarsınız ve Publish'e basarsınız. Verileriniz taşınmaz.</li>
<li><strong>Yol 3: Getirecek kodunuz yok veya sıfırdan başlamak istiyorsunuz.</strong> Uygulamayı kendi sözcüklerinizle anlatın. Think4Ever onu tasarlar, Next.js ve Supabase üzerinde geliştirir ve çevrimiçi yapar.</li>
</ul>

<p class="mt-4">Üç yol da aynı yerde biter: çevrimiçi olan ve tek bir pencereden değiştirebileceğiniz, test edebileceğiniz, durdurup başlatabileceğiniz bir uygulama. Bu bölüm, üç yoldan sonra bir kez anlatılır.</p>

<p class="mt-4"><strong>Son haftayı beklemeyin.</strong> Kodunuzu daha sonra taşısanız bile Rocket'tan şimdi dışa aktarın. Think4Ever, Rocket ile bağlantılı değildir; bu kılavuzu Rocket kullanıcılarının uygulamalarını çalışır tutmasına yardımcı olmak için yazdık.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Başlamadan önce: kodunuzu Rocket'tan çıkarın</h2>

<p class="mt-4">Think4Ever uygulamanızın kodunu iki biçimden biriyle içe aktarır:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Bir ZIP</strong> Rocket projenizden indirilen.</li>
<li><strong>Bir GitHub deposu</strong>, Rocket'ta GitHub senkronizasyonunu açtıysanız. Herkese açık veya özel bir depo, ikisi de çalışır.</li>
</ul>

<p class="mt-4">31 Aralık'tan önce bunlardan birini kullanın. Mümkünse GitHub senkronizasyonunu kullanın: Rocket'tan alınan bir ZIP veritabanı kurulumunun bir kısmını atlayabilir ve yüklediğiniz dosya bir .zip olmalıdır. Bir şey eksikse Think4Ever size neyin eksik olduğunu söyler ve düzeltilebiliyorsa nasıl düzeltileceğini önerir. Rocket'ta kod indirme ve GitHub senkronizasyonu ücretli plan özellikleridir. Rocket'ın ücretsiz planındaysanız ve dışa aktaramıyorsanız şunu izleyin: <strong>Yol 3</strong> ve bunun yerine uygulamanızı anlatın.</p>

<p class="mt-4">Uygulamanız Supabase kullanıyorsa veritabanından hiçbir şey dışa aktarmazsınız. Veritabanı, kullanıcılarınız ve dosyalarınız zaten kendi Supabase projenizdedir ve uygulama Think4Ever'dan ona yeniden bağlanır.</p>

<p class="mt-4">Ardından <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>adresinden Think4Ever'a kaydolun. Ücretsiz plan Think Free'de platform ücreti yoktur ve 500 kredi içerir. Sakladığınız her proje ayda 90 kredi kullanır. Think Free bir projeyi ücretsiz içerir.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Yol 1: Veritabanı olmayan bir Rocket uygulaması</h2>

<p class="mt-4">Sunucuda hiç veri tutmayan bir uygulama için: bir site, bir mağaza vitrini, bir açılış sayfası. Bu örnek bir pasta dükkânı sitesini taşır. İçe aktarmadan çevrimiçi olmaya kadar birkaç dakika sürer ve bağlanacak bir hesap yoktur.</p>

<p class="mt-4"><strong>Think4Ever kendiliğinden neler yapar:</strong> Rocket'tan gelen dışa aktarmayı tanır, bir adres önerir ve boş olup olmadığını kontrol eder, uygulamayı derler, ona HTTPS'li bir adres verir ve çevrimiçi yapar.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 1: Kodu getirin</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Analyze existing code'u seçin.</strong> Şuna basın: <strong>Create New Project</strong>. İlk ekranda şunu seçin: <strong>Analyze existing code</strong>.</li>
<li><strong>Kodun nereden geldiğini seçin:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, ya da <strong>Connect a repository</strong> özel bir depo için.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Kodun nereden geldiğini seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Deponun adresini yapıştırın veya ZIP dosyasını seçin ve Import'a basın.</strong> İçe aktarma birkaç saniye sürer.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Depoyu veya ZIP'i içe aktarın" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 2: Yayınlayın</h3>

<p class="mt-4">Kod içeri alındığında <strong>Publish App</strong> penceresi kendiliğinden açılır. Ne bulduğunu zaten bilir: Rocket'tan gelen bir Next.js uygulaması. Adres için bir ad doldurulmuştur; isterseniz değiştirin. Alanın altındaki satır, adresin boş olup olmadığını hemen söyler.</p>

<p class="mt-4"><strong>Other settings</strong> bölümü, uygulamanızın kullanabileceği hizmetlerin anahtarları içindir; örneğin analitik. Uygulamanız kullanmıyorsa bir alanı boş bırakın. Şuna basın: <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Adres için bir adı olan Publish App penceresi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pencere her adımı gösterir. Bir ila iki dakika sürer. Pencereyi kapatabilirsiniz; yayınlama devam eder.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Yayınlama ilerlemesi, adım adım" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 3: Uygulamanız çevrimiçi</h3>

<p class="mt-4">Pencere adresi gösterir. <strong>Open</strong> uygulamayı açar, <strong>Copy</strong> adresi kopyalar.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Uygulama çevrimiçi" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Pasta dükkânı yeni adresinde" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Rocket'tan taşınan pasta dükkânı, yeni adresinde.</figcaption>
</figure>

<p class="mt-4">Uygulamanız taşındı. Onu değiştirmek, test etmek veya durdurup başlatmak için aşağıdaki <strong>Taşımadan sonra</strong> bölümüne gidin. Uygulamanız daha sonra veri kaydetmek zorundaysa, örneğin bir iletişim formu, bunu geliştirici ajandan isteyin: Supabase'i önerir ve bundan sonra uygulama Yol 2'deki gibi çalışır.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Yol 2: Supabase veritabanı olan bir Rocket uygulaması</h2>

<p class="mt-4">Rocket ile geliştirilmiş ve verilerini Supabase'te tutan bir uygulama için. Aynı verilerle yeni bir adresten çalışmaya devam eder. Bu örnek bir görev yöneticisini taşır.</p>

<p class="mt-4"><strong>Verileriniz taşınmaz.</strong> Veritabanınız, kullanıcılarınız ve dosyalarınız kendi Supabase projenizde kalır. Taşıma bunlardan hiçbirini değiştirmez.</p>

<p class="mt-4"><strong>Think4Ever kendiliğinden neler yapar:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Rocket'tan gelen dışa aktarmayı ve uygulamanın neye ihtiyaç duyduğunu tanır.</li>
<li>Adresi ve Supabase projenizin anahtarını doldurur. Kopyalanacak bir şey ve çalıştırılacak SQL yoktur.</li>
<li>Orada bulunan tabloları ve verileri olduğu gibi bırakır.</li>
<li>Uygulamayı derler, ona HTTPS'li bir adres verir ve çevrimiçi yapar.</li>
<li>Daha sonra bir değişiklik yeni bir tablo veya sütun gerektirdiğinde bunu güncelleme sırasında Supabase projenize ekler.</li>
</ul>

<p class="mt-4"><strong>İhtiyacınız olanlar:</strong> uygulamanızın kodu (Rocket'tan alınan ZIP veya GitHub deposu) ve uygulamanızın zaten kullandığı Supabase hesabı. Supabase'e bir kez oturum açarsınız.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 1: Kodu getirin</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Şuna basın: <strong>Create New Project</strong>. İlk ekranda şunu seçin: <strong>Analyze existing code</strong>.</li>
<li>Kodun nereden geldiğini seçin: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, ya da <strong>Connect a repository</strong> özel bir depo için.</li>
<li>Dosyayı seçin ve şuna basın: <strong>Import</strong>. İçe aktarma birkaç saniye sürer.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Uygulamanın kodunu içe aktarın" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 2: Supabase'i bağlayın ve yayınlayın</h3>

<p class="mt-4">Kod içeri alındığında <strong>Publish App</strong> penceresi kendiliğinden açılır. İlk satır neyi bulduğunu söyler: Rocket'tan gelen, Supabase'li bir Next.js uygulaması.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Adresi seçin.</strong> Bir ad zaten doldurulmuştur; isterseniz değiştirin. Alanın altındaki satır, adresin boş olup olmadığını hemen söyler.</li>
<li><strong>Connect Supabase'e basın.</strong> Bir Supabase penceresi açılır. İsterse oturum açın, kuruluşunuzu seçin ve şuna basın: <strong>Authorize</strong>. Pencere kendiliğinden kapanır.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Publish App penceresinden Supabase'i bağlayın" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Uygulamanızın projesinin bulunduğu kuruluşu seçin. Supabase aynı anda yalnızca bir kuruluş için erişim verir. Başkasını seçtiyseniz pencere bunu söyler ve şunu sunar: <strong>Connect again</strong>.</p>

<p class="mt-4">Pencere artık Supabase projenizi gösterir. Adresi ve anahtarı sizin için doldurulur ve uygulamanın tabloları yerinde bulunur. Kuruluşta birden fazla Supabase projesi varsa bu uygulamanın kullandığını seçin.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Supabase projesi bağlandı, tablolar bulundu" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> bölümü, uygulamanızın kullanabileceği diğer hizmetlerin anahtarları içindir. Uygulamanız kullanmıyorsa bir alanı boş bırakın.</li>
<li><strong>Publish'e basın.</strong> Pencere her adımı gösterir. Bir ila iki dakika sürer. Pencereyi kapatabilirsiniz; yayınlama devam eder.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Uygulamayı Supabase ile yayınlama" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 3: Uygulamanız çevrimiçi</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Görev yöneticisi çevrimiçi" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Görev yöneticisi yeni adresinde" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Görev yöneticisi yeni adresinde, daha önce sahip olduğu verilerle.</figcaption>
</figure>

<p class="mt-4">Supabase'i bir kez bağlarsınız. Getireceğiniz sonraki uygulama yalnızca hangi Supabase projesini kullandığını sorar.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Yol 3: Bir açıklamadan sıfırdan başlayın</h2>

<p class="mt-4">Dışa aktaracak kodu olmayan veya uygulamasını temiz biçimde yeniden kurmayı tercih eden Rocket kullanıcıları için. Uygulamayı anlatırsınız; Think4Ever onu tasarlar, Next.js ve Supabase üzerinde yazar, veritabanını kurar ve çevrimiçi yapar. Bu örnek bir şirket atölye günü için kayıt sayfasıdır.</p>

<p class="mt-4"><strong>İhtiyacınız olanlar:</strong> içinde bir proje olan bir Supabase hesabı. Ücretsiz olan yeterlidir. Ona bir kez oturum açarsınız; ondan kopyalanacak bir şey ve çalıştırılacak SQL yoktur.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 1: Uygulamayı anlatın</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Şuna basın: <strong>Create New Project</strong>. İlk ekranda şunu seçin: <strong>Design from intent</strong>.</li>
<li>Uygulamanın ne yapması gerektiğini kendi sözcüklerinizle yazın. Rocket uygulamanızı yeniden kuruyorsanız ne yaptığını anlatın: sayfalarını, ziyaretçilerin neler yapabileceğini ve neyi kaydettiğini.</li>
<li>Şunun altında <strong>Where the app will run</strong> şunu seçin: <strong>Next.js + Supabase</strong>, ve şuna basın: <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Uygulamayı anlatın ve nerede çalışacağını seçin" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bu örnekte kullanılan açıklama:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Bir şirket atölye günü için kayıt uygulaması. Bir ziyaretçi sayfayı açar, etkinliği (adı, tarihi ve yeri) görür ve bir formla kayıt olur: ad, e-posta, hangi oturuma katıldığı (sabah, öğleden sonra veya her ikisi) ve kısa bir not. Formun altında herkes kayıtların listesini, en yenisi önce olacak şekilde görür. Summary adlı ikinci bir sayfa, her oturuma kaç kişinin katıldığını ve toplam kayıt sayısını gösterir. Kimse oturum açmaz.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 2: Birkaç soruyu yanıtlayın</h3>

<p class="mt-4">Asistan açıklamayı okur ve açık bıraktığı şeyleri sorar. Bir yanıt seçin, kendi yanıtınızı ekleyin veya şunu işaretleyin: <strong>Let AI decide</strong>. Şuna basın: <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Asistanın soruları" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ardından geliştireceği gereksinimleri gösterir. İstemediğiniz her şeyin işaretini kaldırın ve şuna basın: <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 3: Plan ve ekran tasarımları</h3>

<p class="mt-4">Think4Ever uygulamanın planını oluşturur: ekranlarını, iş akışlarını, verisini, rollerini ve kurallarını. Oluşturulmasını izleyebilirsiniz; bu örnekte üç dakikadan kısa sürdü. Her ekran, metinleri, alanları ve düğmeleriyle bir karttır.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Uygulamanın planı" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li> <strong>UI Designs</strong> sekmesini açın ve şuna basın: <strong>Build UI screens</strong>.</li>
<li>Bir tema seçin ve şuna basın: <strong>Create Design</strong>. Ekranlar bittikçe sekmede görünür.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="UI Designs sekmesindeki ekran tasarımları" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> bunları, masaüstünde, tablette veya telefonda tıklayarak gezebileceğiniz tek bir uygulama olarak açar.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 4: Uygulamayı geliştirin</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li> <strong>Dev Mode</strong> düğmesine basın.</li>
<li> <strong>What's next?</strong> penceresinde şuna basın: <strong>Develop the app</strong> ve şunu seçin: <strong>Think4Ever Agents</strong>. Tasarımı ayrıca Think MCP Server üzerinden Claude Code'a, Cursor'a veya Codex'e verebilirsiniz.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Uygulamanın nasıl geliştirileceğini seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Şuna basın: <strong>Draft plan</strong>. Planı gözden geçirin ve şuna basın: <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Ajanlar tüm uygulamayı plandan ve tasarımlardan adım adım yazar. Bu örnekte sekiz dakika sürdü.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Adım 5: Yayınlayın</h3>

<p class="mt-4">Uygulama derlendiğinde <strong>Publish App</strong> penceresi kendiliğinden açılır. Sizden iki şey ister: uygulamanızın adresi ve Supabase projeniz. Şuna basın: <strong>Connect Supabase</strong>, oturum açın, kuruluşunuzu seçin ve şuna basın: <strong>Authorize</strong>, Yol 2'deki gibi.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Supabase'li Publish App penceresi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Şuna basın: <strong>Publish</strong>. Think4Ever uygulamanın tablolarını Supabase projenizde oluşturur, uygulamayı derler ve çevrimiçi yapar. Bir ila iki dakika sürer.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Atölye kayıt uygulaması adresinde" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Atölye kayıt uygulaması adresinde. Ziyaretçilerin formla gönderdikleri Supabase projenizde kaydedilir.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Taşımadan sonra: uygulamanızı değiştirin, test edin ve çalıştırın</h2>

<p class="mt-4">Bundan sonra her uygulama, hangi yolla gelmiş olursa olsun aynı şekilde çalışır.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uygulamayı değiştirin</h3>

<p class="mt-4"> <strong>Dev Mode</strong> düğmesine basın. Uygulamanızın dosyaları sağdadır, geliştirici ajanla sohbet soldadır ve sayfanın üstü uygulamanın nerede çevrimiçi olduğunu gösterir.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Geliştirici ajan sohbetiyle Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bir değişikliği kendi sözcüklerinizle isteyin. Değişikliği ve çevrimiçi olmasını istediğinizi tek bir mesajda söyleyin:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Görevlere isteğe bağlı bir bitiş tarihi ekle: yeni görev formunda "Due date" etiketli bir tarih alanı, görevle birlikte kaydedilsin ve listede görevin yanında gösterilsin. Ardından canlı uygulamayı güncelle.</p>
</blockquote>

<p class="mt-4">Ajan önce ne yapacağını gösterir. <strong>Confirm &amp; Apply'a basana kadar hiçbir şey değişmez.</strong> Ardından kodu değiştirir ve canlı uygulamayı günceller. Küçük bir değişiklik genellikle yaklaşık iki dakikada çevrimiçi olur.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Geliştirici ajan değişikliği uygulamadan önce gösterir" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bir değişiklik veritabanında yeni bir sütun gerektirdiğinde Think4Ever bunu güncelleme sırasında Supabase projenize ekler. Elle hiçbir şey çalıştırmazsınız. Uygulamanızın zaten sahip olduğu tablolara ve verilere bir güncelleme asla dokunmaz ve veriyi kaldıracak bir değişiklik size önce gösterilir ve yalnızca siz evet dedikten sonra çalışır.</p>

<p class="mt-4">Değişikliği çevrimiçi yapmasını istemeden bir değişiklik isterseniz ajan yalnızca kodu değiştirir. Daha sonra şununla çevrimiçi yapın: <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uygulamayı test edin</h3>

<p class="mt-4">Aynı sohbette isteyin:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Canlı uygulamayı test et: bitiş tarihi olan bir görev ekle, listede bitiş tarihiyle göründüğünü kontrol et ve veritabanında kaydedildiğini kontrol et.</p>
</blockquote>

<p class="mt-4">Test ajanı yayınlanan uygulamanızı kendi tarayıcısında açar, onu bir insan gibi kullanır, veritabanına bakar ve neyin çalıştığını, neyin çalışmadığını bildirir. Bulduğu bir sorun, geliştirici ajana verebileceğiniz bir sorun kaydı olarak saklanır.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Test ajanından rapor" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Test ajanı çevrimiçi olan uygulamada çalışır; bu nedenle testini istemeden önce bir değişikliği yayınlayın. Yalnızca sizin uygulamanızı açar ve veritabanını okuyabilir ama değiştiremez.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Başlatın, durdurun ve güncelleyin</h3>

<p class="mt-4">Her şey tek bir pencerededir: <strong>Publish App</strong>. Dev Mode'da şurada bulunur: <strong>Run</strong> menüsü; Design Mode'da şunun altında bulunur: <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Run menüsünde Publish App" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>İstediğiniz</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Bunu yapın</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Uygulamayı başlatmak (çevrimiçi yapmak)</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kod değişikliğini çevrimiçi yapmak</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Update the app</strong>, ya da ajandan isteyin: "canlı uygulamayı güncelle"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Uygulamayı durdurmak</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Bir duruştan sonra yeniden başlatmak</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Publish</strong>. Adres aynıdır ve Supabase hâlâ bağlıdır; yeniden girilecek bir şey yoktur</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Çalışan bir yayınlamayı durdurmak</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Stop</strong> (ilerleme görünümünde)</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Uygulamanın çevrimiçi olup olmadığını görmek</td>
<td class="py-3 px-4 text-gray-800">Dev Mode'un üstüne bakın veya ajana sorun: "uygulamam çevrimiçi mi?"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Bir güncellemenin neden bitmediğini görmek</td>
<td class="py-3 px-4 text-gray-800">Pencere nedeni gösterir. <strong>Show the build log</strong> tüm günlüğü açar</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kendi alan adınızı kullanmak</td>
<td class="py-3 px-4 text-gray-800">Şuraya yazın: <strong>Your own domain</strong> ve şuna basın: <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Başka bir hizmetin anahtarını değiştirmek</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, ardından <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> önce onay ister. Adres yaklaşık yarım dakika içinde yanıt vermeyi bırakır. Projeniz, kodunuz ve Supabase'teki verileriniz etkilenmez. Uygulamayı yeniden başlatmak için şuna basın: <strong>Publish</strong>; adres ve Supabase projesi hatırlanır.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Take offline onayı" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uygulamanızı anlayın</h3>

<p class="mt-4">Think4Ever getirdiğiniz kodu okuyabilir ve ondan uygulamanın <strong>Canlı Plan</strong> 'ını oluşturabilir: ekranları, iş akışları, veri, roller ve kurallar. Projeyi açın ve şuna basın: <strong>Analyze my codebase</strong>. Plandan her ekranın tasarımını da alabilirsiniz: şunu açın: <strong>UI Designs</strong> ve şuna basın: <strong>Build UI screens</strong>. Bkz. <a href="/tr/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Nasıl Yapılır: Mevcut Kodu Bir Canlı Plan'a Dönüştürme</a> tam anlatım için.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">İpuçları ve SSS</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Şimdi dışa aktarın.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket, kullanıcılarından kodlarını ve verilerini 31 Aralık'tan önce indirmelerini istedi. Daha sonra taşısanız bile kodunuzu şimdi çıkarın.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>"Canlı uygulamayı güncelle" deyin.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Değişikliği ve onu yayınlama isteğini tek bir mesajda verin; ajan ikisini de yapar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Test etmeden önce yayınlayın.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Test ajanı her zaman çevrimiçi olan uygulamada çalışır.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever, Rocket ile bağlantılı mı?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Rocket 31 Aralık 2026'da kapanacağını duyurdu ve biz bu kılavuzu kullanıcılarının uygulamalarını taşımasına yardımcı olmak için yazdık.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Verilerim taşınıyor mu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Uygulamanız Supabase kullanıyorsa veritabanınız, kullanıcılarınız ve dosyalarınız kendi Supabase projenizde kalır. Think4Ever uygulamayı ona bağlar ve mevcut tabloları ve verileri olduğu gibi bırakır.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Özel bir depoyu içe aktarabilir miyim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Evet. Şunu seçin: <strong>Connect a repository</strong>ya da Rocket'tan indirdiğiniz ZIP'i yükleyin.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Uygulamam hangi adresi alır?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>thinkapp.ai üzerinde, HTTPS'li, seçtiğiniz bir ad; örneğin <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Ayrıca kendi alan adınızı şunun altında bağlayabilirsiniz: <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket uygulamamın veritabanı yoktu ve daha sonra eklemek istiyorum. Ne olacak?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Geliştirici ajandan ihtiyacınız olanı isteyin; örneğin mesajları kaydeden bir iletişim formu. Supabase'i önerir ve bundan sonra uygulama Yol 2'deki gibi çalışır.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket'ın ücretsiz planındaydım ve kodumu dışa aktaramıyorum. Yine de taşıyabilir miyim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Evet. Yol 3'ü izleyin: uygulamanızın ne yaptığını anlatın; Think4Ever onu Next.js ve Supabase üzerinde yeniden tasarlar ve geliştirir.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Maliyeti nedir?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Platform ücreti yoktur. Think Free $0'dır ve 500 kredi, bir proje içerir ve kendi yapay zekâ anahtarınızı getirirsiniz. Birden fazla uygulama taşırsanız Think New kredi paketleri 500 kredi için $25'dan başlar, en fazla 10 proje içerir ve yalnızca kullandığınız kadar ödersiniz. Sakladığınız her proje ayda 90 kredi kullanır.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Claude Code veya Cursor ile geliştirmeye devam edebilir miyim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Evet. Onları Think MCP Server üzerinden projenize bağlayın. Harici araçlar kendi aboneliğinizde çalışır ve Think4Ever kredisi kullanmaz.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Uygulamanızı taşımaya hazır mısınız?</strong> Şurada ücretsiz başlayın: <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, şunu seçin: <strong>Analyze existing code</strong>, ve Rocket uygulamanızı 31 Aralık'tan önce getirin.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sık sorulan sorular</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rocket.new ne zaman kapanıyor ve hâlâ ne yapabilirim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new 31 Aralık 2026'da kapanıyor. Kullanıcılarından kodlarını ve verilerini bu tarihten önce indirmelerini istedi ve artık yeni plan satmıyor. 31 Aralık'a kadar kodunuzu hâlâ dışa aktarabilirsiniz, ancak uygulamanızın bu tarihten sonra Rocket'ta çevrimiçi kalacağına güvenmeyin.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kodumu Rocket.new'den nasıl çıkarırım?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket projenizden bir ZIP indirin ya da GitHub eşitlemesini kullanıp depoyu içe aktarın; genel veya özel olabilir. GitHub eşitlemesi daha güvenli bir seçimdir, çünkü Rocket'ten gelen bir ZIP veritabanı kurulumunun bir bölümünü içermeyebilir. Rocket'te kod indirme ve GitHub eşitlemesi ücretli plan özellikleridir; ücretsiz planda bunun yerine uygulamanızı tarif edin (Yol 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Taşınırken Supabase verilerimi kaybeder miyim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Veritabanı, kullanıcılarınız ve dosyalarınız zaten kendi Supabase projenizde duruyor. Uygulama Think4Ever'dan oraya yeniden bağlanır; verileriniz yerinden oynamaz ve aynı verilerle çalışmaya devam eder.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Taşıma ne kadar sürer ve uygulamam yeniden mi oluşturulur?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Genellikle bir ila iki dakika. Hiçbir şey sıfırdan yeniden üretilmez: kodunuzu getirirsiniz, Yayınlayın düğmesine basarsınız ve uygulamanız yeni adresinde HTTPS ile çalışır.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever'ı diğer yapay zekâ uygulama oluşturucularıyla karşılaştırın</a></p>
</section>
