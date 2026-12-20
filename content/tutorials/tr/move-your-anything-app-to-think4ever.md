---
title: "Nasıl Yapılır: Anything Uygulamanızı Think4Ever'a Taşıyın"
seoTitle: "Anything Kapanıyor: Uygulamanızı Think4Ever'a Taşıyın"
date: "2026-12-10"
description: "Anything (eski adıyla Create) kapanıyor. Anything uygulamanızı Think4Ever'a taşıyın: dışa aktarın, kendi Neon Postgres veritabanınızı bağlayın, HTTPS ile yayınlayın, ardından burada değiştirmeye ve test etmeye devam edin."
seoDescription: "Anything (eski adıyla Create) kapanıyor. Uygulamanızı dışa aktarın, kendi Neon Postgres veritabanınızı bağlayın, HTTPS ile yayınlayın ve devam edin."
author: 'Sunil'
category: "Taşıma"
readTime: "10 dk okuma"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Genel Bakış</h2>

<p class="mt-4">Artık Anything (anything.com) ile geliştirdiğiniz bir uygulamayı Think4Ever'a taşıyabilirsiniz. Sayfaları, kendi fonksiyonları ve bir Postgres veritabanı olan bir web uygulamasıdır. <strong>Uygulamanızın dışa aktarmasını getirirsiniz, kendi veritabanınızın adresini verirsiniz ve Publish'e basarsınız.</strong> Yaklaşık bir dakika sonra uygulama; sayfaları, fonksiyonları ve kayıtlarıyla kendi adresinde çevrimiçi olur ve bundan sonra onu burada değiştirirsiniz.</p>
<p class="mt-4">Bu kılavuz tek bir örneği izler: projeleri, bağışları ve gönüllüleri olan bir topluluk fonunun sitesi.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>İhtiyacınız olanlar:</strong> uygulamanızın Anything'den dışa aktarması (tek bir ZIP dosyası) ve Neon'da kendinize ait bir Postgres veritabanı. Ücretsiz olanı yeterlidir. Anything barındırmayı 4 Ocak 2027'de kapatır ve dışa aktarılmayanları 4 Mart 2027'de siler.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever kendiliğinden neler yapar</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Dışa aktarma dosyaları nereye koymuş olursa olsun, uygulamanın Anything ile yapıldığını tanır.</li>
<li>Uygulamanın sayfalarını ve fonksiyonlarını derler ve Anything'de çalıştıkları gibi tek bir adreste birlikte çalıştırır.</li>
<li>Herhangi bir şey derlenmeden önce veritabanınızın adresini kontrol eder.</li>
<li>Anything'in veritabanı dışa aktarmasından uygulamanızın kayıtlarını veritabanınıza yerleştirir.</li>
<li>Uygulamada hesaplar varsa oturum açma tablolarını ve oturum açmanın imzalandığı gizli anahtarı oluşturur.</li>
<li>Uygulamaya HTTPS'li bir adres verir ve onu çevrimiçi yapar.</li>
<li>Yayınlanan uygulamaya başlayıp başlamadığını ve veritabanının yanıt verip vermediğini sorar ve size bildirir.</li>
<li>Ajanın daha sonra yazdığı veritabanı değişikliklerini, uygulamayı her güncellediğinizde çalıştırır.</li>
</ul>
<p class="mt-4">Başlamadan önce <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> adresinden Think4Ever'a kaydolun.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Neler taşınır, neler kalır</h2>

<p class="mt-4">Uygulamanızın bazı parçaları kodla birlikte taşınır. Diğerleri Anything'de kalır ve onları kendinize ait bir şeyle değiştirirsiniz.</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Uygulamanın kodu, sayfalar ve fonksiyonlar</td>
<td class="py-3 px-4 text-gray-800">Think4Ever projenizde. Bundan sonra onu burada değiştirirsiniz.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Veritabanı</td>
<td class="py-3 px-4 text-gray-800">Neon'da kendinize ait bir Postgres veritabanı. Anything aynı türü kullanıyordu; bu nedenle uygulama onunla olduğu gibi çalışır.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kayıtlar</td>
<td class="py-3 px-4 text-gray-800">Birlikte gelirler: dışa aktarmadaki <code>production.sql</code> dosyası ilk yayında veritabanınıza yerleştirilir.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kullanıcılarınızın hesapları</td>
<td class="py-3 px-4 text-gray-800">Onlar da kayıttır ve birlikte gelir. İnsanlar sahip oldukları e-posta ve parolayla oturum açar.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Anything'in yerleşik hizmetleri (yapay zekâsı ve diğer entegrasyonları)</td>
<td class="py-3 px-4 text-gray-800">Anything'in kendi sunucuları tarafından yanıtlanırlar ve Anything onları kapattığında durur. Pencere, uygulamanızın kullandıklarını adlandırır; buradaki ajan bunları kendinize ait bir hizmetle değiştirebilir.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kullanıcılarınızın yüklediği dosyalar</td>
<td class="py-3 px-4 text-gray-800">Daha önce yüklenen dosyalar, bağlantılarının işaret ettiği yerde kalır. Yeni yüklemeler için kendinize ait bir depolama gerekir; ajan bir tane ekleyebilir.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Ödemeler</td>
<td class="py-3 px-4 text-gray-800">Kendi Stripe hesabınızın gizli anahtarını ayarlara girin. Anything'deki Stripe hesabını, ancak uygulama burada canlıya çıktıktan sonra bırakın.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mobil uygulama</td>
<td class="py-3 px-4 text-gray-800">Publish App web uygulamasını çevrimiçi yapar. Mobil uygulama onunla derlenmez.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 1: Uygulamanızı Anything'den çıkarın</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Şuradan oturum açın: <strong>anything.com/migrate</strong>, şunu seçin: <strong>Export</strong> ve şuna basın: <strong>Continue to export</strong>.</li>
<li>Projenizi seçin ve şuna basın: <strong>Export selected</strong>. Anything size uygulamanın kodunu, veritabanını, varlıklarını ve gizli anahtarlarını içeren tek bir ZIP dosyasına bağlantıyı e-postayla gönderir.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Uygulamanın yalnızca koduna sahipseniz</strong> (<strong>Code → Download Project</strong>), kayıtları ayrıca alın: Anything'de veritabanı görüntüleyicisini açın ve şuna basın: <strong>Export database</strong>. Aldığınız ZIP iki dosya içerir; <code>production.sql</code> uygulamanızın canlı kayıtlarını içeren dosyadır. Nereye ekleneceğini 4. adım gösterir.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 2: Bir veritabanı edinin</h2>

<p class="mt-4">Anything içinde uygulamanızın veritabanını Anything tutar. Burada uygulama size ait bir Postgres veritabanı kullanır. Neon'da zaten bir tane varsa bağlantı dizesini alın ve 3. adıma geçin. Yoksa ücretsiz bir tane iki dakika sürer:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li> <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> adresinde bir hesap ve bir proje oluşturun. Herhangi bir bölge olur; kullanıcılarınıza en yakın olanı en iyisidir.</li>
<li>Projenin sayfasında şuna basın: <strong>Connect</strong>, ardından şuna basın: <strong>Show password</strong>, ve bağlantı dizesini kopyalayın. Şöyle görünür: <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Yeni, boş bir veritabanı kullanın.</strong> Dışa aktarmadaki kayıtlar, henüz uygulamanın tabloları olmayan bir veritabanına yerleştirilir.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 3: Dışa aktarmayı içeri alın</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever'da şuna basın: <strong>Create New Project</strong>. İlk ekranda şunu seçin: <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Think4Ever başlangıç ekranında Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Şunu seçin: <strong>Upload a ZIP</strong>. Kodu bir GitHub deposunda tutuyorsanız bunun yerine şunu seçin: <strong>Public GitHub URL</strong> ya da <strong>Connect a repository</strong> seçeneğini kullanın.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Upload a ZIP, Public GitHub URL veya Connect a repository seçeneğini seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Dışa aktarmanın ZIP dosyasını seçin ve şuna basın: <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Projenizi dışa aktarma dosyası seçili olarak ZIP olarak yükleyin" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 4: Yayınlayın</h2>

<p class="mt-4">Dışa aktarma içeri alındığında <strong>Publish App</strong> penceresi kendiliğinden açılır. İlk satır neyi bulduğunu söyler: Anything ile yapılmış, kendi fonksiyonları olan ve PostgreSQL veritabanı kullanan bir React uygulaması. Altında pencere, nelerin birlikte geldiğini ve nelerin gelmediğini söyler. Sizden tek bir şey ister.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Bağlantı dizesi girilmeden önce Publish App penceresi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Adresi seçin. Bir ad zaten doldurulmuştur; isterseniz değiştirin. Alanın altındaki satır, adresin boş olup olmadığını hemen söyler.</li>
<li>2. adımdaki bağlantı dizesini şuraya yapıştırın: <strong>Database connection string</strong>. Doğrudan uygulamanızın çalıştığı yere gider; Think4Ever onu saklamaz.</li>
<li>Şuna basın: <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Adres ve bağlantı dizesi doldurulmuş Publish App penceresi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bağlantı dizesi, herhangi bir şey derlenmeden önce denenir. Parola yanlışsa, içinde hâlâ bir yer tutucu varsa veya veritabanı Neon'da değilse pencere bunu hemen söyler ve hiçbir şey yayınlanmaz.</p>
<p class="mt-4">Pencere her adımı gösterir. Yaklaşık bir dakika sürer. Pencereyi kapatabilirsiniz; yayınlama devam eder.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Yayınlamanın her adımını gösteren Publish App penceresi" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">ZIP dosyanızda yalnızca kod varsa</h3>

<p class="mt-4">Pencere bu durumda kayıtların projeyle gelmediğini söyler. Şuna basın: <strong>Add the database export (.sql)</strong> ve 1. adımdaki <code>production.sql</code> dosyasını seçin. Yayınladığınızda veritabanınıza yerleştirilir.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="ZIP yalnızca koddan oluştuğunda veritabanı dışa aktarmasını isteyen Publish App penceresi" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 5: Uygulamanız çevrimiçi</h2>

<p class="mt-4">Pencere adresi gösterir. Altında Think4Ever, yayınlanan uygulamaya sorduğunda ne bulduğunu söyler: uygulama yanıt veriyor ve veritabanı da. Sonraki satır kaç tablonun ve kaydın getirildiğini söyler.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Uygulama çevrimiçi ve veritabanı yanıt veriyor" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Veritabanı yanıt vermezse aynı yer nedenini ve neyin değiştirileceğini söyler.</p>
<p class="mt-4">Uygulama yeni adresinde, kayıtlarıyla birlikte:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Yayınlanan topluluk fonu sitesi yeni adresinde, kayıtlarıyla birlikte" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 6: Uygulamayı değiştirin</h2>

<p class="mt-4"> <strong>Dev Mode</strong> düğmesine basın. Uygulamanızın dosyaları sağdadır, geliştirici ajanla sohbet soldadır ve sayfanın üstü uygulamanın nerede çevrimiçi olduğunu gösterir.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Geliştirici ajanın sohbeti ve uygulamanın dosyalarıyla Dev Mode" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Anything'de yaptığınız gibi, bir değişikliği kendi sözcüklerinizle isteyin. Değişikliği ve çevrimiçi olmasını istediğinizi tek bir mesajda söyleyin:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Projelere bir konum ekle: veritabanında varsayılan değeri "Riverside district" olan yeni bir "location" metin sütunu. Projeleri okuyan fonksiyonlardan döndür ve ana sayfadaki her proje kartında, başlığın altında "Location: ..." olarak göster. Ardından canlı uygulamayı güncelle.</p>
</blockquote>

<p class="mt-4">Ajan önce ne yapacağını gösterir. <strong>Confirm &amp; Apply'a basana kadar hiçbir şey değişmez.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Planlanan değişikliklerin listesi, Confirm & Apply ile" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ardından kodu değiştirir ve canlı uygulamayı günceller. Bu değişiklik veritabanında yeni bir sütun gerektirdi: ajan bunu projede küçük bir SQL dosyası olarak yazdı ve Think4Ever yeni sürüm çevrimiçi olmadan önce bu dosyayı veritabanınızda çalıştırdı. Bunun için hiçbir şey yazılmaz veya yapıştırılmaz. Bu örnekte iki dakikanın biraz üzerinde sürdü.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Geliştirici ajan, değişikliğin tamamlandığını ve canlı olduğunu bildirir" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Uygulama, değişiklikle birlikte adresinde:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Her proje kartında konumu gösteren canlı uygulama" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Değişikliği çevrimiçi yapmasını istemeden bir değişiklik isterseniz ajan yalnızca kodu değiştirir. Daha sonra şununla çevrimiçi yapın: <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 7: Uygulamayı test edin</h2>

<p class="mt-4">Aynı sohbette isteyin:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Canlı uygulamayı test et: ana sayfayı aç ve üç proje kartının her birinde "Location: Riverside district" yazdığını kontrol et. Ardından /admin sayfasını aç ve panonun toplanan toplamı ve son bağışları gösterdiğini kontrol et.</p>
</blockquote>

<p class="mt-4">Test ajanı yayınlanan uygulamanızı kendi tarayıcısında açar, bir insan gibi tıklayarak gezer ve neyin çalıştığını, neyin çalışmadığını bildirir. Bulduğu bir sorun, geliştirici ajana verebileceğiniz bir sorun kaydı olarak saklanır.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Test ajanı canlı uygulamada tıklayarak gezer ve sonucu bildirir" class="w-full h-auto" />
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
<td class="py-3 px-4 text-gray-800">Bağlantı dizesini yeniden yapıştırın ve şuna basın: <strong>Publish</strong>. Adres hatırlanır ve kayıtlarınız veritabanınızdadır</td>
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
<img src="/images/tutorials/anything/anything-15.jpg" alt="Uygulamayı çevrimdışı alma iletişim kutusu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Uygulamayı yeniden başlatmak için bağlantı dizesini yapıştırın ve şuna basın: <strong>Publish</strong>. Think4Ever bağlantı dizesini saklamaz; bu nedenle bir kez daha ister; adres hatırlanır.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Yeniden yayınlamaya hazır, Versions düğmeli Publish App penceresi" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Nasıl çalıştığını şurada okuyun: <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Production Hardening belgeleri</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sık sorulan sorular</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anything ne zaman kapanıyor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (eski adıyla Create) barındırmayı 4 Ocak 2027'de kapatıyor ve dışa aktarılmayanları 4 Mart 2027'de siliyor. Uygulamanızı bundan önce dışa aktarın.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Anything uygulamamı taşımak için neye ihtiyacım var?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything'den uygulamanızın dışa aktarımına (tek bir ZIP dosyası), Neon'da size ait bir Postgres veritabanına (ücretsiz olan yeterli) ve bir Think4Ever hesabına.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kayıtlarım uygulamayla birlikte gelir mi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Evet. Think4Ever, uygulamanızın kayıtlarını Anything'in veritabanı dışa aktarımından kendi veritabanınıza yerleştirir. Uygulamada hesaplar varsa oturum açma tablolarını da oluşturur.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bir Anything uygulamasını yayınlamak ne kadar sürer?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Yayınlayın düğmesine bastıktan yaklaşık bir dakika sonra. Think4Ever önce veritabanı adresinizi kontrol eder, sayfaları ve işlevleri derler, uygulamaya HTTPS'li bir adres verir ve yayınlanan uygulamaya başlayıp başlamadığını ve veritabanının yanıt verip vermediğini sorar.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever'ı diğer yapay zekâ uygulama oluşturucularıyla karşılaştırın</a></p>
</section>
