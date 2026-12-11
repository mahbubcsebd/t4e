---
unlisted: true
title: "Nasıl Yapılır: Lovable Uygulamanızı Think4Ever'a Taşıyın ve Production Hardening raporu oluşturun"
seoTitle: "Lovable Uygulamanızı Think4Ever'a Nasıl Taşırsınız ve Production Hardening raporu oluşturursunuz"
date: "2026-12-04"
description: "Lovable uygulamanızı Think4Ever'a getirin. Veritabanlı veya veritabansız, sunucu işlevleri ve yapay zekâ ile HTTPS üzerinden yayınlayın, ardından burada geliştirmeye devam edin."
author: 'Sunil'
category: "Taşıma"
readTime: "13 dk okuma"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Genel Bakış</h2>

<p class="mt-4">Artık Lovable ile geliştirdiğiniz bir projeyi Think4Ever'a getirebilirsiniz ve Think4Ever onu barındırır. <strong>Kodu getirir ve Publish'e basarsınız. Think4Ever her şeyi kurar ve uygulamanızı kendi tarafında çalıştırır</strong>, kendi adresinde ve HTTPS ile. Bundan sonra çalışmaya Think4Ever içinde devam edersiniz: Lovable'da yaptığınız gibi değişiklikleri düz sözcüklerle istersiniz, ajanlar kodu değiştirir ve canlı uygulamayı günceller.</p>

<p class="mt-4">Bir Lovable uygulamasını taşımanın iki yolu vardır. Hangisinin sizin yolunuz olduğu, uygulamanın ne yaptığına bağlıdır:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Yol A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Veritabanı olmayan bir uygulama</p>
<p class="mt-2 text-sm text-gray-600">Sunucuda hiç veri tutmaz: bir hesap makinesi, bir araç, bir site, bir açılış sayfası.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Gerekenler:</strong> yalnızca kod. Bağlanacak bir hesap ve girilecek bir şey yoktur.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Çevrimiçi olma süresi:</strong> yaklaşık bir dakika.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Yol B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Veritabanı, sunucu işlevleri veya yapay zekâ olan bir uygulama</p>
<p class="mt-2 text-sm text-gray-600">Veri tutar, kullanıcıları oturum açtırır, sunucu işlevleri çalıştırır veya Lovable'ın yapay zekâsını kullanır.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Gerekenler:</strong> kod ve tek tıkla bağlanan, size ait bir Supabase projesi.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Çevrimiçi olma süresi:</strong> yaklaşık bir dakika. Tablolar ve işlevler sizin için kurulur.</p>
</div>
</div>

<p class="mt-6">İki yol da aynı şekilde başlar: kodu Lovable'dan çıkarır ve Think4Ever'a getirirsiniz. Bu bölüm bir kez anlatılır. Ardından uygulamanıza uyan yolu izleyin. İkisi de aynı yerde biter: çevrimiçi olan ve tek bir pencereden değiştirebileceğiniz, test edebileceğiniz, durdurup başlatabileceğiniz bir uygulama.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever kendiliğinden neler yapar</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Uygulamanın Lovable ile yapıldığını, hangi tür Lovable projesi olduğunu ve neye ihtiyaç duyduğunu tanır.</li>
<li>Onu Lovable'ın yaptığı gibi kurar ve derler.</li>
<li>Bir adres önerir ve boş olup olmadığını kontrol eder.</li>
<li><strong>Yalnızca Yol B:</strong> adresi ve Supabase projenizin anahtarını doldurur, uygulamanın tablolarını orada oluşturur ve sunucu işlevlerini yerine koyar. İşlevlerin hangi anahtarları okuduğunu bulur ve yalnızca onları sizden ister.</li>
<li><strong>Yalnızca Yol B:</strong> işlevlerinizin Lovable'ın yapay zekâsına gönderdiği isteklerin Claude tarafından yanıtlanmasını sağlar.</li>
<li>Uygulamayı derler, ona HTTPS'li bir adres verir ve çevrimiçi yapar.</li>
</ul>

<p class="mt-4">Başlamadan önce <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> adresinden Think4Ever'a kaydolun. Ücretsiz plan Think Free'de platform ücreti yoktur ve 500 kredi içerir.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 1: Kodu Lovable'dan çıkarın</h2>

<p class="mt-4">Lovable tüm projeyi Git üzerinden teslim eder. Bunu iki yol için de bir kez yaparsınız.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Lovable'da projenizi açın. Projenin adının bulunduğu menüyü açın ve şunu seçin: <strong>Settings</strong>.</li>
<li>Open <strong>Developer</strong>, sonra <strong>Git</strong>, ve şunu seçin: <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Lovable ayarları: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Şuna basın: <strong>Add connection</strong> ve Lovable'ın GitHub hesabınızı kullanmasına izin verin. Lovable, projenizin koduyla bir depo oluşturur.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Lovable'da GitHub'a bağlantı ekleme" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Depo artık GitHub hesabınızdadır. Adresine bir sonraki adımda ihtiyacınız olacak. Dosya tercih ederseniz depoyu GitHub'da açın ve şunu seçin: <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 2: Kodu Think4Ever'a getirin</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever'da şuna basın: <strong>Create New Project</strong>. İlk ekranda şunu seçin: <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Analyze existing code seçeneğini seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Kodun nereden geleceğini seçin: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> özel bir depo için, veya <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Kodun nereden geleceğini seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Deponun adresini yapıştırın veya ZIP'i seçin ve şuna basın: <strong>Import</strong>. İçe aktarma birkaç saniye sürer.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Projeyi ZIP olarak yükleyin ve içe aktarın" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kod içeri girdiğinde <strong>Publish App</strong> penceresi kendiliğinden açılır. Sonra ne istediği uygulamanıza bağlıdır: uygulamanız veri tutmuyorsa şununla devam edin: <strong>Yol A</strong> veritabanı, sunucu işlevleri veya yapay zekâ varsa şununla: <strong>Yol B</strong> .</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Yol A: Veritabanı olmayan bir Lovable uygulaması</h2>

<p class="mt-4">Bu örnek bir beslenme hesap makinesini taşır.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publish</h3>

<p class="mt-4"> <strong>Publish App</strong> penceresinin ilk satırı ne bulduğunu söyler: Lovable ile yapılmış bir React uygulaması. Adres için bir ad zaten doldurulmuştur; isterseniz değiştirin. Alanın altındaki satır, adresin boş olup olmadığını hemen söyler. Şuna basın: <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Adres için bir adı olan Publish App penceresi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pencere her adımı gösterir. Yaklaşık bir dakika sürer. Pencereyi kapatabilirsiniz; yayınlama devam eder.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Yayınlama ilerlemesi, adım adım" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uygulamanız çevrimiçi</h3>

<p class="mt-4">Pencere adresi gösterir. <strong>Open</strong> uygulamayı açar, <strong>Copy</strong> adresi kopyalar.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Uygulama çevrimiçi" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Beslenme hesap makinesi yeni adresinde" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Lovable'dan taşınan beslenme hesap makinesi, yeni adresinde.</figcaption>
</figure>

<p class="mt-4">Uygulamanız taşındı. Onu değiştirmek, test etmek veya durdurup başlatmak için aşağıdaki <strong>Taşımadan sonra</strong> bölümüne gidin.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Yol B: Veritabanı, sunucu işlevleri ve yapay zekâ olan bir Lovable uygulaması</h2>

<p class="mt-4">Bu örnek, geliştiriciler için etkinlikleri listeleyen bir siteyi taşır. Dört tablosu, dört sunucu işlevi ve oturum açma vardır; işlevlerinden üçü Lovable'ın yapay zekâsını kullanır.</p>

<p class="mt-4"><strong>Gerekenler:</strong> içinde yeni, boş bir proje bulunan bir Supabase hesabı. Ücretsiz olan yeterlidir. Ona bir kez giriş yaparsınız. Ondan kopyalanacak bir şey ve çalıştırılacak SQL yoktur.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Neler taşınır, neler kalır</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Uygulamanın kodu</td>
<td class="py-3 px-4 text-gray-800">Think4Ever projenizde. Bundan sonra onu burada değiştirirsiniz.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tablolar, kurallar ve oturum açma</td>
<td class="py-3 px-4 text-gray-800">Kendi Supabase projenizde, eskisi gibi oluşturulur.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Sunucu işlevleri</td>
<td class="py-3 px-4 text-gray-800">Kendi Supabase projenizde çalışır.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable'ın yapay zekâsı</td>
<td class="py-3 px-4 text-gray-800">Yalnızca Lovable içinde yanıt verir. Aynı istekleri kendi Anthropic anahtarınızla Claude yanıtlar.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lovable'ın veritabanındaki satırlar ve kullanıcı hesapları</td>
<td class="py-3 px-4 text-gray-800">Orada kalırlar; yeni veritabanı boş başlar. İnsanlar taşınan uygulamada yeniden kaydolur.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Supabase projenizi bağlayın</h3>

<p class="mt-4"> <strong>Publish App</strong> penceresi ne bulduğunu söyler: Supabase kullanan, Lovable ile yapılmış bir React uygulaması. Pencere ayrıca uygulamanın sunucu işlevlerini ve okudukları anahtarları listeler.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Adresi seçin.</strong> Bir ad zaten doldurulmuştur; isterseniz değiştirin. Alanın altındaki satır, adresin boş olup olmadığını hemen söyler.</li>
<li><strong>Connect Supabase'e basın.</strong> Bir Supabase penceresi açılır. İsterse giriş yapın, kuruluşunuzu seçin ve şuna basın: <strong>Authorize</strong>. Pencere kendiliğinden kapanır.</li>
<li><strong>Bu uygulama için Supabase projesini seçin:</strong> yeni, boş olanı. Pencere o kuruluşun projelerini listeler.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Uygulamanın Supabase projesini seçin" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Projenizin bulunduğu kuruluşu seçin. Supabase aynı anda tek bir kuruluşa erişim verir. Başka birini seçtiyseniz şuna basın: <strong>Connect again</strong> ve orada o kuruluşu seçin. Supabase'i bir kez bağlarsınız: sonraki uygulamanız yalnızca hangi Supabase projesini kullandığını sorar.</p>

<p class="mt-4">Pencere artık Supabase projenizi gösterir. Adresi ve anahtarı sizin için doldurulmuştur. Tablolar ve sunucu işlevleri, yayınladığınızda kurulur.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Supabase projesi bağlandı, sunucu işlevleri listelendi" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">İşlevlerinizin anahtarlarını girin</h3>

<p class="mt-4">Sunucu işlevleri çoğunlukla başka hizmetlerin anahtarlarını okur. Think4Ever, işlevlerinizin okuduğu anahtarların adlarını bulur; böylece yalnızca onlar sizden istenir. Şuna basın: <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="İşlevlerinizin anahtarları" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Girdiğiniz anahtar doğrudan Supabase projenize gider.</strong> Think4Ever onu saklamaz.</li>
<li><strong>Anthropic anahtarınız</strong> bir işlev Lovable'ın yapay zekâsını kullandığında istenir. Lovable'ın yapay zekâsı yalnızca Lovable içinde yanıt verir; anahtarınızla aynı istekleri Claude yanıtlar. İşlevleriniz yeniden yazılmaz.</li>
<li><strong>Diğer anahtarlar</strong> uygulamanızın Lovable'da zaten sahip olduğu anahtarlardır. Bu örnekte bu, web sayfalarını okuyan bir hizmetin anahtarıdır. Uygulamanızın kullandıklarını girin; anahtarı eksik bir işlev, siz girene kadar çalışmaz.</li>
</ul>

<p class="mt-4">Önce yayınlayıp anahtarları sonra da girebilirsiniz: pencere listeyi tutar ve hangi anahtarların henüz girilmediğini söyler.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publish</h3>

<p class="mt-4">Şuna basın: <strong>Publish</strong>. Think4Ever, Supabase projenizde tabloları oluşturur, işlevleri yerine koyar, uygulamayı derler ve çevrimiçi yapar. Bu örnekte bir dakikadan kısa sürdü. Pencereyi kapatabilirsiniz; yayınlama devam eder.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Yayınlama: Supabase projenizdeki tablolar ve işlevler" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uygulamanız çevrimiçi</h3>

<p class="mt-4">Pencere adresi, Supabase projesini ve tüm işlevlerin yerinde olduğunu gösterir.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Uygulama, Supabase projesi ve işlevleriyle çevrimiçi" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Kullanıcılar uygulamanızda oturum açıyor mu? Supabase'e yeni adresi söyleyin.</strong> Pencere, altında nelerin girileceğini gösterir: <strong>Sizin yapmanız gereken</strong>: Supabase'te şunu açın: <strong>Authentication → URL Configuration</strong> ve iki adresi orada ayarlayın. Bu yapılmazsa oturum açma insanları eski adrese gönderir.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Etkinlik sitesi yeni adresinde" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Lovable'dan taşınan etkinlik sitesi, yeni adresinde.</figcaption>
</figure>

<p class="mt-4">Supabase projenizde nelerin kurulduğunu görebilirsiniz. Uygulamanın tabloları:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Uygulamanın Supabase'teki tabloları" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ve sunucu işlevleri:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Uygulamanın Supabase'teki sunucu işlevleri" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Taşımadan sonra: uygulamanızı değiştirin, test edin ve çalıştırın</h2>

<p class="mt-4">Buradan sonra her uygulama, hangi yoldan gelmiş olursa olsun, aynı şekilde çalışır.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uygulamayı değiştirin</h3>

<p class="mt-4">Şuna basın: <strong>Dev Mode</strong> düğmesine. Uygulamanızın dosyaları sağda, geliştirici ajanla sohbet solda yer alır ve sayfanın üstü uygulamanın nerede çevrimiçi olduğunu gösterir.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Geliştirici ajan sohbetiyle Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lovable'da yaptığınız gibi değişikliği kendi sözcüklerinizle isteyin. Değişikliği ve çevrimiçi olmasını istediğinizi tek mesajda söyleyin. Yol A'daki beslenme hesap makinesi için:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Başlığın altına üst bilgide kısa bir satır ekle: "Free for everyone. No sign-up needed." Ardından canlı uygulamayı güncelle.</p>
</blockquote>

<p class="mt-4">Ajan önce ne yapacağını gösterir. <strong>Confirm & Apply'a basana kadar hiçbir şey değişmez.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Geliştirici ajan değişikliği uygulamadan önce gösterir" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ardından kodu değiştirir ve canlı uygulamayı günceller. Bu örnekte yaklaşık iki dakika sürdü.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Ajan değişikliğin çevrimiçi olduğunu bildirir" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Başlığın altında yeni satırı olan hesap makinesi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Uygulama, değişiklikle birlikte kendi adresinde.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bir değişiklik veritabanını gerektirdiğinde</h3>

<p class="mt-4">Yol B'den bir uygulama için de aynı şekilde çalışır. Etkinlik sitesi için:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Etkinliklere isteğe bağlı bir "Organizer" metni ekle: etkinlikle birlikte kaydet ve belirlenmişse etkinlik kartında göster. Ardından canlı uygulamayı güncelle.</p>
</blockquote>

<p class="mt-4">Bu değişiklik veritabanında yeni bir sütun gerektirir, bu nedenle planda bunun için bir dosya vardır. Şuna basana kadar hiçbir şey değişmez: <strong>Confirm & Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Plan bir veritabanı değişikliği içerir" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ardından kodu değiştirir ve canlı uygulamayı günceller. Bu örnekte bir dakikadan biraz uzun sürdü.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Değişiklik tamamlandı ve yayınlandı" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever, güncelleme sırasında Supabase projenizde sütunu ekledi: etkinlikler tablosunun bir sütunu daha var. <strong>Elle hiçbir şey çalıştırmazsınız.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Etkinlikler tablosunun bir sütunu daha var" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bir değişiklik bir sunucu işlevine dokunduğunda, o işlev güncelleme sırasında yeniden yerine konur. Diğerlerine dokunulmaz. Veriyi silecek bir değişiklik size önce gösterilir ve yalnızca siz evet dedikten sonra çalışır.</p>

<p class="mt-4">Değişikliği çevrimiçi yapmasını istemeden değişiklik isterseniz ajan yalnızca kodu değiştirir. Daha sonra şununla çevrimiçi yapın: <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uygulamayı test edin</h3>

<p class="mt-4">Aynı sohbette isteyin ve neyin kontrol edileceğini söyleyin:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Canlı uygulamayı test et: "Free for everyone. No sign-up needed." satırının başlığın altında gösterildiğini kontrol et, ardından yaş 35, boy 70 ve kilo 180 gir ve sonuçların hesaplandığını kontrol et.</p>
</blockquote>

<p class="mt-4">Test ajanı yayınlanmış uygulamanızı kendi tarayıcısında açar, bir insan gibi tıklayarak gezer ve neyin çalışıp neyin çalışmadığını bildirir. Bulduğu bir sorun, geliştirici ajana verebileceğiniz bir sorun kaydı olarak saklanır.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Test ajanından rapor" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Test ajanı çevrimiçi olan uygulama üzerinde çalışır; bu yüzden testini istemeden önce bir değişikliği yayınlayın. Veritabanı olan bir uygulamada veritabanınızı okuyabilir ama değiştiremez.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Başlatma, durdurma ve güncelleme</h3>

<p class="mt-4">Her şey tek bir pencerededir, <strong>Publish App</strong>. Dev Mode'da <strong>Run</strong> menüsündedir; Design Mode'da ise şunun altındadır: <strong>MCP & Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Yapmak istediğiniz</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Şunu yapın</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Uygulamayı başlatmak (çevrimiçi yapmak)</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kodun bir değişikliğini çevrimiçi yapmak</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Update the app</strong>, veya ajana söyleyin: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Uygulamayı durdurmak</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Durdurduktan sonra yeniden başlatmak</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Publish</strong>. Adres aynıdır ve Yol B için Supabase hâlâ bağlıdır; yeniden girilecek bir şey yoktur</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Dosyaların önceki bir durumuna dönmek</td>
<td class="py-3 px-4 text-gray-800">Şuna basın: <strong>Versions</strong> ve istediğinizi seçin</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Bir güncellemenin neden bitmediğini görmek</td>
<td class="py-3 px-4 text-gray-800">Pencere nedenini gösterir. <strong>Derleme günlüğünü göstermek</strong> tüm günlüğü açar</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kendi alan adınızı kullanmak</td>
<td class="py-3 px-4 text-gray-800">Şunun altına yazın: <strong>Your own domain</strong> ve şuna basın: <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Başka bir hizmetin anahtarını değiştirmek</td>
<td class="py-3 px-4 text-gray-800">Sunucu işlevlerinizin anahtarları: <strong>Enter the keys</strong>. Diğer anahtarlar: <strong>Settings</strong>, sonra <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> önce sorar. Adres yaklaşık yarım dakika içinde yanıt vermeyi bırakır. Projenize ve kodunuza dokunulmaz; Yol B için Supabase'teki tablolara, işlevlere ve verilere de dokunulmaz.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Take offline onayı" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Uygulamayı yeniden başlatmak için şuna basın: <strong>Publish</strong>. Adres hatırlanır, Supabase projesi de.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Aynı adreste yeniden yayınlayın" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uygulamanızı anlayın</h3>

<p class="mt-4">Think4Ever, getirdiğiniz kodu okuyabilir ve uygulamanın <strong>Canlı Plan'ını</strong> ondan oluşturabilir: ekranları, iş akışları, verisi, rolleri ve kuralları. Projeyi açın ve şuna basın: <strong>Analyze my codebase</strong>. Tam bir anlatım için şuna bakın: <a href="/tr/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Nasıl Yapılır: Mevcut Kodu Bir Canlı Plan'a Dönüştürme</a> .</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening raporu oluşturun</h2>

<p class="mt-4">Lovable uygulamanız artık Think4Ever'da canlı ve onu tek bir pencereden değiştirip test edebilirsiniz. Gerçek kullanıcıları davet etmeden önceki son adım, kodun üretime hazır olup olmadığını öğrenmektir. Production Hardening raporu bunun içindir.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Production Hardening ne yapar</h3>

<p class="mt-4">Kodunuzu, dokuz sütunu kapsayan bir üretime hazırlık kontrol listesine göre inceler: Security; Configuration & Environment; Reliability & Error Handling; Data & Database; Observability; Performance & Scalability; Build, Deploy & Operations; Testing & Quality; ve Privacy & Compliance. Her kaynaktan gelen kodla çalışır: Lovable gibi vibe-coding platformları, kodlama ajanları veya geleneksel ekipler. Üç şey geri alırsınız:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>bir Production Readiness Score ve not,</li>
<li>her kontrol için, kodunuzda bulduğu kanıtla birlikte bir karar,</li>
<li>Think4Ever'ın geliştirici ajanına veya kendi kodlama ajanınıza verebileceğiniz düzeltme istekleri.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Production Hardening raporu: hazırlık puanı, algılanan teknoloji ve Security sütununun ilk kontrolleri" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Rapor, sütunları ve kontrolleri hakkında daha fazlasını şurada okuyun: <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening belgeleri</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bir inceleme başlatın</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever'ın başlangıç ekranında şunu seçin: <strong>Production Hardening</strong>.</li>
<li>Daha önce taşıdığınız kodun aynısını içe aktarın: herkese açık GitHub URL'sini yapıştırın (bir dal seçebilirsiniz) veya bir ZIP yükleyin. Adım 1'de Lovable'ın oluşturduğu depoyu kullanın. Özelse GitHub'dan ZIP olarak indirin (<strong>Code → Download ZIP</strong>) ve onu yükleyin. Özel depolar ZIP olarak içe aktarılmalıdır.</li>
<li>Think4Ever teknoloji yığınını algılar (örneğin bir React uygulaması, Yol B uygulaması için ek olarak Supabase) ve iş akışlarını, rolleri ve izinleri ile veri nesnelerini haritalamak için kodu analiz eder. Bu harita hazır olunca inceleme başlar.</li>
<li>Her sütun için bir inceleyici ajan kontrollerini yürütür ve ilerlemeyi sütun sütun izleyebilirsiniz. Pencereyi kapatabilirsiniz; inceleme çalışmaya devam eder.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">İnceleyicilerin baktığı şeyler</h3>

<p class="mt-4">Her inceleyici kavram özetini, teknoloji profilini, çalışma alanı dosya ağacını ve bağımlılık bildirimleri, Dockerfile, CI yapılandırması, README ve giriş noktaları gibi anahtar dosyaları alır. Daha fazla dosya isteyebilir; sekiz dosyalık en fazla üç tura kadar. Şu dosyalardaki değerler <code>.env</code> yalnızca değişken adlarıyla değiştirilir, 400 KB'tan büyük dosyalar asla okunmaz ve deponun tamamı modele hiçbir zaman gönderilmez.</p>

<p class="mt-4">İnceleme yalnızca Think4Ever çalışma alanınızdaki kod kopyası üzerinde çalışır. Bilgisayarınıza veya özgün depoya hiçbir zaman bağlanmaz. Çalıştırma özeti ve her karar, kanıtı ve önerisiyle birlikte projenizle saklanır.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Anahtarlarınız incelemenin dışında kalır.</strong> Sunucu işlevleriniz için girdiğiniz anahtarlar doğrudan Supabase projenize gitti ve Think4Ever tarafından saklanmaz; ayrıca şu dosyalardaki her değer modele bir şey gönderilmeden önce yalnızca adlarına indirgenir: <code>.env</code> dosyaları</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Raporu okuyun</h3>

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
<td class="py-3 px-4 text-gray-800">İnceleyici kontrolün karşılandığına dair kanıt buldu.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Kısmen karşılandı. Ne kadar çabuk ele alınacağını söyleyen bir önem derecesi taşır.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Karşılanmadı. Bir önem derecesi taşır (kontrol için varsayılandır; inceleyici bunu belirli bulgu için ayarlayabilir).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Kontrol algılanan teknoloji yığınına uygulanamaz, bu yüzden hiçbir inceleyici çalışmadan atlanır. Karar vermeden biten bir kontrol hata olarak kaydedilir ve burada da listelenir.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Her sonuç gerekçesini açıklar ve dayandığı dosyaları ve satır aralıklarını tam olarak belirtir; böylece kodu açıp sorunu kendiniz görebilirsiniz. Yalnızca başarısız, uyarı, geçen veya uygulanamaz kontrolleri göstermek için kontrol listesinin üstündeki filtreleri kullanın. Şununla başlayın: <strong>Failed</strong>.</p>

<p class="mt-4">Rapor başlığı çalıştırmayı özetler: puan ve not, durum başına sayılar, en acil sorunların sade bir dille özeti, çalıştırmanın ne zaman başladığı ve ne kadar sürdüğü, algılanan teknoloji yığını, taranan dosya sayısı ile kullanılan model ve model çağrısı sayısı.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Puan nasıl hesaplanır</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Sonuç tam sayıya yuvarlanır. Uygulanamaz kontroller ve karar vermeyen kontroller dışarıda bırakılır; böylece küçük bir uygulama, sahip olmadığı özellikler için cezalandırılmaz. Önem derecesi puanı değiştirmez; yalnızca sorunları hangi sırayla düzelteceğinizi belirler. Örneğin 25 geçen, 6 uyarı ve 4 başarısız, 100 × (25 + 3) ÷ 35 = 80 verir.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bulguları düzeltin</h3>

<p class="mt-4">Her şeyi bir kerede veya bulguları tek tek düzeltebilirsiniz:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> tüm başarısız kontrolleri ve kritik ile yüksek önem dereceli uyarıları, bir seferde en fazla 12 olmak üzere devreder.</li>
<li><strong>Fix this check</strong>, herhangi bir sonucun yanında, yalnızca o tek bulguyu devreder.</li>
</ul>

<p class="mt-4">Hangisi olursa olsun, ardından düzeltmeyi kimin yapacağını seçersiniz.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Seçenek 1: Think4Ever'ın geliştirici ajanı</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Ajan, kanıt olarak gösterilen dosyaları okur.</li>
<li>Bir şeyi değiştirmeden önce bir plan gösterir: oluşturacağı, güncelleyeceği veya sileceği her dosya, her değişikliğin ne yaptığı ve değişikliğin hangi kontrolleri ele aldığı.</li>
<li>Şuna basın: <strong>Confirm & Apply</strong> ile devam edin, veya <strong>Reject</strong> ile planı atın. Siz onaylayana kadar hiçbir şey değişmez.</li>
</ol>

<p class="mt-4">Bu seçenek platform kredisi kullanır. Ajan doğrudan Think4Ever çalışma alanınızdaki dosyalara yazar ve varsa projenin mevcut testlerini veya lint'ini ardından çalıştırır. Sizin için pull request açmaz veya commit yapmaz; Version Control penceresinden (GitHub, GitLab veya Bitbucket) commit ve push yapın. Sonra düzeltmelerin canlı adresinize ulaşması için şuna basın: <strong>Update the app</strong> (veya ajandan değişikliği çevrimiçi yapmasını isteyin). Yol B uygulamasında, plandaki her veritabanı değişikliği güncelleme sırasında uygulanır ve veriyi silecek her şey size önce gösterilir.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Seçenek 2: Kendi kodlama ajanınız (MCP)</h3>

<p class="mt-4">Düzeltme isteğini Claude Code'a, Cursor'a veya Codex'e kopyalayın. İstek bulguları, kanıtları, önerilen düzeltmeleri ve aracınızın tam sonuçları ve derecelendirme kurallarını almak için kullanabileceği thinkMCP çağrılarını içerir. Aracınız kodun yerel kopyanızı kendi aboneliği altında düzenler; bu yüzden Think4Ever kredisi kullanılmaz.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Önemli:</strong> inceleme her zaman Think4Ever çalışma alanınızdaki kod kopyasını denetler. Bir şeyleri yerelde düzeltirseniz, incelemeyi yeniden çalıştırmadan önce kodu yeniden içe aktarın veya dosya API'si ile geri yazın. Aksi hâlde sonraki çalıştırma eski kodu notlandırır.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Doğrulayın ve sağlamlaştırılmış tutun</h3>

<p class="mt-4">Ayrı bir doğrulama adımı yoktur: bir sonraki inceleme doğrulamadır. Her düzeltme turundan sonra ve her sürümden önce şuna basın: <strong>Run again</strong> . Bu, koda geri sızan bir gizli anahtar veya kaldırılmış bir yetkilendirme kontrolü gibi gerilemeleri yakalar. Önceki çalıştırmalar inceleme geçmişinde kalır; böylece puanları zaman içinde karşılaştırabilirsiniz ve <strong>PDF</strong> herhangi bir raporu ekibinizle veya bir müşteriyle paylaşmak için dışa aktarır.</p>

<p class="mt-4">Production Hardening kodu okur ama uygulamayı derlemez, çalıştırmaz veya test etmez. İki şey onu tamamlar:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Test ajanı (bkz. Uygulamayı test edin) düzeltmeler yayınlandıktan sonra canlı uygulamayı sınar.</li>
<li>Büyük bir sürümden önce bir sızma testi, çünkü sızma testi çalışan uygulamaya saldırır; statik bir inceleme bunu yapamaz.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Her yoldan ne beklemeli</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Yol</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Rapor genellikle neye odaklanır</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Yol A</strong>: veritabanı yok</td>
<td class="py-3 px-4 text-gray-800">Row Level Security gibi veritabanı veya sunucu gerektiren kontroller Not applicable olarak işaretlenir ve puanın dışında bırakılır. Odağın yapılandırma, derleme ve dağıtım, performans ve ön uç güvenliği üzerinde olmasını bekleyin.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Yol B</strong>: Supabase, işlevler, yapay zekâ</td>
<td class="py-3 px-4 text-gray-800">Kontrol listesinin tamamı devrededir. Uygulamanız Supabase ile tarayıcıdan konuşur; bu yüzden Row Level Security gibi istemciye açık veritabanıyla ilgili kontroller geçerlidir. Önce Security ve Data & Database bulgularını okuyun ve oturum açmanın her tabloyu ve sunucu işlevini nasıl koruduğuna yakından bakın.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>İpucu:</strong> oturum açmayla ilgili bulguları düzelttikten sonra, şunun altındaki elle yapılan adımı da yaptığınızı doğrulayın: <strong>Sizin yapmanız gereken</strong>: Supabase'te iki adresi ayarlamak <strong>Authentication → URL Configuration</strong>. İnceleme kodunuzu okur, Supabase ayarlarınızı değil.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bilinmesi gerekenler</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Platformunuzun kendi güvenlik taramasının yerini tutmaz. Onu kullanmaya devam edin; Production Hardening diğer sekiz sütunu ekler ve her kaynaktan gelen kodla çalışır.</li>
<li>Rapor bir SOC 2 sertifikası değildir. Neyin kontrol edildiğinin ve neyin bulunduğunun kanıtıdır. SOC 2, bağımsız bir denetçinin tasdikidir. SEC-03, SEC-09, PRIV-01 ve PRIV-02 kontrolleri SOC 2 ve GDPR incelemelerinin baktığı denetimleri kapsar.</li>
<li>Otomatikleştirin. Bir çalıştırmayı şununla başlatın: <code>POST /v1/projects/{id}/hardening/run</code> ve şu kapsama sahip bir erişim belirteci kullanın: <code>agents:submit</code> (bir incelemeyi okumak için şu gerekir: <code>projects:read</code>). Belirteçler belirli projelerle sınırlandırılabilir. <code>get_hardening_checklist</code> ve <code>include_instructions</code> ile API veya MCP üzerinden kontrol listesini ve derecelendirme kurallarını döndürür.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">İpuçları ve SSS</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hangi yol benim yolum?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Önceden karar vermeniz gerekmez. İçe aktarmadan sonra Publish App penceresi ne bulduğunu söyler. Supabase'ten söz ediyorsa veya sunucu işlevlerini listeliyorsa Yol B'yi izleyin; aksi hâlde Yol A'yı.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Lovable uygulamamdaki veriler de taşınır mı?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Tablolar, kurallar ve oturum açma kendi Supabase projenizde yeniden oluşturulur, ancak Lovable'ın veritabanındaki satırlar ve kullanıcı hesapları orada kalır. Yeni veritabanı boş başlar ve insanlar taşınan uygulamada yeniden kaydolur.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Neden bir Anthropic anahtarına ihtiyacım var?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Yalnızca uygulamanızın işlevleri Lovable'ın yapay zekâsını kullanıyorsa. Bu yapay zekâ yalnızca Lovable içinde yanıt verir. Kendi Anthropic anahtarınızla aynı istekleri Claude yanıtlar ve işlevleriniz yeniden yazılmaz.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever anahtarlarımı saklıyor mu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. İşlevleriniz için girdiğiniz anahtar doğrudan Supabase projenize gider. Think4Ever onu saklamaz.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>"update the live app" deyin.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Değişikliği ve onu yayınlama isteğini tek mesajda yazın; ajan ikisini de yapar. Test istemeden önce yayınlayın: test ajanı her zaman çevrimiçi olan uygulama üzerinde çalışır.</p>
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
<p>Evet. Şunu seçin: <strong>Connect a repository</strong>veya depoyu ZIP olarak indirin ve şunu seçin: <strong>Upload a ZIP</strong>.</p>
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
<p>thinkapp.ai üzerinde, HTTPS'li, seçtiğiniz bir ad; örneğin <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Ayrıca şunun altında kendi alan adınızı da bağlayabilirsiniz: <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever, Lovable ile bağlantılı mı?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Bu kılavuzu, Lovable kullanıcılarının uygulamalarını Think4Ever'a getirmesine ve burada çalışmaya devam etmesine yardımcı olmak için yazdık.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ne kadar tutar?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Platform ücreti yoktur. Think Free 0 $'dır ve 500 kredi içerir, bir proje barındırır ve kendi yapay zekâ anahtarınızı getirirsiniz. Birden fazla uygulama taşırsanız Think New kredi paketleri 500 kredi için $25'tan başlar, projeler sınırsızdır ve yalnızca kullandığınız kadar ödersiniz.</p>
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
<p>Evet. Onları Think MCP Server aracılığıyla projenize bağlayın. Harici araçlar kendi aboneliğinizde çalışır ve Think4Ever kredisi kullanmaz.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Başlamaya hazır mısınız?</strong> Şu adresten ücretsiz başlayın: <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, şunu seçin: <strong>Analyze existing code</strong>ve Lovable projenizi getirin.</p>
</section>
