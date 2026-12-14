---
unlisted: true
title: "Cara: Pindahkan Aplikasi Emergent Anda ke Think4Ever dan jana laporan Production Hardening"
seoTitle: "Pindahkan Aplikasi Emergent Anda ke Think4Ever: Production Hardening"
date: "2026-12-09"
description: "Bawa aplikasi yang dibina dengan Emergent ke Think4Ever. Sambungkan pangkalan data MongoDB milik Anda, terbitkan dengan HTTPS, kemudian jalankan semakan Production Hardening sebelum pengguna sebenar tiba."
author: 'Sunil'
category: "Migrasi"
readTime: "11 min bacaan"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Gambaran Keseluruhan</h2>

<p class="mt-4">Anda kini boleh membawa aplikasi yang Anda bina dengan Emergent ke Think4Ever. Ia ialah aplikasi web dengan pelayan sendiri dan pangkalan data MongoDB. <strong>Anda membawa kod, memberi alamat pangkalan data milik Anda sendiri dan menekan Publish.</strong> Kira-kira seminit kemudian aplikasi itu dalam talian pada alamatnya sendiri, halaman dan pelayannya bersama, dan selepas itu Anda mengubahnya di sini.</p>

<p class="mt-4">Panduan ini mengikuti satu contoh, papan tugas untuk sebuah pasukan.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Apa yang Anda perlukan:</strong> kod aplikasi Anda dalam repositori GitHub (Emergent menyimpannya di sana), dan pangkalan data MongoDB milik Anda sendiri. Yang percuma di MongoDB Atlas sudah mencukupi.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Apa yang Think4Ever lakukan sendiri</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mengenali bahawa aplikasi dibuat dengan Emergent, dengan bahagian web dan bahagian pelayannya.</li>
<li>Mencari pakej yang benar-benar digunakan oleh bahagian pelayan, dan memasangnya.</li>
<li>Menjalankan bahagian pelayan pada alamat yang sama dengan halaman, seperti cara ia berjalan dalam Emergent.</li>
<li>Memilih nama pangkalan data, dan membuat rahsia yang digunakan aplikasi untuk menandatangani log masuknya.</li>
<li>Menyemak alamat pangkalan data Anda sebelum apa-apa dibina.</li>
<li>Membina aplikasi, memberinya alamat dengan HTTPS dan meletakkannya dalam talian.</li>
<li>Bertanya aplikasi yang diterbitkan sama ada bahagian pelayannya bermula dan sama ada pangkalan data menjawab, dan memberitahu Anda.</li>
</ul>

<p class="mt-4">Daftar untuk Think4Ever di <a href="/ms/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> sebelum Anda bermula.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Apa yang berpindah, dan apa yang kekal</h2>

<p class="mt-4">Sebahagian aplikasi Anda berpindah bersama kod. Yang lain kekal dalam Emergent, dan Anda menggantikannya dengan sesuatu milik Anda sendiri.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Bahagian aplikasi Anda</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Selepas perpindahan</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kod aplikasi, bahagian web dan bahagian pelayan</td>
<td class="py-3 px-4 text-gray-800">Dalam projek Think4Ever Anda. Anda mengubahnya di sini mulai sekarang.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Pangkalan data</td>
<td class="py-3 px-4 text-gray-800">Pangkalan data MongoDB milik Anda sendiri. Aplikasi menyediakan apa yang diperlukannya di sana dengan sendiri.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Rekod dan fail yang dimuat naik yang ada dalam Emergent</td>
<td class="py-3 px-4 text-gray-800">Ia kekal di sana: Emergent tidak membenarkan pangkalan datanya dicapai dari luar. Pangkalan data baharu bermula kosong.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kunci AI Emergent</td>
<td class="py-3 px-4 text-gray-800">Ia hanya berfungsi di dalam Emergent. Anda memasukkan kunci milik sendiri daripada perkhidmatan AI yang digunakan aplikasi Anda; tetingkap menyatakan yang mana.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Log masuk melalui halaman Emergent sendiri</td>
<td class="py-3 px-4 text-gray-800">Halaman itu milik Emergent dan tidak dipindahkan. Minta ejen di sini menambah log masuk milik Anda sendiri.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 1: Keluarkan kod daripada Emergent</h2>

<p class="mt-4">Emergent menyerahkan keseluruhan projek melalui GitHub. Anda melakukannya sekali.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dalam Emergent buka projek Anda. Tekan butang <strong>+</strong> di bawah kiri kotak mesej dan pilih <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Menu + dalam Emergent dengan Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Benarkan Emergent menggunakan akaun GitHub Anda, pilih atau cipta repositori, dan tekan <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Repositori kini berada dalam akaun GitHub Anda. Anda memerlukan alamatnya dalam langkah 3. Jika Anda lebih suka fail, buka repositori di GitHub dan pilih <strong>Code</strong>, kemudian <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> ialah sebahagian daripada pelan berbayar Emergent. Pada pelan percuma Emergent menunjukkan fail tetapi tidak menyerahkannya.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 2: Dapatkan pangkalan data</h2>

<p class="mt-4">Dalam Emergent, pangkalan data aplikasi Anda dijaga oleh Emergent. Di sini aplikasi menggunakan pangkalan data MongoDB milik Anda. Jika Anda sudah mempunyai satu, ambil rentetan sambungannya dan teruskan ke langkah 3. Jika belum, yang percuma mengambil masa beberapa minit:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> cipta akaun dan kluster, dan pilih <strong>Free</strong>. MongoDB Atlas mencipta pengguna pangkalan data untuk Anda dan menunjukkan kata laluannya sekali sahaja: simpannya.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Buka <strong>Network Access</strong>, tekan <strong>Add IP Address</strong>, masukkan <code>0.0.0.0/0</code> dan tekan <strong>Confirm</strong>. Aplikasi Anda berjalan pada hos yang tidak mempunyai alamat tetap, jadi pangkalan data mesti menerima sambungan dari mana-mana; nama pengguna dan kata laluan yang melindunginya.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry dalam MongoDB Atlas dengan 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Buka kluster Anda, tekan <strong>Connect</strong>, pilih <strong>Drivers</strong> dan salin rentetan sambungan. Letakkan kata laluan pengguna pangkalan data di tempat <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="Menyambung ke kluster dengan rentetan sambungan Drivers" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 3: Bawa kod ke dalam Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dalam Think4Ever tekan <strong>Create New Project</strong>. Pada skrin pertama pilih <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Pilih Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Pilih dari mana kod datang: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> untuk yang peribadi, atau <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Pilih dari mana kod datang" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tampal alamat repositori, atau pilih ZIP, dan tekan <strong>Import</strong>. Import mengambil masa beberapa saat.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Muat naik projek Anda sebagai ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 4: Terbitkan</h2>

<p class="mt-4">Apabila kod masuk, tetingkap <strong>Publish App</strong> terbuka sendiri. Baris pertama menyatakan apa yang ditemuinya: aplikasi React dengan pelayan Python, dibuat dengan Emergent, dengan MongoDB. Di bawahnya tetingkap menyatakan apa yang tidak ikut serta. Ia meminta satu perkara.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Tetingkap Publish App sebelum rentetan sambungan dimasukkan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pilih alamat. Satu nama sudah diisi; ubahnya jika mahu. Baris di bawah medan menyatakan serta-merta sama ada alamat itu bebas.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Tampal rentetan sambungan dari langkah 2 ke dalam <strong>MongoDB connection string</strong>. Ia terus ke tempat aplikasi Anda berjalan; Think4Ever tidak menyimpannya.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tekan <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Tetingkap Publish App dengan rentetan sambungan dimasukkan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Rentetan sambungan diperiksa sebelum apa-apa dibina. Jika pemegang tempat kata laluan masih ada di dalamnya, atau ia ialah alamat yang digunakan Emergent di dalam mesinnya sendiri, tetingkap menyatakannya serta-merta dan tiada apa diterbitkan.</p>

<p class="mt-4">Tetingkap menunjukkan setiap langkah. Ia mengambil masa kira-kira seminit. Anda boleh menutup tetingkap; penerbitan diteruskan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Kemajuan penerbitan: menyediakan, membaca, menghantar, membina, dalam talian" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 5: Aplikasi Anda dalam talian</h2>

<p class="mt-4">Tetingkap menunjukkan alamat. Di bawahnya Think4Ever menyatakan apa yang ditemuinya apabila bertanya aplikasi yang diterbitkan: bahagian pelayan menjawab, dan begitu juga pangkalan datanya.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Aplikasi dalam talian dan pelayan serta pangkalan datanya menjawab" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jika pangkalan data tidak menjawab, tempat yang sama menyatakan sebabnya dan apa yang perlu diubah, selalunya peraturan langkah 2 di bawah <strong>Network Access</strong>, atau kata laluan dalam rentetan sambungan.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Papan tugas pada alamat barunya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikasi pada alamat barunya.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 6: Ubah aplikasi</h2>

<p class="mt-4">Tekan butang <strong>Dev Mode</strong>. Fail aplikasi Anda berada di kanan, sembang dengan ejen pembangun di kiri, dan bahagian atas halaman menunjukkan di mana aplikasi dalam talian.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode dengan sembang ejen pembangun dan fail aplikasi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Minta perubahan dengan kata-kata Anda sendiri, seperti yang Anda lakukan dalam Emergent. Nyatakan perubahan dan bahawa Anda mahu ia dalam talian, dalam satu mesej:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Tambah keutamaan pada tugas: Low, Normal atau High. Pilihnya semasa menambah tugas (Normal secara lalai), simpan bersama tugas dan tunjukkan di sebelah pemilik dalam senarai. Kemudian kemas kini aplikasi langsung.</p>
</blockquote>

<p class="mt-4">Ejen mula-mula menunjukkan apa yang akan dilakukannya. <strong>Tiada apa berubah sehingga Anda menekan Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Pelan ejen, dengan Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kemudian ia mengubah kod dan mengemas kini aplikasi langsung. Perubahan ini menyentuh kedua-dua bahagian aplikasi: bahagian pelayan kini menyimpan keutamaan bersama setiap tugas, dan bahagian web memintanya dan menunjukkannya. Dalam contoh ini ia mengambil masa kira-kira dua minit.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Ejen melaporkan perubahan pada bahagian pelayan dan bahagian web" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Papan tugas dengan medan keutamaan baharu" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikasi pada alamatnya, dengan perubahan.</figcaption>
</figure>

<p class="mt-4">Jika Anda meminta perubahan tanpa meminta ia dalam talian, ejen hanya mengubah kod. Letakkan dalam talian kemudian dengan <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 7: Uji aplikasi</h2>

<p class="mt-4">Tanya dalam sembang yang sama:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Uji aplikasi langsung: tambah tugas dengan tajuk "Call the supplier", pemilik "Anna", sebarang tarikh akhir dan keutamaan High. Semak bahawa ia muncul dalam senarai dengan keutamaannya, kemudian tandakan selesai dan semak bahawa ia dikira di bawah Done.</p>
</blockquote>

<p class="mt-4">Ejen penguji membuka aplikasi terbitan Anda dalam pelayarnya sendiri, mengklik melaluinya seperti yang dilakukan seseorang dan melaporkan apa yang berfungsi dan apa yang tidak. Masalah yang ditemuinya disimpan sebagai isu yang boleh Anda serahkan kepada ejen pembangun.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Ejen penguji mengklik melalui aplikasi langsung dan melaporkan hasilnya" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Penguji bekerja pada aplikasi yang dalam talian, jadi terbitkan perubahan sebelum Anda meminta ujiannya.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 8: Mula, henti dan kemas kini</h2>

<p class="mt-4">Semuanya dalam satu tetingkap, <strong>Publish App</strong>. Dalam Dev Mode ia berada dalam menu <strong>Run</strong>; dalam Design Mode ia di bawah <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Anda mahu</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Lakukan ini</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mulakan aplikasi (letakkan dalam talian)</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Letakkan perubahan kod dalam talian</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Update the app</strong>, atau minta ejen: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Hentikan aplikasi</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mulakannya semula selepas berhenti</td>
<td class="py-3 px-4 text-gray-800">Tampal rentetan sambungan sekali lagi dan tekan <strong>Publish</strong>. Alamat dan nama pangkalan data diingati, jadi rekod Anda ada di sana</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kembali ke keadaan fail yang terdahulu</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Versions</strong> dan pilih yang Anda mahu</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lihat sebab kemas kini tidak selesai</td>
<td class="py-3 px-4 text-gray-800">Tetingkap menunjukkan sebabnya. <strong>Show the build log</strong> membuka keseluruhan log</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Gunakan domain Anda sendiri</td>
<td class="py-3 px-4 text-gray-800">Taip di bawah <strong>Your own domain</strong> dan tekan <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tukar pangkalan data atau kunci perkhidmatan lain</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, kemudian <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> bertanya dahulu. Alamat berhenti menjawab dalam masa kira-kira setengah minit. Projek, kod dan rekod dalam pangkalan data Anda tidak disentuh.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Pengesahan Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Untuk memulakan aplikasi semula, tampal rentetan sambungan dan tekan <strong>Publish</strong>. Think4Ever tidak menyimpan rentetan sambungan, jadi ia memintanya sekali lagi; alamat diingati.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App selepas aplikasi dikeluarkan daripada talian" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 9: Apa yang berfungsi secara berbeza di sini</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Bahagian pelayan aplikasi Anda berfungsi semasa ia menjawab permintaan. Tugas yang dijalankannya pada pemasa sendiri, atau sambungan langsung yang dikekalkannya terbuka, tidak berjalan di sini; tetingkap menyatakannya sebelum Anda menerbitkan apabila aplikasi Anda mempunyainya.</li>
<li>Fail yang disimpan aplikasi Anda pada cakera pelayannya bersifat sementara di sini. Muat naik yang mesti kekal memerlukan perkhidmatan storan; ejen boleh menambahnya.</li>
<li>Kunci yang dibaca bahagian pelayan semasa bermula ditunjukkan dalam tetingkap sebagai medan tersendiri. Masukkannya sebelum Anda menerbitkan: tanpanya bahagian pelayan mungkin tidak bermula, dan tetingkap kemudian menamakan kunci itu.</li>
</ul>

<p class="mt-4">Bahagian pelayan yang membawa pustaka sangat berat (pembelajaran mesin, pelayar) boleh terlalu besar untuk berjalan di sini. Tetingkap menyatakannya, dengan saiznya.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 10: Ukuhkan aplikasi Anda untuk pengeluaran</h2>

<p class="mt-4">Aplikasi Anda dalam talian dan Anda telah mengujinya. Sebelum memberi alamat kepada pengguna sebenar, semak sama ada kod itu sedia untuk mereka. Emergent memberi Anda aplikasi yang berfungsi dengan cepat; Production Hardening memberitahu apa yang diperlukan untuk menjalankannya dengan selamat dan boleh dipercayai.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Apa yang dilakukan Production Hardening</h3>

<p class="mt-4">Ia menyemak kod Anda berdasarkan senarai semak kesediaan pengeluaran yang merangkumi sembilan tonggak: Keselamatan; Konfigurasi &amp; Persekitaran; Kebolehpercayaan &amp; Pengendalian Ralat; Data &amp; Pangkalan Data; Kebolehperhatian; Prestasi &amp; Kebolehskalaan; Binaan, Penempatan &amp; Operasi; Ujian &amp; Kualiti; dan Privasi &amp; Pematuhan. Anda mendapat tiga perkara:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Production Readiness Score dan gred,</li>
<li>keputusan bagi setiap semakan, dengan bukti yang ditemuinya dalam kod Anda,</li>
<li>permintaan pembetulan yang boleh Anda serahkan kepada ejen pembangun Think4Ever atau ejen pengekodan Anda sendiri.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Laporan Production Hardening: skor kesediaan, teknologi yang dikesan dan semakan pertama tonggak Keselamatan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Baca lebih lanjut tentang laporan, tonggak dan semakannya dalam <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentasi Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Mulakan semakan</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pada skrin orientasi Think4Ever, pilih <strong>Production Hardening</strong>.</li>
<li>Import kod yang sama yang Anda pindahkan tadi: tampal URL GitHub awam (Anda boleh memilih cabang) atau muat naik ZIP. Jika repositori yang dicipta Emergent untuk Anda bersifat peribadi, muat turunnya sebagai ZIP daripada GitHub (<strong>Code → Download ZIP</strong>) dan muat naik itu. Repositori peribadi mesti diimport sebagai ZIP.</li>
<li>Think4Ever mengesan tindanan teknologi (untuk aplikasi ini, bahagian web React dengan pelayan Python dan MongoDB) dan menganalisis kod untuk memetakan aliran perniagaan, peranan dan kebenaran, serta objek data. Semakan bermula setelah peta ini siap.</li>
<li>Satu ejen penyemak bagi setiap tonggak menjalankan semakannya, dan Anda boleh menyaksikan kemajuan tonggak demi tonggak. Anda boleh menutup tetingkap; semakan terus berjalan.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang diperiksa oleh penyemak</h3>

<p class="mt-4">Setiap penyemak menerima ringkasan konsep, profil teknologi, pepohon fail ruang kerja, dan fail utama seperti manifes kebergantungan, Dockerfile, konfigurasi CI, README dan titik masuk. Ia boleh meminta lebih banyak fail, sehingga tiga pusingan lapan fail. Nilai dalam fail <code>.env</code> digantikan dengan nama pemboleh ubah sahaja, fail melebihi 400 KB tidak pernah dibaca, dan keseluruhan repositori tidak pernah dihantar kepada model.</p>

<p class="mt-4">Semakan hanya berfungsi pada salinan kod dalam ruang kerja Think4Ever Anda. Ia tidak pernah menyambung ke komputer Anda atau repositori asal. Ringkasan larian dan setiap keputusan, dengan bukti dan cadangannya, disimpan bersama projek Anda.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Rahsia Anda kekal di luar semakan.</strong> Rentetan sambungan MongoDB Anda tidak pernah disimpan oleh Think4Ever, dan sebarang kunci dalam fail <code>.env</code> dikurangkan kepada namanya sebelum apa-apa dihantar kepada model.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Baca laporan</h3>

<p class="mt-4">Setiap semakan berakhir dengan satu daripada empat status:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Maksudnya</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Penyemak menemui bukti bahawa semakan dipenuhi.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Dipenuhi sebahagian. Membawa keterukan yang memberitahu seberapa segera ia perlu ditangani.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Tidak dipenuhi. Membawa keterukan (lalai bagi semakan, yang boleh dilaraskan penyemak untuk penemuan tertentu).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Semakan tidak boleh terpakai pada tindanan yang dikesan, jadi ia dilangkau sebelum mana-mana penyemak berjalan. Semakan yang berakhir tanpa keputusan direkodkan sebagai ralat dan turut disenaraikan di sini.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Setiap keputusan menerangkan alasannya dan memetik fail dan julat baris yang tepat yang menjadi asasnya, supaya Anda boleh membuka kod dan melihat sendiri masalahnya. Gunakan penapis di atas senarai semak untuk menunjukkan hanya semakan yang gagal, amaran, lulus atau tidak terpakai. Mulakan dengan <strong>Failed</strong>.</p>

<p class="mt-4">Pengepala laporan meringkaskan larian: skor dan gred, kiraan bagi setiap status, ringkasan dalam bahasa mudah tentang isu paling mendesak, bila larian bermula dan berapa lama ia mengambil masa, tindanan yang dikesan, bilangan fail yang diimbas, serta model dan bilangan panggilan model yang digunakan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cara skor dikira</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Skor = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Hasilnya dibundarkan kepada nombor bulat. Semakan tidak terpakai dan semakan tanpa keputusan ditinggalkan, jadi aplikasi kecil tidak dihukum kerana ciri yang tidak dimilikinya. Keterukan tidak mengubah skor; ia hanya menentukan susunan Anda membetulkan perkara. Contohnya, 25 lulus, 6 amaran dan 4 gagal memberi 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Betulkan penemuan</h3>

<p class="mt-4">Anda boleh membetulkan semuanya sekali gus atau satu penemuan pada satu masa:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> menyerahkan semua semakan yang gagal serta amaran keterukan kritikal dan tinggi, sehingga 12 pada satu masa.</li>
<li><strong>Fix this check</strong>, di sebelah mana-mana keputusan, menyerahkan hanya satu penemuan itu.</li>
</ul>

<p class="mt-4">Dengan cara mana pun, Anda kemudian memilih siapa yang membuat pembetulan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pilihan 1: Ejen pembangun Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Ejen membaca fail yang dipetik sebagai bukti.</li>
<li>Sebelum mengubah apa-apa, ia menunjukkan pelan: setiap fail yang akan dicipta, dikemas kini atau dipadam, apa yang dilakukan setiap perubahan, dan semakan mana yang ditangani oleh perubahan itu.</li>
<li>Tekan <strong>Confirm &amp; Apply</strong> untuk meneruskan, atau <strong>Reject</strong> untuk membuang pelan. Tiada apa berubah sehingga Anda mengesahkan.</li>
</ol>

<p class="mt-4">Pilihan ini menggunakan kredit platform. Ejen menulis terus ke fail dalam ruang kerja Think4Ever Anda dan menjalankan ujian atau lint sedia ada projek selepas itu, jika ada. Ia tidak membuka pull request atau komit untuk Anda; komit dan tolak daripada tetingkap Version Control (GitHub, GitLab atau Bitbucket). Kemudian tekan <strong>Update the app</strong> dalam tetingkap <strong>Publish App</strong> (atau minta ejen meletakkan perubahan dalam talian) supaya pembetulan sampai ke alamat langsung Anda.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pilihan 2: Ejen pengekodan Anda sendiri (MCP)</h3>

<p class="mt-4">Salin permintaan pembetulan ke dalam Claude Code, Cursor atau Codex. Ia mengandungi penemuan, bukti, pembetulan yang disyorkan, dan panggilan thinkMCP yang boleh digunakan alat Anda untuk mengambil keputusan penuh dan peraturan penggredan. Alat Anda menyunting salinan kod tempatan Anda di bawah langganannya sendiri, jadi tiada kredit Think4Ever digunakan.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Penting:</strong> semakan sentiasa mengaudit salinan kod dalam ruang kerja Think4Ever Anda. Jika Anda membetulkan secara tempatan, import semula kod atau tulis kembali melalui API fail sebelum menjalankan semakan semula. Jika tidak, larian seterusnya akan menggredkan kod lama.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Sahkan dan kekalkan keadaan terukuh</h3>

<p class="mt-4">Tiada langkah pengesahan berasingan: semakan seterusnya ialah pengesahan. Tekan <strong>Run again</strong> selepas setiap pusingan pembetulan dan sebelum setiap keluaran. Ini mengesan regresi seperti rahsia yang menyelinap kembali ke dalam kod atau semakan kebenaran yang telah dibuang. Larian terdahulu kekal dalam sejarah semakan supaya Anda boleh membandingkan skor dari semasa ke semasa, dan <strong>PDF</strong> mengeksport mana-mana laporan untuk dikongsi dengan pasukan atau pelanggan Anda.</p>

<p class="mt-4">Production Hardening membaca kod tetapi tidak membina, menjalankan atau menguji aplikasi. Dua perkara melengkapinya:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ejen penguji (lihat Uji aplikasi) menguji aplikasi langsung selepas pembetulan diterbitkan.</li>
<li>Ujian penembusan sebelum keluaran utama, kerana ujian penembusan menyerang aplikasi yang sedang berjalan, yang tidak dapat dilakukan oleh semakan statik.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang perlu diteliti dalam aplikasi Emergent</h3>

<p class="mt-4">Beberapa bahagian perpindahan ini patut diberi perhatian tambahan apabila Anda membaca laporan:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Pangkalan data.</strong> Peraturan rangkaian MongoDB Anda terbuka kepada <code>0.0.0.0/0</code>, jadi nama pengguna dan kata laluan pangkalan data yang melindunginya. Anggap sebarang penemuan tentang cara rentetan sambungan atau bukti kelayakan dikendalikan sebagai mendesak.</li>
<li><strong>Log masuk.</strong> Halaman log masuk Emergent tidak berpindah bersama aplikasi Anda. Jika Anda meminta ejen pembangun menambah milik Anda sendiri, penemuan Keselamatan akan menunjukkan sama ada laluan dan data benar-benar dilindungi olehnya.</li>
<li><strong>Muat naik dan kerja latar belakang.</strong> Fail yang disimpan pada cakera pelayan bersifat sementara, dan tugas berasaskan pemasa tidak berjalan (Langkah 9). Penemuan Kebolehpercayaan dan Data dalam bidang ini biasanya bermaksud menambah perkhidmatan storan atau memindahkan kerja.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Baik untuk diketahui</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ia tidak menggantikan imbasan keselamatan platform Anda sendiri. Teruskan menggunakannya; Production Hardening menambah lapan tonggak lain dan berfungsi pada kod daripada mana-mana sumber.</li>
<li>Laporan bukan pensijilan SOC 2. Ia ialah bukti tentang apa yang disemak dan apa yang ditemui. SOC 2 ialah perakuan daripada juruaudit bebas. Semakan SEC-03, SEC-09, PRIV-01 dan PRIV-02 merangkumi kawalan yang diperiksa oleh semakan SOC 2 dan GDPR.</li>
<li>Automasikannya. Mulakan larian dengan <code>POST /v1/projects/{id}/hardening/run</code> menggunakan token akses dengan skop <code>agents:submit</code> (membaca semakan memerlukan <code>projects:read</code>). Token boleh dihadkan kepada projek tertentu. <code>get_hardening_checklist</code> dengan <code>include_instructions</code> mengembalikan senarai semak dan peraturan penggredan melalui API atau MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Petua dan Soalan Lazim</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bolehkah saya memindahkan aplikasi Emergent saya pada pelan percuma?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p><strong>Save to GitHub</strong> Emergent ialah sebahagian daripada pelan berbayarnya. Pada pelan percuma Emergent menunjukkan fail tetapi tidak menyerahkannya, jadi Anda tidak boleh mengeluarkan kod melalui GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah rekod dan fail yang dimuat naik saya ikut bersama?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Emergent tidak membenarkan pangkalan datanya dicapai dari luar, jadi rekod dan fail yang dimuat naik kekal di sana. Pangkalan data MongoDB baharu bermula kosong, dan aplikasi menyediakan apa yang diperlukannya di dalamnya dengan sendiri.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mengapa pangkalan data menerima sambungan daripada 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Aplikasi Anda berjalan pada hos yang tidak mempunyai alamat tetap, jadi pangkalan data mesti menerima sambungan dari mana-mana. Nama pengguna dan kata laluan pangkalan data yang melindunginya.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah Think4Ever menyimpan rentetan sambungan saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Ia terus ke tempat aplikasi Anda berjalan. Itulah sebabnya Think4Ever memintanya semula apabila Anda memulakan aplikasi selepas berhenti.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Log masuk saya datang daripada Emergent. Apa sekarang?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Halaman log masuk Emergent milik Emergent dan tidak dipindahkan. Minta ejen pembangun dalam Think4Ever menambah log masuk milik Anda sendiri.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Bersedia membawa aplikasi Anda?</strong> Mulakan secara percuma di <a href="/ms/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, pilih <strong>Analyze existing code</strong>, dan bawa projek Emergent Anda.</p>
</section>
