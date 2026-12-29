---
title: 'Emergent uygulamanızı Think4Ever''a taşıyın ve Production Hardening raporu alın'
seoTitle: 'Emergent''dan Think4Ever''a: Production Hardening'
date: '2026-12-17'
description: 'Emergent uygulamanızın kodunu dışa aktarın, Think4Ever''a aktarın ve puan, dayanaklı bulgular ve düzeltmeler içeren Production Hardening raporu alın.'
author: 'Sunil'
category: "Taşıma"
readTime: "6 dk okuma"
hideThumbnail: true
---

<section>
<p class="mt-4">Kodunuzu bir kez dışa aktarın, bir kez içe aktarın ve dokuz inceleme ajanının denetlemesine bırakın. Bir hazırlık puanı, her kontrol için bir karar ve her bulgunun arkasındaki dosyaları alırsınız.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Örnek bir rapordan üretime hazırlık özeti: puan 33, not E; 14 başarısız, 20 uyarı, 2 başarılı ve 3 uygulanamaz" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Başlamadan önce</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ücretli planda bir Emergent projesi. Ücretsiz planda Emergent dosyaları gösterir ancak size teslim etmez.</li>
<li>Bir GitHub hesabı</li>
<li>Bir Think4Ever hesabı. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com adresinde kaydolun</a>. Ücretsiz plan Think Free'de platform ücreti yoktur; 500 kredi ve kendi yapay zekâ anahtarınızla kullanılan bir proje içerir.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Neler taşınır</h2>

<p class="mt-4">Yalnızca kodunuz: React web bölümü ve Python sunucusu. Rapor için MongoDB veritabanı kurmanız gerekmez.</p>
<p class="mt-4">Kayıtlar, yüklenen dosyalar, Emergent'in yapay zekâ anahtarı ve Emergent'in giriş sayfası Emergent'te kalır.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">1. Adım: Kodu Emergent platformundan çıkarın</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Emergent'te projenizi açın.</li>
<li>Mesaj kutusunun sol altındaki <strong>+</strong> düğmesine basın ve <strong>Save to GitHub</strong> seçeneğini seçin.</li>
<li>Emergent'in GitHub hesabınızı kullanmasına izin verin, bir depo seçin veya oluşturun ve <strong>Save</strong> düğmesine basın. Sorulursa dalı not edin.</li>
<li>Depoyu GitHub'da açın. <strong>Herkese açıksa</strong> adresini kopyalayın. <strong>Özelse</strong> <strong>Code → Download ZIP</strong> seçeneğini seçin.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Save to GitHub işaretli Emergent mesaj kutusu artı menüsü" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub, mesaj kutusunun + menüsündedir.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">2. Adım: Kodu Think4Ever'a getirin</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Think4Ever'da yeni bir proje oluşturun. İlk ekranda <strong>Production hardening</strong> kartını bulun ve <strong>Harden a project</strong> seçeneğini seçin.</li>
<li>Kodun nereden geleceğini seçin:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li>Herkese açık depo için <strong>Public GitHub URL</strong>. Adresi yapıştırın ve kaydettiğiniz dalı seçin.</li>
<li>Özel depo için <strong>Upload a ZIP</strong>. 1. Adımdaki ZIP dosyasını seçin.</li>
</ul>
</li>
<li><strong>Import</strong> düğmesine basın.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Production hardening kartı işaretli Think4Ever ilk ekranı" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Analyze existing code değil, Production hardening seçin.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Sağlamlaştırılacak kod tabanının seçimi; Upload a ZIP ve Public GitHub URL işaretli" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIP dosyasını veya herkese açık GitHub adresini seçin.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Projenin ZIP olarak yüklenmesi; dosya seçili ve Import düğmesi işaretli" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">ZIP ile: dosyayı seçin, ardından Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">3. Adım: İncelemenin çalışmasını bekleyin</h2>

<p class="mt-4">İnceleme içe aktarmadan sonra kendiliğinden başlar. Think4Ever önce uygulamanızın haritasını çıkarır: teknolojisi (React, Python ve MongoDB), iş akışları, roller, izinler ve veri nesneleri.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Mesaj: konsept kod tabanınızdan oluşturuluyor, ardından Production Hardening incelemesi başlıyor" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ardından dokuz inceleme ajanı, her alan için bir tane olmak üzere kontrol listesini işler: güvenlik, yapılandırma ve ortam, güvenilirlik ve hata yönetimi, veri ve veritabanı, gözlemlenebilirlik, performans ve ölçeklenebilirlik, derleme, dağıtım ve işletim, test ve kalite, gizlilik ve uyumluluk.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Yüzde 44&#x27;te süren inceleme; biten alanlar işaretli, sonuçlar listede görünüyor" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Kontroller her alan bittikçe görünür. Pencereyi kapatabilirsiniz, inceleme sürer.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>.env değerleriniz incelemeye dahil edilmez.</strong> İnceleyiciler yalnızca değişken adlarını görür. Deponun tamamı modele asla gönderilmez.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">4. Adım: Raporunuzu okuyun</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Üstteki özetle başlayın. Puanınızı ve notunuzu, duruma göre kontrol sayılarını ve en acil sorunları gösterir.</li>
<li>Listenin üstündeki filtreleri kullanın. Önce <strong>Failed</strong>, sonra <strong>Warnings</strong> filtresini açın.</li>
<li>Bulguyu, ilgili dosya ve satırları ve önerilen düzeltmeyi görmek için bir kontrolü açın.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Başarısız, uyarı, başarılı ve uygulanamaz filtreli rapor listesi; güvenlik kontrolleri görünüyor" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Başka bir uygulamaya ait örnek raporun kontrol listesi, üstte filtrelerle.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Her durumun anlamı</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (başarılı)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Kod, kontrolün karşılandığını gösteriyor.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (uyarı)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Kısmen karşılanmış, önem derecesiyle.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (başarısız)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Karşılanmamış, önem derecesiyle.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (uygulanamaz)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Uygulamanıza uymuyor. Puana dahil edilmez.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Her notun anlamı</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Not</th><th class="py-3 px-4 font-semibold text-gray-900">Puan</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 ve üzeri</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75–89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60–74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40–59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">40'ın altı</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Puan nasıl hesaplanır</h3>

<p class="mt-4">Başarılı bir kontrol bir, uyarı yarım, başarısız kontrol sıfır sayılır. Puan, bu toplamın değerlendirilen tüm kontrollere yüzdesidir.</p>

<p class="mt-4">Örnek raporda 2 başarılı, 20 uyarı ve 14 başarısız var: (2 + 10) ÷ 36 = <strong>33</strong>. Önem derecesi puanı değiştirmez. Neyi önce düzelteceğinize karar vermek için kullanın.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bir Emergent uygulamasında dikkatle bakılması gerekenler</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Veritabanı erişimi:</strong> kodun MongoDB bağlantı dizesini veya parolasını nasıl işlediğine dair bulguları acil sayın.</li>
<li><strong>Giriş:</strong> uygulamanız Emergent'in giriş sayfasını kullanıyorsa kendinizinkini planlayın. Güvenlik bulguları sayfaların ve verilerin korunup korunmadığını gösterir.</li>
<li><strong>Yüklemeler ve zamanlanmış işler:</strong> buradaki güvenilirlik ve veri bulguları genellikle dosya depolama eklemek veya işi başka yere taşımak anlamına gelir.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">5. Adım: Bulguları düzeltin</h2>

<p class="mt-4">Açık kontrolün içindeki <strong>Fix this check</strong> ile tek bir bulguyu düzeltin. Veya tüm başarısız kontrolleri ve kritik ile yüksek uyarıları göndermek için raporun altındaki <strong>Fix findings</strong> düğmesine basın; tek seferde en fazla 12.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Bulgu, kanıt, öneri ve işaretli Fix this check düğmesiyle açık bir kontrol" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Açık bir kontrol: bulgu, kanıt, öneri ve Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Düzeltilmeye hazır bulgu sayısı ve işaretli Fix findings düğmesiyle raporun alt çubuğu" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings en önemlileri birlikte gönderir.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kimin düzelteceğini seçin</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Think4Ever Ajanları (DEV modu)</th><th class="py-3 px-4 font-semibold text-gray-900">MCP üzerinden kendi kodlama aracınız</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Sizin yapacağınız</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Planlanan değişiklikleri okuyun, ardından <strong>Confirm &amp; Apply</strong> veya <strong>Reject</strong> düğmesine basın.</td>
<td class="py-3 px-4 text-gray-800 align-top">Düzeltme isteğini Claude Code, Cursor, Codex veya başka bir MCP aracına kopyalayın.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Kodun değiştiği yer</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever çalışma alanınız</td>
<td class="py-3 px-4 text-gray-800 align-top">Yerel kopyanız</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Maliyet</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Think4Ever kredisi</td>
<td class="py-3 px-4 text-gray-800 align-top">Kendi aboneliğiniz, kredi yok</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Sonraki incelemeden önce</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Yapılacak bir şey yok</td>
<td class="py-3 px-4 text-gray-800 align-top">Değişen kodu yeniden içe aktarın, yoksa inceleme eski kodu puanlar.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Nasıl düzeltmek istersiniz: Claude Code, Cursor, Codex veya DEV modunda Think4Ever Ajanları" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Kendi aracınızı veya Think4Ever Ajanlarını seçin.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Dosya dosya listelenen planlanan değişiklikler; Reject ve Confirm and Apply düğmeleriyle" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Plan her dosyayı listeler. Onaylamadan hiçbir şey değişmez.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Düzeltmeler Emergent'te kendiliğinden görünmez.</strong> Ajanlar sizin yerinize commit yapmaz. Kaydetmek için <strong>Version Control</strong> penceresinden commit ve push yapın. Emergent'te de geliştirmeye devam ediyorsanız, Save to GitHub'ı tekrar kullanmadan önce orada GitHub'dan en son sürümü çekin; böylece iki kopya çakışmaz.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">6. Adım: Yeniden çalıştırın ve raporu dışa aktarın</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li><strong>Run again</strong> düğmesine basın. Yeni inceleme düzeltmelerin işe yarayıp yaramadığını gösterir.</li>
<li>Yeni puanı geçmişteki önceki çalıştırmalarla karşılaştırın.</li>
<li>Sonuçtan memnun kalana kadar 5. ve 6. Adımları tekrarlayın.</li>
<li>Raporu dışa aktarıp paylaşmak için <strong>PDF</strong> düğmesine basın.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Run again&#x27;i gösteren ok ve işaretli PDF düğmesiyle raporun üst kısmı" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again ve PDF raporun sağ üstündedir.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 7: Uygulamayı yayınlayın</h2>

<p class="mt-4">Uygulamanız henüz çevrimiçi değil. <strong>Publish App</strong> penceresini açın (Dev Mode'da <strong>Run</strong> menüsünde; Design Mode'da <strong>MCP &amp; Tools</strong> altında), bir adres seçin ve <strong>Publish</strong> düğmesine basın. Bir ila iki dakika sürer ve uygulama HTTPS ile çalışır. Uygulamanız Supabase kullanıyorsa aynı pencerede bağlayın. Sakladığınız her proje ayda 90 kredi kullanır; Think Free bir projeyi ücretsiz içerir.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bilmekte fayda var</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>İnceleme yalnızca kodu okur.</strong> Uygulamanızı derlemez, çalıştırmaz veya test etmez ve veritabanı ayarlarınızı göremez. 400 KB üzerindeki dosyalar okunmaz.</li>
<li><strong>Bu bir SOC 2 sertifikası değildir.</strong> Nelerin kontrol edildiğine dair kanıttır. SEC-03, SEC-09, PRIV-01 ve PRIV-02, SOC 2 ve GDPR incelemelerinin baktığı kontrolleri kapsar.</li>
<li><strong>Güvenlik taramasının veya sızma testinin yerini tutmaz.</strong> Bunları raporla birlikte kullanın.</li>
<li><strong>Otomatikleştirebilirsiniz.</strong> <code>agents:submit</code> kapsamlı bir token ile <code>POST /v1/projects/{id}/hardening/run</code> çağrısı yapın. Sonuçları okumak için <code>projects:read</code> gerekir.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sorular</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bir inceleme ne kadar sürer?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kodunuza bağlı. Örnek rapor 86 dosya için 3 dakika 45 saniye sürdü.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ne sıklıkla çalıştırmalıyım?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Her düzeltme turundan sonra ve her sürümden önce.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bunu Emergent'in ücretsiz planında yapabilir miyim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Save to GitHub ücretli bir Emergent planı gerektirir.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kayıtlarım ve yüklemelerim taşınır mı?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Yalnızca kod içe aktarılır.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Think4Ever'ın Emergent ile bağlantısı var mı?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Okumaya devam edin</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Production Hardening belgeleri</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Projenize ortak geliştirici ve iş ortağı nasıl eklenir</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Think4Ever'da niyetten yola çıkarak uygulama nasıl geliştirilir</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Think4Ever'ı diğer yapay zekâ uygulama oluşturucularıyla karşılaştırın</a></li>
</ul>

</section>
