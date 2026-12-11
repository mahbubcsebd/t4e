---
unlisted: true
title: "Nasıl Yapılır: Emergent Uygulamanızı Think4Ever'a Taşıyın ve Production Hardening Raporu Oluşturun"
seoTitle: "Emergent Uygulamanızı Think4Ever'a Taşıyın ve Sağlamlaştırın"
date: "2026-12-09"
description: "Emergent ile geliştirilen bir uygulamayı Think4Ever'a taşıyın. Kendi MongoDB veritabanınızı bağlayın, HTTPS ile yayınlayın, ardından burada değiştirmeye ve test etmeye devam edin. Gerçek kullanıcılar gelmeden önce bir Production Hardening incelemesi çalıştırın."
author: 'Sunil'
category: "Taşıma"
readTime: "11 dk okuma"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Genel Bakış</h2>

<p class="mt-4">Artık Emergent ile geliştirdiğiniz bir uygulamayı Think4Ever'a taşıyabilirsiniz. Kendi sunucusu ve bir MongoDB veritabanı olan bir web uygulamasıdır. <strong>Kodu getirirsiniz, kendi veritabanınızın adresini verirsiniz ve Publish'e basarsınız.</strong> Yaklaşık bir dakika sonra uygulama, sayfaları ve sunucusuyla birlikte kendi adresinde çevrimiçi olur ve bundan sonra onu burada değiştirirsiniz.</p>

<p class="mt-4">Bu kılavuz tek bir örneği izler: bir ekip için görev panosu.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>İhtiyacınız olanlar:</strong> uygulamanızın kodu bir GitHub deposunda (Emergent onu oraya kaydeder) ve kendinize ait bir MongoDB veritabanı. MongoDB Atlas'taki ücretsiz bir veritabanı yeterlidir.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever kendiliğinden neler yapar</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Uygulamanın Emergent ile, web bölümü ve sunucu bölümüyle yapıldığını tanır.</li>
<li>Sunucu bölümünün gerçekte hangi paketleri kullandığını bulur ve bunları kurar.</li>
<li>Sunucu bölümünü, Emergent'ta çalıştığı gibi, sayfalarla aynı adreste çalıştırır.</li>
<li>Veritabanının adını seçer ve uygulamanın oturum açmayı imzaladığı gizli anahtarı oluşturur.</li>
<li>Herhangi bir şey derlenmeden önce veritabanınızın adresini kontrol eder.</li>
<li>Uygulamayı derler, ona HTTPS'li bir adres verir ve çevrimiçi yapar.</li>
<li>Yayınlanan uygulamaya sunucu bölümünün başlayıp başlamadığını ve veritabanının yanıt verip vermediğini sorar ve size bildirir.</li>
</ul>

<p class="mt-4">Başlamadan önce <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> adresinden Think4Ever'a kaydolun.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Neler taşınır, neler kalır</h2>

<p class="mt-4">Uygulamanızın bazı parçaları kodla birlikte taşınır. Diğerleri Emergent'ta kalır ve onları kendinize ait bir şeyle değiştirirsiniz.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Uygulamanızın parçası</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Taşımadan sonra</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Uygulamanın kodu, web bölümü ve sunucu bölümü</td>
<td class="py-3 px-4 text-gray-800">Think4Ever projenizde. Bundan sonra onu burada değiştirirsiniz.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Veritabanı</td>
<td class="py-3 px-4 text-gray-800">Kendinize ait bir MongoDB veritabanı. Uygulama, orada ihtiyaç duyduğunu kendiliğinden kurar.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent'taki kayıtlar ve yüklenen dosyalar</td>
<td class="py-3 px-4 text-gray-800">Orada kalırlar: Emergent veritabanına dışarıdan erişilmesine izin vermez. Yeni veritabanı boş başlar.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent'ın yapay zekâ anahtarı</td>
<td class="py-3 px-4 text-gray-800">Yalnızca Emergent içinde çalışır. Uygulamanızın kullandığı yapay zekâ hizmetinden kendinize ait bir anahtar girersiniz; pencere hangisi olduğunu söyler.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Emergent'ın kendi sayfası üzerinden oturum açma</td>
<td class="py-3 px-4 text-gray-800">Bu sayfa Emergent'a aittir ve taşınmaz. Buradaki ajandan kendinize ait bir oturum açma eklemesini isteyin.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 1: Kodu Emergent'tan çıkarın</h2>

<p class="mt-4">Emergent tüm projeyi GitHub üzerinden teslim eder. Bunu bir kez yaparsınız.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Emergent'ta projenizi açın. Mesaj kutusunun sol altındaki <strong>+</strong> düğmesine basın ve şunu seçin: <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Emergent'taki Save to GitHub'lı + menüsü" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Emergent'ın GitHub hesabınızı kullanmasına izin verin, bir depo seçin veya oluşturun ve şuna basın: <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Depo artık GitHub hesabınızda. Adresine 3. adımda ihtiyacınız var. Bir dosya tercih ederseniz GitHub'da depoyu açın ve şunu seçin: <strong>Code</strong>, ardından <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> özelliği Emergent'ın ücretli planlarının bir parçasıdır. Ücretsiz planda Emergent dosyaları gösterir ancak teslim etmez.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 2: Bir veritabanı edinin</h2>

<p class="mt-4">Emergent içinde uygulamanızın veritabanını Emergent tutar. Burada uygulama size ait bir MongoDB veritabanı kullanır. Zaten bir tane varsa bağlantı dizesini alın ve 3. adıma geçin. Yoksa ücretsiz bir tane birkaç dakika sürer:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li> <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> adresinde bir hesap ve bir küme oluşturun ve şunu seçin: <strong>Free</strong>. MongoDB Atlas sizin için bir veritabanı kullanıcısı oluşturur ve parolasını yalnızca bir kez gösterir: saklayın.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Şunu açın: <strong>Network Access</strong>, şuna basın: <strong>Add IP Address</strong>, şunu girin: <code>0.0.0.0/0</code> ve şuna basın: <strong>Confirm</strong>. Uygulamanız sabit adresi olmayan bir ana makinede çalışır; bu nedenle veritabanının her yerden bağlantı kabul etmesi gerekir; onu kullanıcı adı ve parola korur.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="MongoDB Atlas'ta 0.0.0.0/0 ile Add IP Access List Entry" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Kümenizi açın, şuna basın: <strong>Connect</strong>, şunu seçin: <strong>Drivers</strong> ve bağlantı dizesini kopyalayın. Veritabanı kullanıcısının parolasını şunun yerine koyun: <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Drivers bağlantı dizesiyle kümeye bağlanma" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 3: Kodu Think4Ever'a getirin</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever'da şuna basın: <strong>Create New Project</strong>. İlk ekranda şunu seçin: <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Analyze existing code'u seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Kodun nereden geldiğini seçin: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> özel bir depo için, ya da <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Kodun nereden geldiğini seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Deponun adresini yapıştırın veya ZIP dosyasını seçin ve şuna basın: <strong>Import</strong>. İçe aktarma birkaç saniye sürer.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Projenizi ZIP olarak yükleyin" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 4: Yayınlayın</h2>

<p class="mt-4">Kod içeri alındığında <strong>Publish App</strong> penceresi kendiliğinden açılır. İlk satır neyi bulduğunu söyler: Emergent ile yapılmış, Python sunuculu ve MongoDB'li bir React uygulaması. Altında pencere, nelerin birlikte gelmediğini söyler. Sizden tek bir şey ister.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Bağlantı dizesi girilmeden önce Publish App penceresi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Adresi seçin. Bir ad zaten doldurulmuştur; isterseniz değiştirin. Alanın altındaki satır, adresin boş olup olmadığını hemen söyler.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>2. adımdaki bağlantı dizesini şuraya yapıştırın: <strong>MongoDB connection string</strong>. Doğrudan uygulamanızın çalıştığı yere gider; Think4Ever onu saklamaz.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Şuna basın: <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Bağlantı dizesi girilmiş Publish App penceresi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bağlantı dizesi, herhangi bir şey derlenmeden önce incelenir. İçinde hâlâ parola yer tutucusu varsa veya Emergent'ın kendi makinesinin içinde kullandığı adres ise pencere bunu hemen söyler ve hiçbir şey yayınlanmaz.</p>

<p class="mt-4">Pencere her adımı gösterir. Yaklaşık bir dakika sürer. Pencereyi kapatabilirsiniz; yayınlama devam eder.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Yayınlama ilerlemesi: hazırlanıyor, okunuyor, gönderiliyor, derleniyor, çevrimiçi" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 5: Uygulamanız çevrimiçi</h2>

<p class="mt-4">Pencere adresi gösterir. Altında Think4Ever, yayınlanan uygulamaya sorduğunda ne bulduğunu söyler: sunucu bölümü yanıt veriyor ve veritabanı da.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Uygulama çevrimiçi ve sunucusu ile veritabanı yanıt veriyor" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Veritabanı yanıt vermezse aynı yer nedenini ve neyin değiştirileceğini söyler; çoğunlukla 2. adımdaki, şunun altındaki kural: <strong>Network Access</strong>, ya da bağlantı dizesindeki parola.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Görev panosu yeni adresinde" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Uygulama yeni adresinde.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 6: Uygulamayı değiştirin</h2>

<p class="mt-4"> <strong>Dev Mode</strong> düğmesine basın. Uygulamanızın dosyaları sağdadır, geliştirici ajanla sohbet soldadır ve sayfanın üstü uygulamanın nerede çevrimiçi olduğunu gösterir.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Geliştirici ajanın sohbeti ve uygulamanın dosyalarıyla Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Emergent'ta yaptığınız gibi, bir değişikliği kendi sözcüklerinizle isteyin. Değişikliği ve çevrimiçi olmasını istediğinizi tek bir mesajda söyleyin:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Görevlere bir öncelik ekle: Low, Normal veya High. Görev eklerken seç (varsayılan Normal), görevle birlikte kaydet ve listede sahibinin yanında göster. Ardından canlı uygulamayı güncelle.</p>
</blockquote>

<p class="mt-4">Ajan önce ne yapacağını gösterir. <strong>Confirm &amp; Apply'a basana kadar hiçbir şey değişmez.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Ajanın planı, Confirm & Apply ile" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ardından kodu değiştirir ve canlı uygulamayı günceller. Bu değişiklik uygulamanın her iki bölümüne de dokundu: sunucu bölümü artık önceliği her görevle birlikte tutuyor, web bölümü ise onu istiyor ve gösteriyor. Bu örnekte yaklaşık iki dakika sürdü.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Ajan, sunucu bölümü ve web bölümündeki değişiklikleri bildirir" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Yeni öncelik alanıyla görev panosu" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Uygulama adresinde, değişiklikle birlikte.</figcaption>
</figure>

<p class="mt-4">Değişikliği çevrimiçi yapmasını istemeden bir değişiklik isterseniz ajan yalnızca kodu değiştirir. Daha sonra şununla çevrimiçi yapın: <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 7: Uygulamayı test edin</h2>

<p class="mt-4">Aynı sohbette isteyin:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Canlı uygulamayı test et: başlığı "Call the supplier", sahibi "Anna", herhangi bir bitiş tarihi ve önceliği High olan bir görev ekle. Listede önceliğiyle birlikte göründüğünü kontrol et, ardından tamamlandı olarak işaretle ve Done altında sayıldığını kontrol et.</p>
</blockquote>

<p class="mt-4">Test ajanı yayınlanan uygulamanızı kendi tarayıcısında açar, bir insan gibi tıklayarak gezer ve neyin çalıştığını, neyin çalışmadığını bildirir. Bulduğu bir sorun, geliştirici ajana verebileceğiniz bir sorun kaydı olarak saklanır.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Test ajanı canlı uygulamada tıklayarak gezer ve sonucu bildirir" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Test ajanı çevrimiçi olan uygulamada çalışır; bu nedenle testini istemeden önce bir değişikliği yayınlayın.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 8: Başlatın, durdurun ve güncelleyin</h2>

<p class="mt-4">Her şey tek bir pencerededir: <strong>Publish App</strong>. Dev Mode'da şurada bulunur: <strong>Run</strong> menüsü; Design Mode'da şunun altında bulunur: <strong>MCP &amp; Tools</strong>.</p>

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
<td class="py-3 px-4 text-gray-800">Bağlantı dizesini yeniden yapıştırın ve şuna basın: <strong>Publish</strong>. Adres ve veritabanının adı hatırlanır; bu nedenle kayıtlarınız oradadır</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Dosyaların önceki bir durumuna dönmek</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Versions</strong> ve istediğinizi seçin</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Veritabanını veya başka bir hizmetin anahtarını değiştirmek</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, ardından <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> önce onay ister. Adres yaklaşık yarım dakika içinde yanıt vermeyi bırakır. Projeniz, kodunuz ve veritabanınızdaki kayıtlar etkilenmez.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Take the app offline? onayı" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Uygulamayı yeniden başlatmak için bağlantı dizesini yapıştırın ve şuna basın: <strong>Publish</strong>. Think4Ever bağlantı dizesini saklamaz; bu nedenle bir kez daha ister; adres hatırlanır.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Uygulama çevrimdışı alındıktan sonra Publish App" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 9: Burada farklı çalışanlar</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Uygulamanızın sunucu bölümü, bir isteği yanıtladığı sürece çalışır. Kendi zamanlayıcısında çalıştırdığı bir iş veya açık tuttuğu bir canlı bağlantı burada çalışmaz; uygulamanızda böyle bir şey varsa pencere bunu yayınlamadan önce söyler.</li>
<li>Uygulamanızın sunucusunun diskine kaydettiği dosyalar burada geçicidir. Kalması gereken yüklemeler için bir depolama hizmeti gerekir; ajan bir tane ekleyebilir.</li>
<li>Sunucu bölümünün başlarken okuduğu bir anahtar, pencerede kendi alanı olarak gösterilir. Yayınlamadan önce girin: onsuz sunucu bölümü başlamayabilir ve pencere o zaman anahtarı adlandırır.</li>
</ul>

<p class="mt-4">Çok ağır kütüphaneler taşıyan bir sunucu bölümü (makine öğrenimi, bir tarayıcı) burada çalışamayacak kadar büyük olabilir. Pencere bunu boyutuyla birlikte söyler.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 10: Uygulamanızı üretim için sağlamlaştırın</h2>

<p class="mt-4">Uygulamanız çevrimiçi ve test ettiniz. Adresi gerçek kullanıcılara vermeden önce kodun onlar için hazır olup olmadığını kontrol edin. Emergent size hızla çalışan bir uygulama kazandırdı; Production Hardening, onu güvenli ve güvenilir biçimde çalıştırmanın neler gerektireceğini söyler.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Production Hardening ne yapar</h3>

<p class="mt-4">Kodunuzu dokuz sütunu kapsayan bir üretim hazırlığı kontrol listesine göre inceler: Güvenlik; Yapılandırma ve Ortam; Güvenilirlik ve Hata Yönetimi; Veri ve Veritabanı; Gözlemlenebilirlik; Performans ve Ölçeklenebilirlik; Derleme, Dağıtım ve Operasyon; Test ve Kalite; ve Gizlilik ve Uyumluluk. Üç şey geri alırsınız:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>bir Üretim Hazırlık Puanı ve notu,</li>
<li>kodunuzda bulduğu kanıtla birlikte her kontrol için bir karar,</li>
<li>Think4Ever'ın geliştirici ajanına veya kendi kodlama ajanınıza verebileceğiniz düzeltme istekleri.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Production Hardening raporu: hazırlık puanı, algılanan teknoloji ve Güvenlik sütununun ilk kontrolleri" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Rapor, sütunları ve kontrolleri hakkında daha fazlasını şurada okuyun: <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening belgeleri</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 İnceleme başlatın</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever onboarding ekranında şunu seçin: <strong>Production Hardening</strong>.</li>
<li>Daha önce taşıdığınız kodun aynısını içe aktarın: herkese açık GitHub URL'sini yapıştırın (bir dal seçebilirsiniz) veya bir ZIP yükleyin. Emergent'ın sizin için oluşturduğu depo özelse GitHub'dan ZIP olarak indirin (<strong>Code → Download ZIP</strong>) ve onu yükleyin. Özel depolar ZIP olarak içe aktarılmalıdır.</li>
<li>Think4Ever teknoloji yığınını (bu uygulama için Python sunuculu ve MongoDB'li bir React web bölümü) algılar ve iş akışlarını, rollerini ve izinlerini ve veri nesnelerini haritalamak için kodu analiz eder. İnceleme bu harita hazır olduğunda başlar.</li>
<li>Sütun başına bir gözden geçirici ajan kontrollerini yürütür ve ilerlemeyi sütun sütun izleyebilirsiniz. Pencereyi kapatabilirsiniz; inceleme çalışmaya devam eder.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Gözden geçirenlerin baktıkları</h3>

<p class="mt-4">Her gözden geçirici; kavram özetini, teknoloji profilini, çalışma alanı dosya ağacını ve bağımlılık manifestoları, Dockerfile, CI yapılandırması, README ve giriş noktaları gibi temel dosyaları alır. Daha fazla dosya isteyebilir; sekiz dosyalık üç tura kadar. <code>.env</code> dosyalarındaki değerler yalnızca değişken adlarıyla değiştirilir, 400 KB'ı aşan dosyalar asla okunmaz ve deponun tamamı asla modele gönderilmez.</p>

<p class="mt-4">İnceleme yalnızca Think4Ever çalışma alanınızdaki kod kopyası üzerinde çalışır. Bilgisayarınıza veya özgün depoya asla bağlanmaz. Çalıştırma özeti ve her karar, kanıtı ve önerisiyle birlikte projenizle saklanır.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Gizli anahtarlarınız incelemenin dışında kalır.</strong> MongoDB bağlantı dizeniz Think4Ever tarafından asla saklanmaz ve herhangi bir şey modele gönderilmeden önce <code>.env</code> dosyalarındaki tüm anahtarlar adlarına indirgenir.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Raporu okuyun</h3>

<p class="mt-4">Her kontrol dört durumdan biriyle biter:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Durum</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Ne anlama gelir</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Gözden geçirici, kontrolün karşılandığına dair kanıt buldu.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Kısmen karşılandı. Ne kadar çabuk ele alınması gerektiğini söyleyen bir önem derecesi taşır.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Karşılanmadı. Bir önem derecesi taşır (kontrol için varsayılan olan; gözden geçirici bunu belirli bulgu için ayarlayabilir).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Kontrol, algılanan teknoloji yığını için geçerli olamaz; bu nedenle herhangi bir gözden geçirici çalışmadan atlanır. Karar olmadan biten bir kontrol hata olarak kaydedilir ve burada da listelenir.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Her sonuç gerekçesini açıklar ve dayandığı dosyaları ve satır aralıklarını tam olarak belirtir; böylece kodu açıp sorunu kendiniz görebilirsiniz. Yalnızca başarısız, uyarı, geçen veya uygulanamaz kontrolleri göstermek için kontrol listesinin üstündeki filtreleri kullanın. Şununla başlayın: <strong>Failed</strong>.</p>

<p class="mt-4">Rapor başlığı çalıştırmayı özetler: puan ve not, durum başına sayılar, en acil sorunların sade dilde özeti, çalıştırmanın ne zaman başladığı ve ne kadar sürdüğü, algılanan teknoloji yığını, taranan dosya sayısı ve kullanılan model ile model çağrısı sayısı.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Puan nasıl hesaplanır</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Puan = 100 × (Geçen + 0,5 × Uyarı) ÷ (Geçen + Uyarı + Başarısız)</p>
</blockquote>

<p class="mt-4">Sonuç tam sayıya yuvarlanır. Uygulanamaz kontroller ve kararı olmayan kontroller dışarıda bırakılır; böylece küçük bir uygulama sahip olmadığı özellikler için cezalandırılmaz. Önem derecesi puanı değiştirmez; yalnızca nelerin hangi sırayla düzeltileceğine karar verir. Örneğin 25 geçen, 6 uyarı ve 4 başarısız 100 × (25 + 3) ÷ 35 = 80 verir.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Bulguları düzeltin</h3>

<p class="mt-4">Her şeyi bir kerede veya bulguları tek tek düzeltebilirsiniz:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> başarısız tüm kontrolleri ve kritik ile yüksek önem dereceli uyarıları, her seferinde en fazla 12 olmak üzere devreder.</li>
<li><strong>Fix this check</strong>, herhangi bir sonucun yanında, yalnızca o tek bulguyu devreder.</li>
</ul>

<p class="mt-4">Hangisini seçerseniz seçin, ardından düzeltmeyi kimin yapacağını seçersiniz.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Seçenek 1: Think4Ever'ın geliştirici ajanı</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Ajan, kanıt olarak belirtilen dosyaları okur.</li>
<li>Herhangi bir şeyi değiştirmeden önce bir plan gösterir: oluşturacağı, güncelleyeceği veya sileceği her dosya, her değişikliğin ne yaptığı ve değişikliğin hangi kontrolleri ele aldığı.</li>
<li>Şuna basın: <strong>Confirm &amp; Apply</strong> ile devam edin ya da <strong>Reject</strong> ile planı atın. Siz onaylamadan hiçbir şey değişmez.</li>
</ol>

<p class="mt-4">Bu seçenek platform kredilerini kullanır. Ajan doğrudan Think4Ever çalışma alanınızdaki dosyalara yazar ve varsa projenin mevcut testlerini veya lint'ini ardından çalıştırır. Sizin için pull request açmaz veya işleme yapmaz; Version Control penceresinden (GitHub, GitLab veya Bitbucket) işleyin ve gönderin. Ardından düzeltmelerin canlı adresinize ulaşması için şuna basın: <strong>Update the app</strong> — şu pencerede: <strong>Publish App</strong> (ya da ajandan değişikliği çevrimiçi yapmasını isteyin).</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Seçenek 2: Kendi kodlama ajanınız (MCP)</h3>

<p class="mt-4">Düzeltme isteğini Claude Code'a, Cursor'a veya Codex'e kopyalayın. Bulguları, kanıtı, önerilen düzeltmeleri ve aracınızın tam sonuçları ve derecelendirme kurallarını getirmek için kullanabileceği thinkMCP çağrılarını içerir. Aracınız yerel kod kopyanızı kendi aboneliği altında düzenler; bu nedenle Think4Ever kredisi kullanılmaz.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Önemli:</strong> inceleme her zaman Think4Ever çalışma alanınızdaki kod kopyasını denetler. Bir şeyleri yerelde düzeltirseniz incelemeyi yeniden çalıştırmadan önce kodu yeniden içe aktarın veya dosya API'si üzerinden geri yazın. Aksi hâlde sonraki çalıştırma eski kodu derecelendirir.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Doğrulayın ve sağlamlaştırılmış tutun</h3>

<p class="mt-4">Ayrı bir doğrulama adımı yoktur: sonraki inceleme doğrulamadır. Her düzeltme turundan sonra ve her sürümden önce şuna basın: <strong>Run again</strong> . Bu, koda geri sızan bir gizli anahtar veya kaldırılmış bir yetkilendirme kontrolü gibi gerilemeleri yakalar. Önceki çalıştırmalar inceleme geçmişinde kalır; böylece puanları zaman içinde karşılaştırabilirsiniz ve <strong>PDF</strong> herhangi bir raporu ekibinizle veya bir müşteriyle paylaşmak için dışa aktarır.</p>

<p class="mt-4">Production Hardening kodu okur ancak uygulamayı derlemez, çalıştırmaz veya test etmez. İki şey onu tamamlar:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Düzeltmeler yayınlandıktan sonra test ajanı (bkz. Uygulamayı test edin) canlı uygulamayı sınar.</li>
<li>Büyük bir sürümden önce bir sızma testi; çünkü sızma testi çalışan uygulamaya saldırır ve statik bir inceleme bunu yapamaz.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bir Emergent uygulamasında yakından bakılacaklar</h3>

<p class="mt-4">Bu taşımanın bazı parçaları, raporu okurken ekstra dikkat gerektirir:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Veritabanı.</strong> MongoDB ağ kuralınız şuna açıktır: <code>0.0.0.0/0</code>, bu nedenle veritabanını kullanıcı adı ve parola korur. Bağlantı dizesinin veya kimlik bilgilerinin nasıl ele alındığına dair her bulguyu acil sayın.</li>
<li><strong>Oturum açma.</strong> Emergent'ın oturum açma sayfası uygulamanızla birlikte taşınmadı. Geliştirici ajandan kendinize ait bir tane eklemesini istediyseniz, Güvenlik bulguları rotaların ve verilerin gerçekten onunla korunup korunmadığını gösterir.</li>
<li><strong>Yüklemeler ve arka plan işleri.</strong> Sunucunun diskine kaydedilen dosyalar geçicidir ve zamanlayıcı tabanlı işler çalışmaz (Adım 9). Bu alanlardaki Güvenilirlik ve Veri bulguları genellikle bir depolama hizmeti eklemek veya işi taşımak anlamına gelir.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bilmekte fayda var</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Platformunuzun kendi güvenlik taramasının yerini almaz. Kullanmaya devam edin; Production Hardening diğer sekiz sütunu ekler ve herhangi bir kaynaktan gelen kodla çalışır.</li>
<li>Rapor bir SOC 2 sertifikasyonu değildir. Neyin kontrol edildiğinin ve neyin bulunduğunun kanıtıdır. SOC 2, bağımsız bir denetçinin beyanıdır. SEC-03, SEC-09, PRIV-01 ve PRIV-02 kontrolleri, SOC 2 ve GDPR incelemelerinin değerlendirdiği kontrolleri kapsar.</li>
<li>Otomatikleştirin. Bir çalıştırmayı şununla başlatın: <code>POST /v1/projects/{id}/hardening/run</code> , şu kapsama sahip bir erişim belirteci kullanarak: <code>agents:submit</code> (bir incelemeyi okumak için gerekli kapsam: <code>projects:read</code>). Belirteçler belirli projelerle sınırlandırılabilir. <code>get_hardening_checklist</code> işlevi <code>include_instructions</code> parametresiyle çağrıldığında kontrol listesini ve derecelendirme kurallarını API veya MCP üzerinden döndürür.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">İpuçları ve SSS</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Emergent uygulamamı ücretsiz planda taşıyabilir miyim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent'ın <strong>Save to GitHub</strong> özelliği ücretli planlarına dahildir. Ücretsiz planda Emergent dosyaları gösterir ancak bunları teslim etmez; bu nedenle kodu GitHub üzerinden çıkaramazsınız.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kayıtlarım ve yüklenen dosyalarım da gelir mi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Emergent veritabanına dışarıdan erişilmesine izin vermez; bu nedenle kayıtlar ve yüklenen dosyalar orada kalır. Yeni MongoDB veritabanı boş başlar ve uygulama ihtiyaç duyduğunu içinde kendiliğinden kurar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Veritabanı neden 0.0.0.0/0 adresinden gelen bağlantıları kabul ediyor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Uygulamanız sabit adresi olmayan bir ana makinede çalışır; bu nedenle veritabanının her yerden bağlantı kabul etmesi gerekir. Onu veritabanı kullanıcı adı ve parola korur.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever bağlantı dizemi saklıyor mu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Doğrudan uygulamanızın çalıştığı yere gider. Bu nedenle Think4Ever, uygulamayı bir duruştan sonra başlattığınızda onu yeniden ister.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Oturum açmam Emergent'tan geliyordu. Şimdi ne olacak?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Emergent'ın oturum açma sayfası Emergent'a aittir ve taşınmaz. Think4Ever'daki geliştirici ajandan kendinize ait bir oturum açma eklemesini isteyin.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Uygulamanızı getirmeye hazır mısınız?</strong> Şurada ücretsiz başlayın: <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, şunu seçin: <strong>Analyze existing code</strong>, ve Emergent projenizi getirin.</p>
</section>
