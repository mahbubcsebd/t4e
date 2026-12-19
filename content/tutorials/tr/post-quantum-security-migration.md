---
title: "NSA, Ulusal Güvenlik Sistemlerini Korumak için Post-Kuantum Kriptografiye Derhal Geçişi Tavsiye Ediyor"
seoTitle: "Post-Kuantum Geçişi: NSA Tavsiyesine Göre Hareket Edin"
date: "2026-12-07"
description: "Kodunuzda bir kuantum bilgisayarın kırdığı kriptografiyi bulun, nelerin ve ne zamana kadar değişmesi gerektiğini görün ve değiştirilmiş kodu orijinalinin yanında alın."
seoDescription: "Kodunuzda kuantum bilgisayarın kırdığı kriptografiyi bulun, neyin ne zamana kadar değişeceğini görün ve yeni kodu orijinalinin yanında alın."
author: 'Sunil'
category: "Güvenlik"
readTime: "8 dk okuma"
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Kaynak: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">NSA basın bülteni: NSA, Post-Kuantum Kriptografiye Derhal Geçişi Tavsiye Ediyor</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA, Ulusal Güvenlik Sistemleri (NSS) sahiplerine, işletmecilerine ve tedarikçilerine post-kuantum kriptografiye (PQC) geçişi derhal hızlandırmalarını tavsiye ediyor. Modernizasyonu geciktirmek hassas bilgileri açığa çıkarır, maliyetleri artırır ve kritik görev sistemlerini aksatır.</p>
<p class="mt-4">Frontier SI şirketleri, şu anda kullanımda olan bazı kriptografik sistemlerin güvenliğini etkileyen yakın tarihli keşifleri sorumlu biçimde açıklamak için ABD hükümetiyle görüştü. Bu tehdit, kuantum bilişime ilişkin mevcut kaygılarla birlikte, hassas bilgileri koruyan kriptografik sistemler için önemli bir tehdit oluşturuyor. NSS, kritik altyapı ve modern teknolojinin neredeyse her yönü, güvenli iletişim ve güvenilir sistemler için kriptografiye bağlıdır. Rakipler, yetenekler kullanıma sunulduğunda şifresini çözmek üzere şifreli bilgileri şimdiden topluyor.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Yukarıdaki metin NSA basın bülteninden alıntıdır. Think4Ever, NSA ile bağlantılı değildir ve NSA tarafından onaylanmamıştır.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Think4Ever'da Post-Kuantum Güvenlik Geçişi</h2>

<p class="mt-4">Kodunuzda bir kuantum bilgisayarın kırdığı kriptografiyi bulun, nelerin ve ne zamana kadar değişmesi gerektiğini görün ve değiştirilmiş kodu orijinalinin yanında, her değişikliğin gerekçesiyle birlikte alın.</p>

<p class="mt-4">RSA, Diffie-Hellman ve her eliptik eğri algoritması, herhangi bir anahtar boyutunda, büyük bir kuantum bilgisayar tarafından kırılabilir. Bugün kaydedilen trafiğin ve dosyaların şifresi sonradan çözülebilir ve imzalar sonradan taklit edilebilir. Bunların yerini alan standartlar yayımlandı (anahtar değişimi için ML-KEM, imzalar için ML-DSA ve SLH-DSA) ve NIST tarihleri belirledi: klasik algoritmalar 2030'dan sonra kullanımdan kaldırılıyor ve 2035'ten sonra izin verilmiyor.</p>

<p class="mt-4">Geçiş, bir kod tabanını ve ayarlarını okur ve dört soruyu yanıtlar:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Kriptografi dosya ve satır belirtilerek nerede kullanılıyor?</li>
<li>Bunlardan hangisini bir kuantum bilgisayar kırar ve hangisi bugün zaten zayıf?</li>
<li>Sahip olduğunuz dilde ve kütüphanede her kullanımın yerini ne alır?</li>
<li>Değişiklikten sonra kod nasıl görünür?</li>
</ul>

<p class="mt-4">Üç adımda çalışır. Bir tarama her referansı listeler; aynı kod her zaman aynı listeyi verir. Ardından gözden geçirici ajanlar bulguların çevresindeki kodu okur ve bir listenin gösteremeyeceği şeyleri yazar: her anahtarın neyi koruduğu, diğer tarafta kimin olduğu, nelerin artık uymayacağı. Son olarak isteğiniz üzerine dönüştürme ajanları kodu değiştirir. <strong>Siz söylemeden çalışma alanınıza dokunulmaz.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 1: Açın</h2>

<p class="mt-4">Geçiş isteğe bağlı bir yetenektir ve siz açana kadar kapalıdır. Proje listesini açın, şuraya gidin: <strong>API Keys &amp; Usage</strong> ve şu kartı bulun: <strong>Additional capabilities</strong>. Şunu açık konuma getirin: <strong>Post-Quantum Security Migration</strong> Ayar hemen kaydedilir ve hesabınıza aittir.</p>

<p class="mt-4">Bu andan itibaren geçiş iki yerde görünür: bir proje oluştururken bir yol olarak ve her projenin içinde şunun altında: <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Post-Quantum Security Migration açık olan Additional capabilities kartı" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 2: Yeni bir projeyle başlayın</h2>

<p class="mt-4">Bir proje oluşturun. Başlangıç ekranı ne yapmak istediğinizi sorar; şunu seçin: <strong>Migration assessment</strong>. Kart, açtığınız geçişleri adlandırır.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Migration assessment yolunu içeren yeni bir projenin başlangıç ekranı" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ardından kodun nereden geldiğini söyleyin: bir GitHub deposu, bir ZIP dosyası veya kendi sürüm kontrolünüz. GitHub için adresi ve dalı yapıştırın ve düğmeye basın.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="GitHub adresi ve dal içeren kod kaynağı adımı" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sizden başka bir şey gerekmez. Kod içe aktarılır, proje onu okur ve planını oluşturur, ardından geçiş değerlendirmesi varsayılan seçimlerle kendiliğinden başlar. Pencere, tarama bittiğinde açılır ve gözden geçirenler çalışırken dolar.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="İçe aktarmadan sonra kendiliğinden başlayan geçiş değerlendirmesi" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 3: Ya da zaten sahip olduğunuz bir projede başlayın</h2>

<p class="mt-4">Zaten kodu olan bir projede şunu açın: <strong>MCP &amp; Tools</strong> ve şunu seçin: <strong>Migration Assessment</strong> , <strong>Quality</strong> grubunda.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="MCP and Tools'un Quality grubunda Migration Assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">İlk çalıştırmadan önce pencere iki şey sorar. <strong>Policy</strong> , kodun karşısında kontrol edildiği kural kümesidir. Otoriteler birbiriyle aynı fikirde olmadığı için birini seçersiniz:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (varsayılan): ML-KEM-768 ve ML-DSA-65, hibrit anahtar değişimi; AES-128 ve SHA-256 kabul edilebilir kalır.</li>
<li><strong>CNSA 2.0</strong>, Amerika Birleşik Devletleri ulusal güvenlik sistemleri için: yalnızca ML-KEM-1024 ve ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>European profile</strong>: bir post-kuantum algoritması her zaman klasik bir algoritmayla birlikte kullanılır.</li>
</ul>

<p class="mt-4">İkincisi: <strong>verinin ne kadar süre gizli kalması gerektiği</strong>; bu koddan okunamaz. Veri on yıl sonra hâlâ hassassa bugün kaydedilen trafik ana risktir ve anahtar değişimi önce gelir. Bilmiyorsanız varsayılanı bırakın.</p>

<p class="mt-4">Şuna basın: <strong>Start the assessment</strong>. Birkaç dakika sürer ve kodunuzda hiçbir şeyi değiştirmez.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="İki seçeneği ve başlat düğmesini içeren ilk çalıştırmadan önceki pencere" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 4: Sonucu okuyun</h2>

<p class="mt-4">Sol taraf karardır. Sayı 0'dan 100'e hazırlık düzeyidir ve harf nottur; yanlarında tahmini efor ve çalıştırmanın yapıldığı seçimler yer alır. Renkli kutucuklar bulunan her şeyi, hafiften ağıra, nasıl hareket ettiğine göre sıralar:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> standart post-kuantum veya hibrit algoritmalar ve bunlara zaten sahip çalışma zamanları.</li>
<li><strong>Not affected:</strong> simetrik şifreler ve özetler (hash). Envanterin eksiksiz olması için listelenirler ve hazırlığa sayılmazlar.</li>
<li><strong>Tests &amp; docs:</strong> testler, örnekler ve dokümantasyon. Ürün kodundan ayrı tutulur.</li>
<li><strong>Waits:</strong> herkese açık web sertifikaları, standardı bitmemiş protokoller, donanım, üçüncü taraf kod. Bulunur ve listelenir, değiştirilmez.</li>
<li><strong>Settings:</strong> sabit bir eğri listesi, bir TLS sürüm sınırı. Bir satır değişir veya kalkar.</li>
<li><strong>Upgrade:</strong> çalışma zamanının veya kütüphanenin daha yeni bir sürümü zaten post-kuantum desteğine sahip.</li>
<li><strong>Replace:</strong> imzalar ve anahtar anlaşması, standart bir karşılıkla.</li>
<li><strong>Weak today:</strong> eski protokol sürümleri, kırık özetler, kısa anahtarlar, kodla birlikte tutulan anahtarlar. Bunlar, kuantum bilgisayarlara ne olursa olsun önce gelir.</li>
<li><strong>Redesign:</strong> açık anahtarlı şifreleme ve anahtar sarma. Doğrudan yerine geçen bir karşılık yoktur; tasarım değişir.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Solda karar, sağda modüllerle tamamlanmış değerlendirme" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 5: Aynı bulguların üç görünümü</h2>

<p class="mt-4"><strong>Quantum status</strong> bulunanların ne kadarını bir kuantum bilgisayarın kırdığını, ne kadarının bugün zayıf olduğunu ve ne kadarının zaten güvenli olduğunu gösterir.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Quantum status kartı" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> aynı bulguları amaca göre sıralar: bağlantılar, saklanan veri, imzalar, belirteçler, anahtarlar ve sertifikalar, kütüphaneler.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="What it protects kartı" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> onları seçilen politikanın takvimine yerleştirir. Anahtar değişimi ve şifreleme önce gelir, çünkü bugün kaydedilen şey sonradan çözülebilir; imzalar izler; henüz standardı olmayan en sonda yer alır. Bu kartlardaki herhangi bir satıra tıklayın; sağdaki liste yalnızca eşleşen bulguları gösterir.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: bulgular, seçilen politikanın tarihlerine karşı" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 6: Kütüphaneler, plan ve boyutlar</h2>

<p class="mt-4"><strong>Libraries and tools</strong> bulunan her kripto kütüphanesini, çalışma zamanını ve sunucuyu adlandırır ve ona post-kuantum desteğini neyin verdiğini söyler: çoğu zaman bir sürüm numarası.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and tools, her biri neye dönüştüğüyle birlikte" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> işi sıraya koyar: bugün zayıf olanı kaldırın, ayarları yükseltin ve serbest bırakın, anahtar değişimini ve imzaları değiştirin, açık anahtarlı şifrelemeyi yeniden tasarlayın, testleri ve dokümantasyonu birlikte getirin. Son adım olan sertifikalar, donanım ve tedarikçiler kodun dışında karara bağlanır.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="What it protects ve What comes when kartları" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Post-kuantum anahtarlar ve imzalar, yerini aldıklarından çok daha büyüktür. Şu tablo <strong>How much larger keys and signatures become</strong> sayıları verir; böylece veritabanı sütunları, belirteçler ve tamponlar bunlara karşı kontrol edilebilir.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Politika tarihleriyle What comes when kartı" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 7: Modüller ve bulgular</h2>

<p class="mt-4">Sağ taraf kod tabanının modüllerini en zoru önce olmak üzere listeler. Gözden geçirici notlarını okumak için birini açın: modülün kriptografiyle ne yaptığı, kodda dosya ve satırla bulunan riskler ve iş sırası.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Açılmış bir modül: dosya ve satırla riskler ve yapılacaklar" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"> <strong>What was found</strong> sekmesi tam envanterdir. Her kayıt ne olduğunu, neye dönüştüğünü, ne sıklıkla geçtiğini ve nerede olduğunu gösterir. Ada göre arayın, gruba veya modüle göre filtreleyin ya da buraya üç görünümden birinden gelin.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, takvimin tek bir satırına filtrelenmiş" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 8: Kodu değiştirin</h2>

<p class="mt-4">Kararın altında şu düğme vardır: <strong>Convert the code</strong>. Dönüştürme önce birden fazla dosyanın bağlı olduğu şeyleri belirler; örneğin yeni anahtar biçimini ve onu hangi dosyanın tanımladığını. Ardından dosya başına bir ajan değişiklikleri yapar ve son bir geçiş değiştirilen dosyaların hâlâ birbirine uyduğunu kontrol eder.</p>

<p class="mt-4"> <strong>Converted code</strong> sekmesi sonucu gösterir. En üstte tüm proje için alınan kararlar vardır. Solda dosyalar; sağda özgün ve değiştirilmiş sürüm yan yana.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: tüm proje için kararlar, dosyalar ve karşılaştırma" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Özgün ve dönüştürülmüş kod yan yana" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Karşılaştırmanın üstünde her değişiklik gerekçesiyle listelenir ve gözden geçirme notları, neyin bir kişiye bırakıldığını ve nedenini söyler.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Gerekçesiyle her değişiklik ve gözden geçirme notları" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Çalışma alanınız şimdiye kadar değişmedi. Her iki sürümü de ZIP olarak indirebilir veya değiştirilmiş dosyaları çalışma alanına koymak için <strong>Use the converted code</strong> düğmesine basabilirsiniz. <strong>Put the original back</strong> bunu geri alır.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 9: Yanınızda götürün</h2>

<p class="mt-4"> <strong>PDF</strong> düğmesi, başlıktaki tüm değerlendirmeyi rapor olarak verir. Planın altında, <strong>Take the inventory with you</strong> iki dosya sunar: her kayıt için dosya ve satırı içeren, CycloneDX biçiminde bir kriptografi malzeme listesi ve aynı envanterin elektronik tablo hâli.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Libraries and tools tablosu, belirteç ve çalışma zamanı satırları" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kodu başka bir politikaya göre kontrol etmek için onu şunun altında seçin: <strong>Assess again with other choices</strong> ve şuna basın: <strong>Run again</strong>. Önceki değerlendirmeler alttaki listede kalır.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Libraries and tools tablosu, ilk satırlar" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Neleri kapsar ve neleri size bırakır</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Projedeki kaynak kodu ve ayarları okur. Kapalı üçüncü taraf ürünlerin, donanım modüllerinin veya canlı ağ trafiğinin içini görmez.</li>
<li>Herkese açık web sertifikaları şimdilik klasik kalır: hiçbir herkese açık sertifika otoritesi web sunucuları için post-kuantum sertifika vermiyor. Kendi otoritenizin sertifikaları geçebilir.</li>
<li>SAML, WebAuthn, DNSSEC ve Kerberos için bitmiş bir post-kuantum standardı yoktur. Bulunur ve listelenir, değiştirilmez.</li>
<li>Bir dilin veya kütüphanenin yayımlanmış post-kuantum desteği yoksa sonuç bir nottur, değişiklik değildir.</li>
<li>Bir değişim işleminin diğer tarafı projede değilse (bir ortak, başka bir ekip, bir cihaz) kod olduğu gibi kalır ve bir not kimin önce geçmesi gerektiğini söyler.</li>
<li>Değiştirilmiş kodu, canlıya çıkmadan önce herhangi bir değişikliği gözden geçirdiğiniz gibi, gözden geçirme notlarından başlayarak gözden geçirin.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Neler kontrol edilir</h2>

<p class="mt-4">On grupta altmış dört kontrol:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Koddaki açık anahtarlı algoritmalar:</strong> RSA, Diffie-Hellman, eliptik eğriler; eğri ve anahtar boyutu; her kullanımın ne için olduğu.</li>
<li><strong>Simetrik şifreler, özetler, rastgelelik:</strong> zayıf şifreler ve özetler, modlar, anahtarlar için rastgele kaynak.</li>
<li><strong>Zaten mevcut post-kuantum kod:</strong> standart öncesi Kyber ve Dilithium, parametre kümeleri, hibritlerin nasıl oluşturulduğu.</li>
<li><strong>Protokoller ve belirteçler:</strong> TLS sürümleri ve grupları, SSH, VPN, JWT, SAML, e-posta ve dosya şifreleme.</li>
<li><strong>Ayarlar, altyapı, bağımlılıklar:</strong> web sunucuları, veritabanları, posta sunucuları, bulut anahtarları, kapsayıcılar, kütüphane sürümleri.</li>
<li><strong>Depodaki anahtarlar ve sertifikalar:</strong> anahtar dosyaları, anahtar komutları, koda yazılmış anahtarlar, anahtar sarma.</li>
<li><strong>Maruz kalma ve öncelik:</strong> şimdi-kaydedilip-sonra-çözülür, sonra-taklit-edilir, seçilen politikanın tarihleri.</li>
<li><strong>Değişikliğin neyi bozacağı:</strong> alan ve tampon boyutları, çerezlerdeki belirteçler, saklanan veri, diğer taraflar, donanım.</li>
<li><strong>Yeniden değiştirebilme yeteneği:</strong> algoritma adlarının tek bir yerde olması, veriyle birlikte saklanan bir algoritma işareti.</li>
<li><strong>Yolda karşılaşılan eski zayıflıklar:</strong> kısa anahtarlar, eski TLS, SHA-1, imzasız belirteçler.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Kodunuzu kontrol etmeye hazır mısınız?</strong> Şurada ücretsiz başlayın: <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, şunu açın: <strong>Post-Quantum Security Migration</strong>, ve ilk değerlendirmenizi çalıştırın.</p>
</section>
