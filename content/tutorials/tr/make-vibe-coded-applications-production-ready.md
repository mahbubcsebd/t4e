---
title: "Nasıl Yapılır: Vibe Coding ile Geliştirilen Uygulamaları Üretime Hazır Hale Getirme"
date: '2026-10-15'
seoTitle: "Vibe Coding Uygulamasını Üretime Hazırlama (Kontrol Listesi)"
description: "Yapay zekâ ile geliştirilen bir uygulamayı güvenlik, yapılandırma, güvenilirlik, veri ve dağıtım açısından denetleyin ve eksik olanları yayından önce düzeltin."
category: "Geliştirme"
readTime: "6 dk okuma"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Nedenini zaten biliyor musunuz? Adım adım talimatlara geçin &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Vibe coding uygulamaları neden kurumsal kullanıma hazır değil</h2>

<p>Lovable ve Emergent gibi yapay zekâ uygulama oluşturucuları bir fikri saatler içinde çalışan bir uygulamaya dönüştürebilir. Bu hız, şunun geliştirilmesinden gelir: <strong>mutlu senaryo</strong>: her kullanıcının uygun davrandığı, her servisin yanıt verdiği ve trafiğin düşük kaldığı akış. Kurumsal uygulamaların kötüye kullanıma, başarısız bağımlılıklara ve trafik artışlarına dayanması ve onları devralan mühendisler tarafından sürdürülebilir kalması gerekir.</p>

<p class="mt-4">Bir demoyu hızla çalıştırmak için vibe coding uygulamaları çoğunlukla kurumsal bir sisteme ait olmayan kestirmeler kullanır:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Ön yüz doğrudan veritabanıyla konuşur.</strong> Tarayıcı verileri doğrudan okur ve yazar; yalnızca veritabanı satır düzeyi kurallarıyla korunur. İş mantığını uygulayacak, izinleri kontrol edecek veya girdiyi doğrulayacak bir sunucu katmanı yoktur.</li>
<li><strong>Güven tarayıcıda yaşar.</strong> Kimlik, roller veya fiyatlar istemci tarafından sağlanır; dolayısıyla bir kullanıcı bunları değiştirebilir.</li>
<li><strong>Gizli anahtarlar ve ayarlar koda gömülüdür.</strong> API anahtarları kodda durur ve yapılandırma ortama göre ayrılmamıştır.</li>
<li><strong>Hatalar ele alınmaz.</strong> Yeniden deneme, yedek çözüm veya kullanıcı dostu hata yoktur ve yığın izleri kullanıcılara sızar.</li>
<li><strong>Kimse neler olduğunu göremez.</strong> Yapılandırılmış günlük, hata izleme veya metrik yoktur.</li>
<li><strong>Tek kullanıcı için geliştirilmiştir.</strong> Bellek içi durum uygulama birden fazla sunucuda çalıştığında bozulur ve listeler sayfalanmamıştır.</li>
<li><strong>Üretime giden bir yol yoktur.</strong> Sürümlenmiş veritabanı migrasyonları, CI hattı, yedekler, testler veya çalıştırma kılavuzu yoktur.</li>
</ul>

<p class="mt-4">Oluşturucuların kendi yayın öncesi taramaları yardımcı olur ancak yalnızca tek bir platformun güvenlik ayarlarını kontrol eder. Daha geniş kurumsal gereksinimleri kapsamazlar: yapılandırma, güvenilirlik, veri, gözlemlenebilirlik, performans, dağıtım, test ve gizlilik.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> bu açığı kapatır. Lovable'dan, Emergent'ten, bir kodlama ajanından veya geleneksel bir ekipten gelen herhangi bir kod tabanını üretim hazırlığı kontrol listesine göre denetler. Bir puan, her bulgu için belirtilen kanıt ve herhangi bir şey değişmeden önce onayladığınız düzeltmeler alırsınız.</p>

<p class="mt-4">Daha fazla okuma: <a href="/tr/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Prototipten Üretime</a> yazısı ve <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening belgeleri</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Production Hardening Neleri Kontrol Eder</h2>

<p>İnceleme dokuz sütunu kapsar. Her birinin kendi gözden geçirici ajanı ve bir kontrol kümesi vardır.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Sütun</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Kontroller</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Vibe coding uygulamalarındaki tipik eksiklikler</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Güvenlik</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Aşırı izin veren satır düzeyi güvenlik, sunucu tarafı yetkilendirme olmaması, zayıf oturumlar, açığa çıkan gizli anahtarlar, hız sınırlaması veya güvenlik başlıklarının olmaması</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Veri ve Veritabanı</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Sürümlenmiş migrasyonların olmaması, sınırsız bağlantılar, eksik kısıtlamalar ve dizinler, yedeklerin olmaması</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Gözlemlenebilirlik</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Yapılandırılmış günlük kaydı, korelasyon kimlikleri, hata izleme veya metriklerin olmaması</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Güvenilirlik ve Hata Yönetimi</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Ele alınmayan istisnalar, sızdırılan yığın izleri, bir bağımlılık başarısız olduğunda yedek çözümün olmaması</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Performans ve Ölçeklenebilirlik</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Örnekler arasında bozulan bellek içi durum, sayfalanmamış listeler, N+1 sorguları, istek içinde yürütülen yavaş işler</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Derleme, Dağıtım ve Operasyon</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Sabitlenmemiş çalışma zamanları, CI hattının olmaması, gizli anahtarları içine gömülmüş root olarak çalışan kapsayıcılar, çalıştırma kılavuzunun olmaması</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Yapılandırma ve Ortam</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Koda gömülmüş parametreler, doğrulanmamış ortam değişkenleri, yapılandırma kayması</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Test ve Kalite</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Otomatik test kapsamının az olması ya da hiç olmaması</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Gizlilik ve Uyumluluk</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">En aza indirilmemiş veya şifrelenmemiş kişisel veriler, silme yolunun olmaması, hassas eylemler için denetim izinin olmaması</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Her sütunun kendi kontrol listesi vardır; bir kimlik, kontrolün neyi gerektirdiği ve varsayılan bir önem derecesi içerir. En büyük sütun Güvenliktir:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Güvenlik sütunu kontrol listesi (SEC-01 – SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Dokuz sütunun tamamının kontrol listeleri <strong>Full checklist</strong> sekmesindedir.</p>

<p class="mt-4">Her kontrol, gerekçesi ve dayandığı dosya ve satır aralıklarıyla birlikte dört sonuçtan birini alır:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> kontrol karşılanıyor.</li>
<li><strong>Warning:</strong> bir önem derecesiyle kısmi eksiklik.</li>
<li><strong>Failed:</strong> bir önem derecesiyle açık eksiklik.</li>
<li><strong>Not applicable:</strong> kontrol teknoloji yığınınız için geçerli değil; örneğin istemciye açık veritabanı olmadığında satır düzeyi güvenlik.</li>
</ul>

<p class="mt-6"> <strong>Üretim Hazırlık Puanı</strong> uygulanabilir kontrollerden geçenlerin oranıdır; uyarılar yarım sayılır ve puan A'dan E'ye derecelendirilir:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Önem derecesi puanı değiştirmez. Nelerin hangi sırayla düzeltileceğini belirler.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Üretim hazırlığı derecelendirme ölçeği (A–E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Blogdan örnek:</strong> Lovable ile geliştirilmiş bir React mesajlaşma uygulaması olan <strong>Natter</strong> (86 dosya), altı dakikadan kısa sürede incelendi ve <strong>57 puan, D notu</strong>aldı. En acil bulgu, kullanıcı kimliğinin tamamen tarayıcı tarafından sağlanmasıydı; bu nedenle herhangi bir kullanıcı bir başkasının kimliğine bürünebilirdi. Uygulamanın veritabanı olmadığı için satır düzeyi güvenliğe odaklanan bir tarama hiçbir şey bulamazdı.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Natter için Production Hardening incelemesi" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Adım adım</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Adım 1: Bir sağlamlaştırma projesi başlatın</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Think4Ever onboarding ekranında (<em>"What do you need to understand or change?"</em>), şunu seçin: <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Onboarding ekranında Production hardening'i seçin" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Kod tabanını üç yoldan biriyle getirin:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> kaynak kontrol hesabı bağlamadan yerel bir proje kullanın</li>
<li><strong>Public GitHub URL:</strong> herkese açık bir depo bağlantısı yapıştırın ve dalı seçin</li>
<li><strong>Connect a repository:</strong> bir GitHub, GitLab, Bitbucket, Git veya SVN deposunu kimlik bilgileriyle yetkilendirin</li>
</ul>
<p class="mt-2">Bir Lovable veya Emergent uygulaması için, senkronize olduğu GitHub deposunu bağlayın ya da kodu ZIP olarak dışa aktarın.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Sağlamlaştırılacak kod tabanını getirin" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Adım 2: Think4Ever'ın sistemi haritalamasına izin verin</h3>

<p>Think4Ever teknoloji yığınını algılar ve projenin kavramını oluşturur: iş akışları (her adım için rol, ekran ve veriyle), roller ve izinler ve veri nesneleri. Kontroller bu haritaya göre derecelendirilir; böylece inceleme yalnızca kodun nasıl göründüğünü değil, uygulamanın ne yapması gerektiğini de anlar. İnceleme, harita bitene kadar bekler.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Kod tabanınızdan kavramınız oluşturuluyor" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Adım 3: İncelemeyi çalıştırın</h3>

<p>Sütun başına bir gözden geçirici ajan kontrollerini yürütür. Her ajan kavram özetini, dosya ağacını ve bağımlılık manifestoları, Dockerfile, CI yapılandırması, README ve giriş noktaları gibi temel dosyaları okur ve daha fazla kaynak dosya isteyebilir. İlerleme canlı güncellenir ve çalışırken pencereyi kapatabilirsiniz.</p>

<p class="mt-4">İnceleme, <strong>kaynak kodun statik okunmasıdır</strong>. Uygulamanızı derlemez, çalıştırmaz veya test etmez. Gözden geçirenler yalnızca değişken adlarını görür; <code>.env</code> dosyalarındaki değerler onlardan gizlenir.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Kod tabanınız üretim için inceleniyor" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Adım 4: Raporu okuyun</h3>

<p>Rapor başlığı puanı ve notu, her durumdaki kontrol sayısını, en acil sorunların sade dilde özetini, algılanan teknoloji yığınını, taranan dosya sayısını ve kullanılan modeli gösterir. Başarısız, uyarı, geçen veya uygulanamaz kontrolleri göstermek için şunu kullanın: <strong>Report Filters</strong> . Her sonuç, dayandığı dosya ve satırları belirtir.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Üretim hazırlığı puanı ve bulgu özeti" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Raporu ekibiniz veya denetçileriniz için dışa aktarmak için şunu kullanın: <strong>PDF</strong> . Geçmiş çalıştırmalar inceleme geçmişinde kalır.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Tam inceleme raporu ve Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Adım 5: Bulguları düzeltin</h3>

<p>Şuna tıklayın: <strong>Fix findings</strong> (başarısız her kontrolü ve kritik ile yüksek önem dereceli uyarıları, her seferinde en fazla 12 olmak üzere düzeltir) ya da tek bir bulgu için <strong>Fix this check</strong> seçeneğine tıklayın. Ardından işi kimin yapacağını seçin:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Fix findings'e tıklayın" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Bulguları nasıl düzelteceğinizi seçin" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Think4Ever geliştirici ajanı</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Kendi kodlama ajanınız</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Nasıl</td>
<td class="p-3 border border-gray-200">Think4Ever içinde DEV modunda çalışır</td>
<td class="p-3 border border-gray-200">Düzeltme isteğini Claude Code, Cursor veya Codex'e kopyalayın</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kontrol</td>
<td class="p-3 border border-gray-200">Oluşturacağı, değiştireceği veya sileceği her dosyayı ve her değişikliğin hangi kontrolleri düzelttiğini listeleyen bir plan gösterir. Şuna tıklayana kadar hiçbir şey değişmez: <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Aracınız yerel kopyanızı kendi onay kuralları altında düzenler</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Maliyet</td>
<td class="p-3 border border-gray-200">Think4Ever kredilerini kullanır</td>
<td class="p-3 border border-gray-200">Kendi aboneliğinizi kullanır, Think4Ever kredisi yok</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Sonucu kaydetme</td>
<td class="p-3 border border-gray-200">Çalışma alanı dosyalarına yazar. Şuradan işleyin ve gönderin: <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">İncelemeyi yeniden çalıştırmadan önce düzeltilmiş kodu Think4Ever'a yeniden içe aktarın</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Planlanan değişiklikleri gözden geçirin ve Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Harici araçlar için düzeltme isteği; bulguları, kanıtları, önerileri ve tam sonuçları ve derecelendirme kurallarını getiren Think MCP çağrılarını içerir.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Adım 6: Her sürümden önce yeniden çalıştırın</h3>

<p>Şuna tıklayın: <strong>Run again</strong> düğmesini her düzeltme turundan sonra ve her sürümden önce kullanın. Yeni çalıştırma düzeltmelerinizi kontrol eder ve gerilemeleri yakalar; örneğin geri sızan bir gizli anahtar veya kaldırılmış bir yetkilendirme kontrolü. Çalıştırmaları ayrıca REST API'den (<code>POST /v1/projects/{id}/hardening/run</code>) veya MCP üzerinden, örneğin bir CI hattından başlatabilirsiniz.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Üretime önerilen yol</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Oluşturucunuzun kendi güvenlik taramasını çalıştırın; örneğin Lovable'ın yayın öncesi kontrolleri.</li>
<li>Uygulamayı Think4Ever ile dokuz sütunun tamamında sağlamlaştırın.</li>
<li>Her sürümden önce Think4Ever incelemesini yeniden çalıştırın.</li>
<li>Büyük sürümlerden önce bir sızma testi çalıştırın.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">SSS</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bu, oluşturucumun yerleşik taramasının yerini alır mı?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Kullanmaya devam edin. Production Hardening yalnızca güvenliği değil, dokuz sütunun tamamını kapsar ve herhangi bir kaynaktan gelen kodla çalışır.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Rapor bir SOC 2 sertifikasyonu mu?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Neyin kontrol edildiğinin ve bulunduğunun kanıtıdır; SOC 2 ve GDPR incelemelerine yardımcı olur ancak bağımsız bir denetçinin beyanı değildir.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bir sızma testinin yerini alır mı?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Uygulamayı çalıştırmadan kaynak kodu okur. Büyük sürümlerden önce bir sızma testi çalıştırın.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Koduma ne olur?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>İnceleme yalnızca Think4Ever çalışma alanınıza içe aktarılan kopyayı okur. Bilgisayarınıza veya özgün deponuza asla bağlanmaz. Gözden geçirenler bir özet, dosya ağacı ve sınırlı sayıda dosya görür; <code>.env</code> değerleri gizlenir. 400 KB'ı aşan dosyalar asla okunmaz.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Her şeyi Think4Ever içinde mi düzeltmem gerekir?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Bulguları Claude Code'a, Cursor'a veya Codex'e gönderip kendi ortamınızda Think4Ever kredisi kullanmadan düzeltebilirsiniz. Aracınızı bağlamak için <a href="/tr/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Nasıl Yapılır: Think'te Tasarlayın, Claude'da Kodlayın</a> kılavuzuna bakın.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Düzelttikten sonra puan yükselir mi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>İncelemeyi yeniden çalıştırın. Her çalıştırma kendi puanı ve kararlarıyla saklanır; böylece ilerlemeyi izleyebilir ve gerilemeleri fark edebilirsiniz.</p>
</div>
</details>
</div>
</section>

</div>
