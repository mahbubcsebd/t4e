---
title: "Bağlam Niyet Değildir: Yapay Zekâ ile Geliştirilen Yazılım için Bir Kayıt Sistemi Olarak Canlı Plan"
seoTitle: "Bağlam Niyet Değildir: Yapay Zekâ Yazılımı için Canlı Plan"
description: "Canlı, onaylı bir planın yapay zekâ kodlama ajanlarını nasıl tamamladığı ve neden kod aramasından ve otomatik depo wiki'lerinden farklı olduğu: canlı dokümantasyon."
seoDescription: "Canlı ve onaylı bir plan yapay zekâ kodlama ajanlarını nasıl tamamlar, kod aramasından ve otomatik depo wiki'lerinden neden farklıdır?"
date: "20 Ekim 2026"
readTime: "8 dk okuma"
category: "Mimari"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bağlam Niyet Değildir: Yapay Zekâ ile Geliştirilen Yazılım için Bir Kayıt Sistemi Olarak Canlı Plan</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Canlı, onaylanmış bir planın yapay zekâ kodlama ajanlarını nasıl tamamladığı ve neden kod aramasından ve otomatik oluşturulan depo wiki'lerinden farklı bir kategori olduğu. Onu, yapay zekâ ile geliştirilen yazılımın canlı dokümantasyonu olarak düşünün</p>

<p>Yapay zekâ kodu ucuzlattı. Doğru yapmadı.</p>

<p class="mt-4">Bir geliştirici artık Claude Code veya Cursor'dan sipariş ekranına bir indirim özelliği isteyebilir ve tek oturumda çalışan bir uç nokta, bir arayüz ve testler elde edebilir. Zor kısım yer değiştirdi. Soru artık &ldquo;bunu yazabilir miyiz?&rdquo; değil; &ldquo;geliştirmeyi kararlaştırdığımız şey bu mu, sistemin geri kalanına uyuyor mu ve yayınlamanın güvenli olduğunu kanıtlayabilir miyiz?&rdquo; sorusudur. Kodlama ajanları oturumlarında ne varsa ona göre çalışır. İnsanlar ise her biri sistemin kendi dilimini görür. Hiçbirinin, sistemin ne olması gerektiğine dair ortak, onaylanmış bir kaydı yoktur.</p>

<p class="mt-4">Think4Ever'ın <strong>Canlı Plan</strong>olarak adlandırdığı kayıt işte budur. Bu yazı içinde neler olduğunu, bir teslimat ekibindeki her personanın onunla ne yaptığını, ekiplerin zaten kullandığı kodlama ajanlarına nasıl bağlandığını ve üçü de bir kod tabanı hakkındaki sorulara yanıt verebilse bile neden Sourcegraph ve DeepWiki gibi kod zekâsı araçlarından farklı bir kategori olduğunu açıklıyor.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Canlı Plan nedir</h2>
<p>Her Think4Ever projesi, ister bir cümlelik iş niyetinden (<strong>Design from intent</strong>) ister mevcut bir depodan (<strong>Analyze existing code</strong>) başlasın, birbirine bağlı ve gözden geçirilebilir aynı yapı kümesini üretir. Beş ailede on üç yapı vardır:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Aile</th>
<th class="px-6 py-3 border border-gray-200">Yapılar</th>
<th class="px-6 py-3 border border-gray-200">Yanıtladığı soru</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Niyet</td>
<td class="px-6 py-4 border border-gray-200">Gereksinimler, Kavram haritası, İşlevsel mimari</td>
<td class="px-6 py-4 border border-gray-200">Ne geliştiriyoruz ve kimin için?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Davranış</td>
<td class="px-6 py-4 border border-gray-200">İş akışları, İş kuralları, Roller ve izinler</td>
<td class="px-6 py-4 border border-gray-200">Nasıl çalışmalı ve hangi şey her zaman doğru olmalı?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Yapı</td>
<td class="px-6 py-4 border border-gray-200">Veri nesneleri, Entegrasyon haritaları ve API'ler, Teknik mimari ve diyagramlar</td>
<td class="px-6 py-4 border border-gray-200">Neden oluşuyor ve veri nereye gidiyor?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Deneyim</td>
<td class="px-6 py-4 border border-gray-200">Arayüz tasarımları</td>
<td class="px-6 py-4 border border-gray-200">İnsanlar ne görecek?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Teslimat ve güvence</td>
<td class="px-6 py-4 border border-gray-200">Gereksinim belgeleri, Yol haritası ve geliştirme planı, Üretim hazırlık raporu</td>
<td class="px-6 py-4 border border-gray-200">Ne, hangi sırayla yayınlıyoruz ve hazır mı?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Üç özellik onu dokümantasyondan fazlası yapar:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Yalnızca üretilmez, onaylanır.</strong> Gereksinimleri ThinkBrain, hedefinizden ve yanıtlarınızdan üretir; ardından insanlar gözden geçirir, ayıklar ve onaylar. İş kuralları düz bir dille ve kısa bir ifade olarak, bir tür, bir önem derecesi ve ihlal durumundaki davranışla birlikte yazılır. &ldquo;Kullanıcı adı benzersiz iş anahtarıdır&rdquo; gibi bir kural şu ifadeyi taşır: <code>!exists(user, user.username)</code>; kayıt ve profil akışlarına bağlanır ve ihlal edildiğinde 400 reddi belirtir. Bu, bir iş sahibinin imzalayabileceği ve bir test uzmanının yürütebileceği bir şeydir.</li>
<li><strong>Birbirine bağlıdır.</strong> Kavram blokları ekranlara, akışlara, veri nesnelerine ve kurallara bağlanır. Bir bloğu değiştirdiğinizde, henüz hiçbir şey kodlanmadan hangi akışlara, kurallara ve nesnelere dokunduğunu görebilirsiniz.</li>
<li><strong>Her iki yönde de canlıdır.</strong> Koddan başlamak, hiç planı olmayan sistemler için planı geri kazandırır. Niyetten başlamak planı koddan önce üretir. Her iki durumda da, dışarıdan yapılan kod değişikliklerinden sonra yeniden tarama planı tekrar senkronize eder ve gereksinim belgeleri tek bir Rebuild ile güncel durumdan yeniden üretilir.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Concept Ready özeti: bir paragraflık niyet, yapay zekâ destekli bir emeklilik planlayıcısı için 75 plan öğesi üretti" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Concept Ready özeti: bir paragraflık niyet, yapay zekâ destekli bir emeklilik planlayıcısı için 75 plan öğesi üretti.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tek plan, altı persona</h2>
<p>Aynı yapılar birbirinden çok farklı insanlara hizmet eder. Değişen şey, ilk tıklamadır.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Geliştiriciler: &ldquo;Ürününüzü her ajana yeniden anlatmayı bırakın.&rdquo;</h3>
<p>Geliştiricinin derdi, her ajan oturumunun ilk yirmi dakikasıdır: veri modelini, kuralları ve ekranları yeniden anlatmak, ardından ajan bir şema uydurduğunda veya bir çağırıcıyı bozduğunda onu yakalamak. Plan MCP üzerinden bağlandığında ajan; kavramı, veri nesnelerini, kuralları ve planlanan arayüzü tahmin etmek yerine çeker. Devralınan bir depoda geliştirici, kodu okumadan önce blok özetlerini ve iş akışlarını okur.</p>
<p class="mt-2 text-sm text-gray-500"><strong>İlk açtığı:</strong> Kavram haritası ve özetler, Veri nesneleri, İş kuralları, Arayüz tasarımları. <strong>Sonuç:</strong> zaten kullandıkları düzenleyicide daha az yeniden istem ve yeniden iş, şema uydurmayı bırakan ajanlar ve daha hızlı onboarding.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Mimarlar ve teknik liderler: &ldquo;Mimariniz, her ajanda uygulatılır.&rdquo;</h3>
<p>On ajan paralel kod yazarken mimari oturum oturum sapar ve bir kez çizilen diyagramlar bir sonraki sprintte eskir. Plan; ERD'yi, API sözleşmelerini, entegrasyon haritasını ve adlandırılmış kuralları her ajanın okuduğu doğruluk kaynağı yapar. Bir değişiklik onaylanmadan önce etkisi planda kontrol edilir ve üretim sağlamlaştırma her sürümden önce çalışır.</p>
<p class="mt-2 text-sm text-gray-500"><strong>İlk açtığı:</strong> Teknik mimari, Veri nesneleri, Entegrasyon haritaları, Kavram haritası. <strong>Sonuç:</strong> belgelenen değil, uygulatılan mimari ve eski sistemlerin daha güvenli yeniden düzenlenmesi ve modernizasyonu.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ürün ve iş yöneticileri: &ldquo;Niyeti onaylayın. Geliştirildiğini bilin.&rdquo;</h3>
<p>Gereksinimler slaytlar, biletler ve kod arasında kayar; yayınlananın onaylananla eşleştiğini kontrol etmenin nadiren bir yolu vardır. Yöneticiler düz bir dille çalışır: hedefler, başarı ve hata yollarına sahip akışlar, önem dereceli kurallar ve tıklanabilir bir arayüz önizlemesi. Geliştirme planını aşama aşama onaylarlar ve her kural, yönettiği koda kadar izlenir.</p>
<p class="mt-2 text-sm text-gray-500"><strong>İlk açtığı:</strong> Gereksinimler, İş akışları, İş kuralları, Arayüz tasarımları. <strong>Sonuç:</strong> yayınlanan, onaylananla eşleşir ve geç sürprizler azalır.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Kalite güvencesi, güvenlik, risk ve uyumluluk: &ldquo;Yalnızca farkı değil, sistemi gözden geçirin.&rdquo;</h3>
<p>Gözden geçirenlerden giderek daha sık, kimsenin belgelemediği yapay zekâ ile yazılmış kodu onaylamaları isteniyor. Plan onlara; hata yolları hazır test taslakları olan iş akışları, ihlal davranışı beklenen sonuç olan kurallar, her seferinde tek bir rolü test etmek için roller ve izinler matrisi, veri akışı ve güvenlik diyagramları ve bulguların önem derecesine göre sıralandığı bir hazırlık raporu sunar.</p>
<p class="mt-2 text-sm text-gray-500"><strong>İlk açtığı:</strong> İş akışları, İş kuralları, Roller ve izinler, Hazırlık raporu. <strong>Sonuç:</strong> inceleme ve denetim için kanıt ve yazmadıkları koda görünürlük.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">İş liderleri: &ldquo;Kontrolü kaybetmeden yapay zekâ geliştirmeyi ölçeklendirin.&rdquo;</h3>
<p>CIO'lar, CTO'lar ve CFO'lar, çıktının tutarlı veya güvenli olup olmadığına dair net bir görünüm olmadan ve sistem bilgisi insanlarda, tedarikçilerde ve sohbet geçmişlerinde kilitliyken yapay zekâ araçlarını ve dış kaynaklı teslimatı finanse ediyor. Plan; ekipler, tedarikçiler ve ajanlar genelinde tek bir yönetilen kayıttır. Liderler her sürüm adayında hazırlık puanını ve notunu kontrol eder, Concept Summary'yi okur ve bütçeden sonra değil, önce yol haritası aşamalarını ister.</p>
<p class="mt-2 text-sm text-gray-500"><strong>İlk açtığı:</strong> Üretim hazırlık raporu, Gereksinim belgeleri, Yol haritası aşamaları. <strong>Sonuç:</strong> kontrol altında yapay zekâ yatırım getirisi ve şirkette kalan bilgi.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Danışmanlık ve teslimat ortakları: &ldquo;Anlayın, kodlayın, geliştirin, yönetin.&rdquo;</h3>
<p>Ortaklar her projede keşfi yeniden yapar ve danışmanlık ile teslimat ekipleri arasında bağlamı kaybeder. Planla, müşterinin mevcut sistemini ilk hafta haritalar, kapsamı slaytlarda değil planda kararlaştırır ve planı ve yeniden oluşturulan spesifikasyonları kodla birlikte teslim ederler.</p>
<p class="mt-2 text-sm text-gray-500"><strong>İlk açtığı:</strong> İşlevsel mimari, Gereksinim belgeleri, Geliştirme planı. <strong>Sonuç:</strong> sonuç olarak satılan tekrarlanabilir bir yöntem ve müşteriye aktarılan bilgi.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Tek değişiklik, döngüdeki her persona</h3>
<p class="text-sm leading-relaxed text-gray-700">Personalar tek bir değişiklikte buluşur. Bir satış operasyonları yöneticisi bir kuralı onaylar: %15'ten fazla indirim yapılan her sipariş bir satış yöneticisinin onayını gerektirir ve onay sipariş üzerinde kaydedilir. Haftalar sonra bir geliştirici, Claude Code'dan API üzerinden verilen iş ortağı siparişleri için toplu indirimler eklemesini ister; ajan kuralı Think MCP üzerinden okur. Önerisi API yolunda otomatik olarak %25'e kadar indirim uyguladığı için Think4Ever çatışmayı işaretler ve bunun fiyatlandırma API'sine, sipariş ekranına, onay bildirimlerine ve testlere etkisini gösterir. Mimar etkiyi inceler, düzeltir ve onaylar. Liderler ve güvenlik ekibi kararı kayıtta görür ve sağlamlaştırma sürümden önce yeniden çalışır. Hiçbir şey yeniden anlatılmaz ve onaylanmadan hiçbir şey yayınlanmaz.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Planın Claude Code ve Cursor'ı nasıl tamamladığı</h2>
<p>Think4Ever kodlama ajanının yerini almaya çalışmaz. Claude Code &ldquo;bu kodu nasıl yazarım?&rdquo; sorusunu yanıtlar. Think4Ever &ldquo;bu sistem ne olmalı?&rdquo; sorusunu yanıtlar. İkisi, hem <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> hem de <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> tarafından harici araçlara ve veri kaynaklarına bağlanmak için kullanılan açık standart olan Model Context Protocol üzerinden bağlanır [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Mekanik.</strong> Ajanınızı bir projeye bir kez <em>MCP &amp; Tools</em>üzerinden bağlarsınız. Think MCP ardından planı herhangi bir MCP istemcisine sunar: Claude Code, Cursor, Codex, Windsurf ve diğerleri. Ajan; kavramları, akışları, kuralları, veri nesnelerini ve ekranları yapılandırılmış veri olarak okur. Harici ajanlar kendi aboneliğinizde çalışır ve Think4Ever kredisi tüketmez.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP planı herhangi bir MCP istemcisine sunar" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP planı herhangi bir MCP istemcisine sunar.</figcaption>
</figure>

<p><strong>Pratikte ne değişir.</strong> Belgelenmiş bir Claude Code oturumunda geliştirici, ajandan arayüzü yerel olarak oluşturmasını istedi. Ajan hiçbir şey tasarlamadı: sayfa işaretlemesi, genel bir stil sayfası ve yazılı bir tasarım sözleşmesiyle birlikte 21 tamamlanmış ekranı yapılandırılmış veri olarak çekti ve localhost'ta gezilebilir bir uygulama elde etti. Ardından sunucu yöntemleri istendiğinde, 23 varlıklı bir ERD'yi ve adlandırılmış iş kurallarını çekti ve yeniden anlatmaya gerek kalmadan bunlara göre kod yazdı. Bu oturumun kısaltılmış, simüle edilmiş bir sürümü şu yazıda yer alır: <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">Tek Spesifikasyon, Her Ajan: Ajan Tabanlı Geliştirici Ekosistemini Think4Ever ve MCP ile Birleştirmek</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Her aracın en güçlü olduğu yer</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Konu</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Canlı Plan</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kod yazma, yeniden düzenleme ve test etme</td>
<td class="px-6 py-4 border border-gray-200">Birincil</td>
<td class="px-6 py-4 border border-gray-200">Geliştirilecek spesifikasyonu sağlar</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ürünün belleği</td>
<td class="px-6 py-4 border border-gray-200">Her oturumda yeni bir bağlam ve geliştiricinin yazdığı talimat dosyaları: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> Claude Code için, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> Cursor için [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Her ajan ve kişi tarafından paylaşılan, kalıcı ve gözden geçirilmiş bir model</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kimler okuyabilir ve değiştirebilir</td>
<td class="px-6 py-4 border border-gray-200">Geliştiriciler</td>
<td class="px-6 py-4 border border-gray-200">Geliştiriciler, mimarlar, yöneticiler, kalite güvencesi, güvenlik, liderler, ortaklar</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">İş kuralları ve kabul ölçütleri</td>
<td class="px-6 py-4 border border-gray-200">İstemde veya kodda ne varsa</td>
<td class="px-6 py-4 border border-gray-200">Önem derecesi ve ihlal davranışıyla birlikte adlandırılmış, onaylı kurallar</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">İşi planlama</td>
<td class="px-6 py-4 border border-gray-200">Ajan görev başına planlar</td>
<td class="px-6 py-4 border border-gray-200">Yol haritası aşamasına göre bir geliştirme planı; her adım sayfaları, API'leri, veriyi, ajanı ve hedef ekranı belirtir; onaylanana kadar hiçbir şey çalışmaz</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Sürüm hazırlığı</td>
<td class="px-6 py-4 border border-gray-200">Ajanın yazdığı testler</td>
<td class="px-6 py-4 border border-gray-200">9 sütunda 39 kontrol, A'dan E'ye puanlanır; Fix findings ile MCP üzerinden ajanınıza geri verilir</td>
</tr>
</tbody>
</table>
</div>

<p>Döngü iki yönde de çalışır. Sağlamlaştırma bulguları <em>Fix findings</em>aracılığıyla Claude Code'a veya Cursor'a gider. Think4Ever dışında değiştirilen kod yeniden taranır, böylece plan güncel kalır. Ekipler tercih ettikleri düzenleyiciyi, ajanı ve modeli korur; bunlar değiştiğinde sabit kalan şey plandır.</p>

<p class="mt-4"><strong>Kılavuzdan pratik bir ipucu:</strong> ekran ekran, planlanan arayüze göre geliştirin. Arayüz tasarımını atlayan ekipler ekranları kodlama aracına uydurtur ve bu kendini gösterir.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Kod aramasından ve depo wiki'lerinden farkı</h2>
<p>Sourcegraph ve DeepWiki iyi ürünlerdir ve gerçek sorulara yanıt verirler. Hangi sorulara yanıt verdikleri konusunda kesin olmakta yarar var.</p>

<p class="mt-4"><strong>Sourcegraph</strong> kurumsal ölçekte bir kod arama ve kod zekâsı platformudur. <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Enterprise planı</a> &ldquo;tüm kod tabanınızda arama ve gezinme&rdquo;, <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> (&ldquo;kod tabanınız hakkındaki doğal dil sorularını anlayan ajan tabanlı bir kod arama aracı&rdquo;), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> (&ldquo;birçok depo ve kod barındırma hizmetinde büyük ölçekli kod değişiklikleri&rdquo;) ve bir <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP sunucusu</a> içerir; bu sunucu <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex ve <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> gibi ajanları örneğin kod aramasına bağlar. Tek kiracılı bulut veya kendi barındırdığınız dağıtım mümkündür ve yıllık 16.000 $'dan başlar [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Soru &ldquo;bu fonksiyon 4.000 depoda nerede çağrılıyor?&rdquo; veya &ldquo;bu API çağrısını her yerde değiştir&rdquo; ise, Sourcegraph bunun için geliştirilmiştir.</p>

<p class="mt-4"><strong>DeepWiki</strong>, Cognition (Devin'in arkasındaki ekip) tarafından <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Mayıs 2025'te kullanıma sunuldu</a> ; amacı &ldquo;herhangi bir herkese açık GitHub deposunu, konuşabileceğiniz güncel bir belgeye ücretsiz dönüştürmek&rdquo; [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. Devin'in <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">belgelerine</a>göre &ldquo;mimari diyagramlarını, belgeleri ve kaynak koda bağlantıları otomatik olarak üretir&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]. DeepWiki'nin <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">MCP sunucusu</a> ajanlara üç araç sunar (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> hem de <code>ask_question</code>) ve herkese açık depolar için ücretsizdir; özel depolar bir Devin hesabı üzerinden gider [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Soru &ldquo;bu depoyu hızla anlamama yardım et&rdquo; ise, DeepWiki'yi geçmek zordur.</p>

<p class="mt-6">İkisi de <strong>bağlam motorudur</strong>. Var olan kodu okur ve onu getirir veya özetler. Canlı Plan ise bir <strong>niyet kayıt sistemidir</strong>. Fark beş yerde ortaya çıkar.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Tanımlayıcı ve normatif.</strong> Bir bağlam motoru size kodun ne yaptığını söyler. Plan ayrıca, sistemin ne yapması gerektiğini, bundan sorumlu kişilerce onaylandığı haliyle söyler. Kod iş ortağı indirimlerini %25'e kadar otomatik onaylarken onaylanmış kural bunları yönetici onayı olmadan %15 ile sınırladığında, bir bağlam motoru sadakatle %25'i bildirir. Plan çatışmayı işaretler.</li>
<li><strong>Türetilmiş ve sahiplenilmiş.</strong> Koddan üretilen bir wiki koddan yeniden üretilir; kodun henüz yansıtmadığı bir kararı tutamaz. Plan yapıları iş sahipleri, mimarlar ve güvenlik ekibi tarafından gözden geçirilir, düzenlenir ve onaylanır ve kod değiştiğinde de kalır.</li>
<li><strong>Yalnızca mevcut sistem ve her iki yön.</strong> Kod zekâsı koda ihtiyaç duyar. Plan, tek bir satır yokken bir paragraflık niyetten (emeklilik planlayıcısı örneğinde: 23 kavram bloğu, 20 veri nesnesi, 11 iş akışı, 9 iş kuralı, 8 entegrasyon ve 4 rol) ya da mevcut bir depodan başlayabilir. İkisi de aynı modelde buluşur.</li>
<li><strong>Geliştirici kitlesi ve her rol.</strong> Arama sonuçları ve koda bağlı wiki'ler mühendisler için yazılır. Plan aynı sistemi analist için bir akış, iş sahibi için kurallar, güvenlik için bir izin matrisi, mühendis için bir ERD ve lider için bir hazırlık notu olarak sunar.</li>
<li><strong>Yanıtlar ve yönetişim.</strong> Bağlam motorları bir soruyu yanıtlamanıza veya bir değişiklik yapmanıza yardım eder. Plan değişikliğin çevresindeki adımları ekler: yürütmeden önce gösterilen etki, ajanlar çalışmadan önce onaylanan bir geliştirme planı ve sürümden önce dışa aktarılabilir kanıtlı bir üretim hazırlık geçidi.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Sourcegraph ve DeepWiki sütunları yukarıda alıntılanan sağlayıcı sayfalarını özetler [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>]; 19 Ekim 2026'da kontrol edildi. &ldquo;Hayır&rdquo;, bu sayfaların böyle bir yetenek tanımlamadığı anlamına gelir.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Boyut</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Canlı Plan</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Başlangıç noktası</td>
<td class="px-6 py-4 border border-gray-200">Mevcut kod, kurumsal ölçekte</td>
<td class="px-6 py-4 border border-gray-200">Mevcut bir depo</td>
<td class="px-6 py-4 border border-gray-200">İş niyeti veya mevcut kod</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Temel çıktı</td>
<td class="px-6 py-4 border border-gray-200">Arama sonuçları, kod grafiği, büyük ölçekli düzenlemeler</td>
<td class="px-6 py-4 border border-gray-200">Oluşturulan wiki, diyagramlar, kaynağa bağlı soru-cevap</td>
<td class="px-6 py-4 border border-gray-200">13 bağlantılı yapı: gereksinimler, akışlar, kurallar, roller, veri, mimari, arayüz, planlar, hazırlık</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Doğruluk kaynağı</td>
<td class="px-6 py-4 border border-gray-200">Kod</td>
<td class="px-6 py-4 border border-gray-200">Kod</td>
<td class="px-6 py-4 border border-gray-200">Kodla senkron tutulan onaylı niyet</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">İş kuralları</td>
<td class="px-6 py-4 border border-gray-200">Aranırsa kodda bulunur</td>
<td class="px-6 py-4 border border-gray-200">Kodda varsa açıklanır</td>
<td class="px-6 py-4 border border-gray-200">Birinci sınıf, onaylı, önem derecesi ve ihlal davranışıyla</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Birincil kullanıcılar</td>
<td class="px-6 py-4 border border-gray-200">Geliştiriciler, platform ekipleri</td>
<td class="px-6 py-4 border border-gray-200">Geliştiriciler</td>
<td class="px-6 py-4 border border-gray-200">Her teslimat rolü</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ajanlara MCP üzerinden hizmet verir</td>
<td class="px-6 py-4 border border-gray-200">Evet</td>
<td class="px-6 py-4 border border-gray-200">Evet</td>
<td class="px-6 py-4 border border-gray-200">Evet</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Değişiklikten önce onay ve etki</td>
<td class="px-6 py-4 border border-gray-200">Hayır</td>
<td class="px-6 py-4 border border-gray-200">Hayır</td>
<td class="px-6 py-4 border border-gray-200">Evet</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Sürüm hazırlık geçidi</td>
<td class="px-6 py-4 border border-gray-200">Hayır</td>
<td class="px-6 py-4 border border-gray-200">Hayır</td>
<td class="px-6 py-4 border border-gray-200">39 kontrol, 9 sütun, A–E notu</td>
</tr>
</tbody>
</table>
</div>

<p>Ajanlara MCP üzerinden bağlam sunmak artık yaygındır ve plan bunu benzersiz olarak öne sürmez. Eklediği şey, ajanın aldığı bağlamın iş tarafından onaylanmış bağlam olmasıdır.</p>

<p class="mt-4">Bu araçlar birbirini de tamamlar. Bir kurum geniş bir kod varlığında arama için Sourcegraph'ı, açık kaynaklı bir bağımlılıkta yön bulmak için DeepWiki'yi ve geliştirdiği ve değiştirdiği ürünler için yönetilen spesifikasyon olarak Canlı Planı kullanabilir. Arama size neyin orada olduğunu söyler. Plan ise neyin orada olması gerektiğini söyler ve farkı yayınlanmadan önce kontrol eder.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yaşam döngüsü boyunca nasıl görünür</h2>
<p>Plan, rafa kaldırılan bir tasarım aşaması çıktısı değildir. Çoğu yapı geliştirme, test ve değişiklik boyunca çalışmaya devam eder.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">An</th>
<th class="px-6 py-3 border border-gray-200">Canlı plan olmadan</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever yapılarıyla</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Başlangıç</td>
<td class="px-6 py-4 border border-gray-200">Slaytlarda ve biletlerde gereksinimler, her ekip tarafından farklı yorumlanır</td>
<td class="px-6 py-4 border border-gray-200">Sonraki her yapının türetildiği onaylı hedefler, roller, epikler ve hikâyeler</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Tasarım incelemesi</td>
<td class="px-6 py-4 border border-gray-200">Bir kez çizilen, bir sonraki sprintte eskiyen diyagram</td>
<td class="px-6 py-4 border border-gray-200">Birlikte üretilen ve bağlı tutulan kavram, akışlar, veri ve ekranlar</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ajan oturumu</td>
<td class="px-6 py-4 border border-gray-200">Her oturumun ilk bölümü veri modeli ve kuralları yeniden anlatmakla geçer</td>
<td class="px-6 py-4 border border-gray-200">Ajan şemayı, kuralları ve ekranları MCP üzerinden çeker ve bunlara göre geliştirir</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Test</td>
<td class="px-6 py-4 border border-gray-200">Yazılmış koddan tersine mühendislikle çıkarılan test senaryoları</td>
<td class="px-6 py-4 border border-gray-200">Onaylı akışlardan ve kural ihlali yollarından alınan test senaryoları</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Sürüm</td>
<td class="px-6 py-4 border border-gray-200">Güvene dayalı git/gitme kararı</td>
<td class="px-6 py-4 border border-gray-200">Hazırlık puanı, not ve sıralanmış bulgular; düzeltmeler ajanlara devredilir</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Değişiklik ve onboarding</td>
<td class="px-6 py-4 border border-gray-200">Kodu oku, kalan kişiye sor</td>
<td class="px-6 py-4 border border-gray-200">Özetleri ve akışları oku, etkiyi planda kontrol et, senkron kalmak için yeniden tara</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Tasarım yapıları kılavuzundan iki örnek bunu somutlaştırır:</p>

<div class="space-y-4">
<p><strong>Koddan plan geri kazanma.</strong> Tasarım belgesi olmayan bir Spring Boot API'si olan herkese açık OpenAPI Petstore, GitHub'dan içe aktarıldı (26 dosya). Think4Ever 10 ekranı, 10 iş akışını, 11 iş kuralını, 6 veri nesnesini, 4 rolü ve 4 modülü geri kazandırdı. &ldquo;Oturum belirteci verildikten bir saat sonra sona erer&rdquo; gibi kurallar düz bir dille çıktı ve bir iş sahibinin onaylaması veya düzeltmesi için hazırdı. Kaynak depo değiştirilmedi.</p>

<p><strong>Bir sürümü kanıta bağlama.</strong> Lovable ile geliştirilmiş bir React mesajlaşma uygulaması olan Natter bitmiş görünüyordu. Hazırlık incelemesi altı dakikadan kısa sürede 86 dosyayı okudu ve D notuyla 57 puan verdi. En üst bulgu eksik sunucu tarafı yetkilendirmeydi: kimlik istemci tarafından sağlanıyordu, dolayısıyla herhangi bir kullanıcı herhangi birinin kimliğine bürünebilirdi. Bulgu üretime değil, Fix findings aracılığıyla bir ajana gitti.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Natter üretim hazırlık raporu: 86 dosya, 57 puan, D notu" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Natter üretim hazırlık raporu: 86 dosya, 57 puan, D notu.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Başlarken</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Giriş noktanızı seçin.</strong> Yeni bir ürün için niyetten başlayın veya mevcut bir ürün için bir depoya ve dala <em>Analyze existing code</em> yönlendirin.</li>
<li><strong>Gözden geçirin ve onaylayın.</strong> Gereksinimleri, akışları ve kuralları sorumlu kişilerle birlikte inceleyin. Kuralları iş sahibiyle birlikte yüksek sesle okuyun; en sık örtük bırakılan kararlar bunlardır.</li>
<li><strong>Ajanınızı bağlayın.</strong> Think MCP'yi Claude Code'a, Cursor'a veya Codex'e bir kez ekleyin ve ajandan kod yazmadan önce kavramı, şemayı ve kuralları çekmesini isteyin.</li>
<li><strong>Sürümü denetleyin.</strong> Production Hardening'i çalıştırın, başarısız kontrolleri ajanınıza geri gönderin ve gereksinim belgelerini spesifikasyonlar yayınlananla eşleşecek şekilde yeniden oluşturun.</li>
</ol>

<p class="mt-6">Her aşama ve persona için ekran görüntülerini içeren tam anlatım <a href="/tr/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">tasarım yapıları kılavuzunda</a>.</p>

<p class="mt-4 font-semibold text-gray-800">Yapay zekâ ajanları kodu yazar. Canlı Plan onu tutarlı ve yönetilen tutar.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Kaynaklar</h2>
<p class="text-xs text-gray-400 mb-4">Sağlayıcı sayfaları 19 Ekim 2026'da kontrol edildi.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/tr/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Planı işe koşmak (tasarım yapıları kılavuzu)</a>&rdquo; &mdash; <a href="/tr/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
