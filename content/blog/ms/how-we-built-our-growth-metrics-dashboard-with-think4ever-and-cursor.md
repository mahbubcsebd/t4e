---
title: "Cara Kami Membina Papan Pemuka Metrik Pertumbuhan dengan Think4Ever dan Cursor"
seoTitle: "Papan Pemuka Pertumbuhan Kami dengan Think4Ever dan Cursor"
description: "Reka bentuk sistem dalam Think4Ever, serahkan ringkasan pembinaan kepada Cursor dan semak hasilnya terhadap reka bentuk. Beginilah cara kami membina papan pemuka metrik pertumbuhan dalaman kami dalam dua hari."
seoDescription: "Reka bentuk dalam Think4Ever, serahkan ringkasan pembinaan kepada Cursor dan semak hasilnya. Begitulah kami membina papan pemuka dalam dua hari."
date: "17 November 2026"
readTime: "8 min bacaan"
category: "Produk"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Setiap alat dalaman di Think4Ever bermula sebagai reka bentuk dalam Think4Ever dan berakhir sebagai kod yang ditulis oleh ejen pengekodan AI. Kami mereka bentuk sistem dalam Think4Ever, kemudian menyerahkan ringkasan pembinaan kepada ejen mana yang sesuai dengan tugasan: Codex, Claude atau, dalam siaran ini, Cursor.</p>
<p class="mt-4">Berikut satu contoh sebenar: papan pemuka yang digunakan pasukan kepimpinan kami untuk melihat perkembangan Think4Ever. Ia mengikut corak yang sama seperti tutorial <a href="/ms/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Reka bentuk dalam Think, Kod dalam Codex</a> kami, dengan Cursor menulis kod.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Papan pemuka yang siap: setiap sumber data di satu tempat." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Papan pemuka yang siap: setiap sumber data di satu tempat.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Masalahnya: angka kami berada di lapan tempat</h2>
<p>Data pertumbuhan kami tersebar merentas lapan alat, masing-masing mengukur bahagian corong yang berbeza, dengan angka bertindih dan tiada cara mudah untuk menyahduplikasinya. Pihak kepimpinan mahukan satu paparan tentang perkembangan pemerolehan dan penukaran, dan di mana geseran terbesar berlaku, daripada saat seseorang melihat iklan hingga saat mereka mencipta projek.</p>
<p class="mt-4">Jadi kami berazam membina satu papan pemuka yang:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Menjejak akaun baharu setiap bulan dan keseluruhan corong, daripada tera iklan hingga penciptaan projek</li>
<li>Menunjukkan perbelanjaan iklan mengikut platform dan lawatan halaman pendaratan mengikut saluran</li>
<li>Mengambil data daripada HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn dan Google Ads</li>
<li>Membenarkan hanya pasukan kami log masuk, dengan log masuk tunggal syarikat</li>
</ul>
<p class="mt-4">Di dalamnya, setiap orang mempunyai satu daripada tiga peranan:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Peranan</th><th class="py-3 px-4 font-bold border-b border-gray-200">Siapa</th><th class="py-3 px-4 font-bold border-b border-gray-200">Apa yang boleh mereka lakukan</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Pasukan yang membina papan pemuka</td><td class="py-3 px-4">Segalanya: sambung dan segerakkan sumber data, edit data dan sediakan metrik untuk pihak kepimpinan</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Pihak kepimpinan dan sesiapa yang memerlukan angka</td><td class="py-3 px-4">Lihat setiap metrik</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Pasukan pemasaran</td><td class="py-3 px-4">Segala yang boleh dilakukan pembaca, ditambah pemuat iklan: muat naik iklan sekali dan terbitkannya ke Meta, LinkedIn dan Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 1: Reka bentuknya dalam Think4Ever</h2>
<p>Kami tidak bermula dalam editor kod. Kami bermula dalam Think4Ever, dengan Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Huraikan matlamat.</strong> Kami menulis metrik yang kami mahu, cara membahagikannya kepada bahagian, siapa yang akan menggunakan papan pemuka dan apa maksud “selesai”.</li>
<li><strong>Selesaikan keputusan besar dahulu.</strong> Think4Ever membangkitkan soalan terbuka di awal: kekerapan data disegarkan, pangkalan data yang hendak digunakan, cara mentakrif pengguna aktif dan cara menyambung setiap sumber data.</li>
<li><strong>Jawab soalan keperluan.</strong> Dalam tiga pusingan, kami menetapkan takrifan metrik, julat tarikh dan peraturan akses. Kami hanya membiarkan AI memutuskan di mana pilihan itu tidak penting.</li>
<li><strong>Luluskan blueprint.</strong> Kami menyemak matlamat, peranan, peraturan, aliran kerja dan keputusan teknikal, kemudian mengklik Approve &amp; Build.</li>
<li><strong>Semak skrin.</strong> Think4Ever menjana kesemua sembilan skrin, daripada log masuk hingga nota garis masa. Kami memeriksanya dalam Preview Designs dan membetulkan jurang sebelum sebarang kod wujud.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Keperluan: matlamat, peranan dan ciri, dipersetujui sebelum sebarang kod." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Keperluan: matlamat, peranan dan ciri, dipersetujui sebelum sebarang kod.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Blueprint dalam think4ever: setiap skrin dan blok papan pemuka." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Blueprint dalam Think4Ever: setiap skrin dan blok papan pemuka.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Sembilan skrin yang dijana, sedia untuk disemak." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Sembilan skrin yang dijana, sedia untuk disemak.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Skrin Data Sources seperti yang direka dalam think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Skrin Data Sources seperti yang direka dalam Think4Ever.</figcaption>
</figure>
<p class="mt-4">Hasilnya ialah satu sumber kebenaran: setiap metrik ditakrifkan dan setiap skrin dipersetujui. Itulah yang menjadikan langkah seterusnya pantas.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 2: Serahkan reka bentuk kepada Cursor</h2>
<p>Dengan reka bentuk diluluskan, kami membiarkan Cursor menulis kod. Cursor membaca reka bentuk terus daripada Think4Ever melalui MCP, jadi tiada apa yang hilang dalam spesifikasi salin-tampal. <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Dokumen Think MCP</a> kami menerangkan cara menyambung Claude, Codex dan Cursor.</p>
<p class="mt-4"><strong>Sambung Cursor sekali sahaja.</strong> Dalam projek, buka MCP &amp; Tools dan cipta token akses. Tambah pelayan Think4Ever ke tetapan MCP Cursor, mulakan semula Cursor dan pastikan alat Think4Ever dimuatkan. Langkahnya sama seperti dalam tutorial <a href="/ms/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Reka bentuk dalam Think, Kod dalam Codex</a> kami.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever memberi anda coretan persediaan Cursor. Token Anda hanya dipaparkan sekali." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever memberi anda coretan persediaan Cursor. Token Anda hanya dipaparkan sekali.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever disambungkan dalam Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever disambungkan dalam Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Salin ringkasan pembinaan.</strong> Dalam UI Designs, klik Build UI dan salin ringkasannya. Ia mengarahkan ejen memuatkan konsep, keperluan teknikal dan reka bentuk skrin sebelum menulis sebarang kod.</p>
<p class="mt-4"><strong>Mulakan dalam folder kosong.</strong> Kami membuka folder baharu dalam Cursor, menampal ringkasan dan membiarkan Cursor mengambil reka bentuk.</p>
<p class="mt-4">Dari situ, Cursor membina aplikasi Node.js dan Express dengan pangkalan data MySQL dan frontend JavaScript biasa. Ia menyambungkan sumber data dan membina setiap skrin berdasarkan reka bentuk yang diluluskan. Pembinaan berjalan dalam Cursor, jadi ia tidak menggunakan kredit Think4Ever.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor membina papan pemuka daripada reka bentuk think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor membina papan pemuka daripada reka bentuk Think4Ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Membawa kod kembali</h3>
<p>Untuk memastikan reka bentuk dan kod seiring, kami menyambungkan projek ke GitHub melalui kawalan versi Think4Ever. Satu push daripada Cursor dan satu pull dalam Think4Ever, dan Think4Ever membaca kod serta memetakan apa yang telah dibina Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Kod papan pemuka di GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Kod papan pemuka di GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever membaca semula kod dan memetakannya kepada reka bentuk." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever membaca semula kod dan memetakannya kepada reka bentuk.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Cara bahagian-bahagian bersatu: setiap sumber masuk ke satu pangkalan data sebelum papan pemuka membacanya." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cara bahagian-bahagian bersatu: setiap sumber masuk ke satu pangkalan data sebelum papan pemuka membacanya.</figcaption>
</figure>
<p class="mt-4">Think4Ever juga menyemak kod terhadap peraturan pembinaan kami sendiri. Ia menandakan bahawa semua laluan API berada dalam satu fail pelayan dan bukannya folder berasingan. Itu tidak mengapa untuk alat dalaman buat masa ini, dan semakan production hardening kami akan memberitahu sama ada ia perlu dipecahkan sebelum ia berkembang.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 3: Semak terhadap reka bentuk</h2>
<p>Oleh kerana reka bentuk berada dalam Think4Ever, “adakah ia sudah siap?” mempunyai jawapan yang jelas. Kami meminta Cursor menyemak kerjanya terhadap blueprint:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Setiap skrin dalam reka bentuk mempunyai halaman</li>
<li>Takrifan metrik dalam kod sepadan dengan yang kami persetujui</li>
<li>Peranan dikuatkuasakan: pembaca tidak boleh mengedit data atau menyegerakkan sumber</li>
<li>Setiap carta mempunyai keadaan kosong, memuatkan dan ralat</li>
<li>Ujian dan pembinaan lulus daripada checkout yang bersih</li>
</ul>
<p class="mt-4">Apabila kod menyimpang, kami tidak berbalah dengan ejen. Kami memintanya memuatkan semula skrin dan peraturan yang berkaitan daripada Think4Ever dan membetulkan jurang itu. Apabila kami mahu perubahan, kami membuatnya dalam reka bentuk dahulu, kemudian meminta Cursor membina semula daripada ringkasan yang dikemas kini.</p>
<p class="mt-4">Daripada prompt pertama hingga papan pemuka yang digunakan pasukan setiap hari mengambil masa dua hari, termasuk perubahan yang dibuat ahli pasukan secara selari.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Satu reka bentuk, banyak ejen pengekodan</h2>
<p>Papan pemuka ini bukan kes terpencil. Setiap alat dalaman yang kami bina mengikut gelung yang sama: reka bentuk dalam Think4Ever, bina dengan mana-mana ejen pengekodan AI yang sesuai dengan tugasan, dan semak hasilnya terhadap reka bentuk.</p>
<p class="mt-4">Itu membolehkan kami memilih ejen bagi setiap projek tanpa mengubah cara kami bekerja: Cursor apabila kami mahu kekal dalam editor, Codex untuk larian autonomi yang panjang, dan Claude untuk menyemak alat dan mencari jurang dalam logiknya. Untuk menggunakan Claude Code sebagai pembina, lihat tutorial <a href="/ms/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Reka bentuk dalam Think, Kod dalam Claude</a> kami. Reka bentuk, peraturan dan senarai semak kekal sama.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Satu reka bentuk dalam think4ever menyuap setiap ejen pengekodan." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Satu reka bentuk dalam Think4Ever menyuap setiap ejen pengekodan.</figcaption>
</figure>
<p class="mt-4">Alat lain yang kami bina dengan cara ini termasuk alat untuk program pembina awal kami dan Research Hub, yang menjejak apa yang telah kami lakukan dan apa yang masih tiada.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Apa yang kami pelajari</h2>
<p><strong>Takrifkan metrik sebelum kod.</strong> Kebanyakan pepijat papan pemuka ialah pepijat takrifan. Menetapkan apa yang dikira sebagai pengguna aktif semasa fasa keperluan menjimatkan kerja semula kami.</p>
<p class="mt-4"><strong>Ubah reka bentuk, bukan prompt.</strong> Apabila sesuatu perlu diubah, kemas kini dalam Think4Ever dan bina semula. Reka bentuk kekal sebagai sumber kebenaran.</p>
<p class="mt-4"><strong>Pastikan ringkasan sentiasa terkini.</strong> Salin semula setiap kali Anda mengubah reka bentuk atau bertukar projek, atau ejen akan bekerja daripada versi lama.</p>
<p class="mt-4"><strong>Perlakukan token seperti kata laluan.</strong> Jauhkannya daripada kod dan tangkapan skrin, dan batalkan mana-mana yang bocor.</p>
<p class="mt-4"><strong>Gunakan setiap alat untuk apa yang terbaik dilakukannya.</strong> Ejen AI lebih banyak berbanding sebelum ini. Kerjanya ialah mengetahui yang mana sesuai bagi setiap tugasan dan menyambungkannya. Think4Ever menjadikan sambungan itu mudah dan memastikan konteks tidak hilang.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Cuba sendiri</h2>
<p>Pilih satu alat dalaman yang telah lama Anda tangguhkan. Reka bentuknya dalam Think4Ever, sambungkan ejen pengekodan kegemaran Anda dan biarkan ia membina daripada ringkasan itu. Anda boleh <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">mulakan percuma</a>, dengan 500 kredit.</p>
<p class="mt-4">Mahu persediaan langkah demi langkah? Lihat tutorial kami, <a href="/ms/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Reka bentuk dalam Think, Kod dalam Codex</a>. Langkah yang sama berfungsi untuk Cursor.</p>
</section>
</div>
