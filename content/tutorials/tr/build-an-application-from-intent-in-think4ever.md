---
title: "Nasıl Yapılır: Think4Ever'da Niyetten Uygulama Geliştirme"
date: '2026-10-10'
description: "Bir iş sonucundan başlamayı ve Think4Ever'ın onu ekranları tasarlamak, geliştirmeyi planlamak ve uygulamayı çalıştırmak için bir Canlı Plan'a dönüştürmesini öğrenin."
seoDescription: "Bir iş sonucundan başlayın; Think4Ever onu ekran tasarımları, geliştirme planı ve çalışan uygulama için bir Canlı Plan'a dönüştürsün."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Genel Bakış</h2>
<p>Çalışan bir uygulama bile iş ihtiyacını kaçırabilir. Bu yüzden geliştirmeden önce kullanıcılar, iş kuralları ve sürüm kapsamı üzerinde uzlaşmak karşılığını verir. Think4Ever'da boş bir kodlama isteminden değil, iş sonucundan başlarsınız. Bunu düz bir dille anlatırsınız ve Think4Ever onu şuna dönüştürür: <strong>Canlı Plan</strong>: uygulamanızın birbirine bağlı tek bir tasarımı; ekranları tasarlamak, geliştirmeyi planlamak ve uygulamayı çalıştırmak için bunu kullanır.</p>

<p class="mt-4">İki başlangıç noktası vardır: iş niyeti veya mevcut kod. İkisi de aynı Canlı Plan'a çıkar. Bu kılavuz niyetten başlar.</p>

<p class="mt-4">Plan, kodlamadan önce bir ekibin üzerinde uzlaşması gereken her şeyi içerir:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Gereksinim spesifikasyonları, kullanıcı rolleri, epikler ve kullanıcı hikâyeleri</li>
<li>İş akışları ve iş kuralları</li>
<li>Kavram haritası ve veri nesneleri</li>
<li>İşlevsel mimari, API uç noktaları ve entegrasyon haritaları</li>
<li>Kullanıcı arayüzü tasarımı</li>
</ul>

<p class="mt-4">Kod plandan geliştirildiği için uygulama büyüdükçe tasarım tek doğruluk kaynağı olarak kalır.</p>

<p class="mt-4">Bu kılavuz, baştan sona gerçek bir örneği izler: profesyonel bir yatırım bankacısı gibi çalışan, yapay zekâ destekli bir emeklilik planlama uygulaması.</p>

<p class="mt-4"><strong>Önce izleyin:</strong> tüm akışı iki dakikalık <a href="https://www.youtube.com/watch?v=Lq-vza9_CzI" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Design &rarr; Code videosunda</a>görün; ayrıca <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> ana sayfasında da.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Yolculuğa genel bakış</h2>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-1.jpg" alt="Yolculuğa genel bakış" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Niyetten çalışan uygulamaya &middot; 6 aşama</p>

<p class="mt-4">Niyeti bir Canlı Plan'a dönüşene kadar netleştirirsiniz. Ekranlar, geliştirme planı ve çalışan uygulama, hepsi bu plandan gelir.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 1: Niyetinizi anlatın</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Design from intent'i seçin.</strong> Başladığınızda Think4Ever şunu sorar: <em>"What do you need to understand or change?"</em> Şunu seçin: <strong>Design from intent &rarr; Design a system</strong>. Zaten bir kod tabanınız varsa bunun yerine <strong>Analyze existing code</strong> seçeneğini belirleyin.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-2.jpg" alt="Neyi anlamak veya değiştirmek istiyorsunuz?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>İş hedefini belirtin.</strong> Uygulamanın neyi başarması gerektiğini iş terimleriyle anlatın. Örneğin: <em>"Müşteriler iade talep edebilir, yöneticiler istisnaları inceleyebilir ve her karar müşteri tarafından görülebilir kalır."</em> Ayrıca şunları da yapabilirsiniz:
<ul class="list-disc pl-6 mt-2 space-y-1">
<li><strong>Attach files</strong> (spesifikasyonlar veya maketler gibi)</li>
<li><strong>Import from Jira &amp; other tools</strong></li>
<li>299 hazır çözüm tasarımından birinden başlayın; örneğin Teletherapy Session Hub veya Class Scheduling System</li>
</ul>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-3.jpg" alt="Bu uygulama neyi başarmalı?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="3">
<li><strong>Continue'a tıklayın.</strong> Niyetiniz, Think4Ever'ın yapay zekâ asistanı ThinkBrain'e gider. Örnekte: <em>"Bu proje, yapay zekâ destekli, profesyonel bir yatırım bankacısının tavsiyelerini taklit eden kişisel bir emeklilik planlama uygulamasıdır."</em></li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-4.jpg" alt="ThinkBrain ile sohbet" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>ThinkBrain'in sorularını yanıtlayın.</strong> ThinkBrain sohbette birkaç soru sorar; örneğin bunun kişisel bir araç mı olduğu yoksa her kullanıcının kendi hesabının mı olacağı, mevcut kodunuz veya spesifikasyonlarınızın olup olmadığı ve kodlamadan önce ne kadar derine inileceği. Önemli bir proje için tam ayrıntılı keşfi seçin.</li>
<li><strong>Requirements Analysis'i tamamlayın.</strong> ThinkBrain ardından uygulamanız hakkında hedefli sorular sorar. Geçerli seçenekleri işaretleyin, kendi seçeneğinizi <strong>Add new item</strong>ile ekleyin ya da <strong>Let AI decide</strong>seçeneğini işaretleyin. Ardından şuna tıklayın: <strong>Submit Answers</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-5.jpg" alt="Requirements Analysis soruları" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="6">
<li><strong>Gereksinimleri gözden geçirin ve onaylayın.</strong> ThinkBrain hedefleri, kullanıcı rollerini, epikleri, özellikleri ve kullanıcı hikâyelerini üretir. Özeti gözden geçirin, istemediğiniz her şeyin işaretini kaldırın ve yönü şuna tıklayarak onaylayın: <strong>Approve &amp; Build</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-6.jpg" alt="Requirements Analysis özeti" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 2: Uygulama Planını gözden geçirin</h2>
<p>ThinkBrain, onaylanmış gereksinimlerinizden kavramı oluşturur. Bittiğinde <strong>Concept Ready</strong> özeti, nelerin oluşturulduğunu gösterir. Emeklilik uygulaması için bu 75 öğeydi:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/2">Planın bölümü</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/2">Öğe</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kavram blokları</td>
<td class="py-3 px-4 text-gray-800">23</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Veri nesneleri</td>
<td class="py-3 px-4 text-gray-800">20</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">İş akışları</td>
<td class="py-3 px-4 text-gray-800">11</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">İş kuralları</td>
<td class="py-3 px-4 text-gray-800">9</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Entegrasyon eşlemesi</td>
<td class="py-3 px-4 text-gray-800">8</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Roller ve izinler</td>
<td class="py-3 px-4 text-gray-800">4</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-7.jpg" alt="Concept Ready" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Planın her bölümünü projenin üstündeki sekmelerde gözden geçirin: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong> ve <strong>UI Designs</strong>. Örneğin iş akışları, her süreci adım adım gösterir: kararlar, başarı ve hata yolları ve her adımın dokunduğu veri dahil.</p>
</section>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-8.jpg" alt="İş Akışları haritası" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Birlikte bu yapılar ekibinize geliştirmeden önce uygulamanın 360 derecelik bir görünümünü verir: iş niyeti, teknik spesifikasyonlar, görünüm ve his ve operasyonel iş akışları. İlerlemeden önce doğru olmayan her şeyi ya sohbette ThinkBrain'den isteyerek ya da doğrudan düzenleyerek değiştirin. Tasarımı şimdi düzeltmek sonradan yeniden işten kurtarır.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 3: Arayüz ekranlarını tasarlayın</h2>
<ol class="list-decimal pl-6 space-y-4">
<li> <strong>Concept Ready</strong> özetinde şuna tıklayın: <strong>Start UI screens creation</strong>. Ayrıca ilerlemenizi izleyen <strong>What's next?</strong> kontrol listesini de takip edebilirsiniz: Create the concept &rarr; Create the UI screens &rarr; Develop the app &rarr; Run the app &rarr; Improve &amp; maintain.</li>
<li>ThinkBrain her kavram bloğu için bir ekran tasarlar ve her ekranı oluşturuldukça sohbette bildirir. Emeklilik uygulaması, Login ve Onboarding Wizard'dan Portfolio Allocation, Scenario Modeling ve Admin Console'a kadar 23 ekran aldı.</li>
<li>Her ekranı görmek için <strong>UI Designs</strong> sekmesini açın. Tüm ekranların etkileşimli maketi için <strong>Preview Designs</strong> seçeneğine tıklayın ya da bir ekranı ayrıntılı incelemek için ilgili ekranda <strong>Open</strong> seçeneğine tıklayın.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-9.jpg" alt="UI Designs sekmesi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">ThinkBrain'den her türlü tasarım değişikliğini isteyin. Hazır olduğunuzda <strong>Develop the app</strong> seçeneğini <strong>What's next?</strong>özetinden seçin. Canlı Plan, sistem tasarımını ve her ekranın arkasındaki davranışı geliştirmeye taşır.</p>

<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Adım 4: Uygulamayı geliştirin ve çalıştırın</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Nasıl geliştireceğinizi seçin</h3>
<p>Tasarımınız eksiksiz, makine tarafından okunabilir bir spesifikasyondur; bu nedenle onu Think4Ever'da geliştirebilir veya zaten kullandığınız kodlama aracına verebilirsiniz:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Seçenek</th>
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3">Nasıl çalışır</th>
<th class="py-3 px-4 font-semibold text-gray-900 w-1/3">Kullandığı</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever Agents</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Think4Ever ajanları uygulamanın tamamını platformda (veritabanı, servisler ve arayüz) geliştirir, ardından sizin için çalıştırır ve test eder</td>
<td class="py-3 px-4 text-gray-800">Think4Ever kredileri</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Claude Code</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tasarımı MCP üzerinden okur ve makinenizde geliştirir</td>
<td class="py-3 px-4 text-gray-800">Claude planınız</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Cursor</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Bir kez MCP üzerinden bağlayın; Cursor IDE'nizde tasarımdan geliştirir</td>
<td class="py-3 px-4 text-gray-800">Cursor aboneliğiniz</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Codex</td>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tasarımı MCP üzerinden çeker ve yerelde geliştirir</td>
<td class="py-3 px-4 text-gray-800">OpenAI aboneliğiniz</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Diğer MCP platformları da çalışır; Claude Desktop, VS Code, Windsurf, Gemini CLI, Amazon Q ve Kiro dahil. Harici araçlar Think4Ever kredisi kullanmaz.</p>

<p class="mt-4"><strong>Claude Code veya başka bir MCP aracıyla mı geliştiriyorsunuz?</strong> Tasarım Think4Ever'da kalır. Aracınızı proje başına bir kez bağlarsınız: şunu açın: <strong>MCP &amp; Tools &rarr; Claude Code</strong>, şuna tıklayın: <strong>Create token</strong>, ardından şu komutu çalıştırın: <strong>Add the server</strong> . Ardından Claude Code'u yeniden başlatın. Claude Code bundan sonra uygulamayı makinenizde geliştirebilir veya kodu doğrudan Think4Ever çalışma alanınıza yazabilir; orada Think4Ever'ın uygulama sunucusunda ve veritabanında herkese açık bir URL ile çalışır. Tam anlatım için bkz. <a href="/tr/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Nasıl Yapılır: Think'te Tasarlayın, Claude'da Kodlayın</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-10.jpg" alt="How do you want to build it?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Bu adımın geri kalanı şunu kullanır: <strong>Think4Ever Agents</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Geliştirmeyi planlayın</h3>
<ol class="list-decimal pl-6 space-y-4">
<li>Şunun içinde <strong>From Design &mdash; audit and plan</strong>, şimdi geliştirilecek aşamaları işaretleyin. Yol haritası aşamaları tasarımınızdan gelir. Emeklilik uygulamasında üç tane vardı: MVP; AI Advice, Advisor Portal &amp; Monitoring; ve Monetization, Documents &amp; Compliance Depth.</li>
<li>İsteğe bağlı olarak Think4Ever'a nelere odaklanması gerektiğini söyleyin; örneğin teknoloji yığını tercihleri, olmazsa olmaz özellikler veya nelerin atlanacağı.</li>
<li>Şuna tıklayın: <strong>Draft plan</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-11.jpg" alt="Tasarımdan denetim ve plan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="4">
<li><strong>Planı gözden geçirin.</strong> Her adım, geliştireceği sayfaları, API'leri ve veriyi, bunu hangi ajanın yaptığını (örneğin Developer veya Database) ve uyguladığı arayüz ekranını listeler. İstemediğiniz her adımın işaretini kaldırın, ardından şuna tıklayın: <strong>Confirm and run</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-12.jpg" alt="Planı gözden geçirme" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Geliştirilişini izleyin</h3>
<p>Ajanlar planı adım adım yürütür. İlerleme sohbette, şöyle bir sayıyla görünür: <strong>22/22</strong>, ve dosyalar yazıldıkça <strong>Explorer</strong> içinde görünür. Derleme bitip uygulama çalıştığında <strong>What's next?</strong> kontrol listesi <strong>Develop the app</strong> ve <strong>Run the app</strong> adımlarını tamamlandı olarak işaretler.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-13.jpg" alt="Kod üretimi IDE'si" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Çalıştırın ve geliştirin</h3>
<p>Şuna tıklayın: <strong>Open App</strong> — çalışan uygulamayı kullanmak için. Emeklilik uygulaması, rehberli dört adımlı bir onboarding ile açıldı: About You, Assets &amp; Debts, Import &amp; Link ve Your Goals.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/build-an-application-from-intent-in-think4ever/build-an-application-from-intent-in-think4ever-14.jpg" alt="Çalışan uygulama" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Çalışan bir uygulama geliştirme sonucudur; her gereksinimin karşılandığının kanıtı değildir. Üretilen dosyaları inceleyin, ana akışları deneyin ve üretime dağıtmadan önce işlevsel ve kalite testleri yapın.</p>

<p class="mt-4">Buradan sonra sorunları bildirmek ve özellik eklemek için <strong>Improve &amp; maintain</strong> bölümünü kullanın. Önce tasarımı değiştirin; Think4Ever kodu onunla uyumlu tutar.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">İpuçları ve SSS</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Hedefi bir sonuç olarak yazın.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hangi çerçevenin kullanılacağını değil, kullanıcıların neleri yapabilmesi ve neyin doğru kalması gerektiğini söyleyin. ThinkBrain sonuçları rollere, iş akışlarına, kurallara ve kabul ölçütlerine dönüştürür.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Emin değilseniz Let AI decide'ı kullanın.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Requirements Analysis'te herhangi bir soru için seçimi ThinkBrain'e bırakabilir ve sonrasında seçimini gözden geçirebilirsiniz.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Geliştirmeden önce gözden geçirin.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Her aşama sizi bekler: gereksinimleri onaylar, kavramı gözden geçirir, ekranları kontrol eder ve geliştirme planını onaylarsınız. Siz söylemeden hiçbir şey çalışmaz.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kodlamadan önce ekranları tasarlayın.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Planlanmış bir arayüze göre ekran ekran geliştirmek, ekranları kodlama aracına uydurtmaktan daha iyi sonuç verir. Bu, kodu Think4Ever ajanları da yazsa harici bir araç da yazsa geçerlidir.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mevcut kod veya spesifikasyonlara ihtiyacım var mı?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hayır. Tek bir cümleyle başlayabilirsiniz. Elinizde varsa spesifikasyonlar, maketler veya Jira öğeleri ekleyin; ThinkBrain tasarımı temellendirmek için bunları kullanır.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Uygulamanın yalnızca bir kısmını önce geliştirebilir miyim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Evet. Geliştirmeyi planlarken yalnızca şimdi istediğiniz yol haritası aşamalarını işaretleyin ve geri kalanı sonra ekleyin.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kendi kodlama aracımı kullanabilir miyim?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Evet. Claude Code, Cursor, Codex ve diğer MCP araçları, Think4Ever kredisi kullanmadan kendi aboneliğinizle aynı plandan geliştirir. Bkz. <a href="/tr/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Nasıl Yapılır: Think'te Tasarlayın, Claude'da Kodlayın</a>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kod Think4Ever dışında mı değiştirildi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Think4Ever'dan kodu yeniden taramasını isteyin. Proje yapısını ve kavramları günceller; böylece plan yeniden koda uyar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Zaten bir kod tabanınız mı var?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Başlangıçta şunu seçin: <strong>Analyze existing code</strong> . Think4Ever projenizi sistemin görsel, gözden geçirilebilir bir haritasına dönüştürür.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Denemeye hazır mısınız? Şurada ücretsiz başlayın: <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> ve şunu seçin: <strong>Design from intent</strong>.</p>
</section>
