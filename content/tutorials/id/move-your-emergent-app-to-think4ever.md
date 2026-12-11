---
unlisted: true
title: "Cara: Memindahkan Aplikasi Emergent Anda ke Think4Ever dan membuat laporan Production Hardening"
seoTitle: "Cara Memindahkan Aplikasi Emergent Anda ke Think4Ever dan membuat laporan Production Hardening"
date: "2026-12-09"
description: "Bawa aplikasi yang dibangun dengan Emergent ke Think4Ever. Hubungkan database MongoDB milik Anda sendiri, publikasikan dengan HTTPS, lalu teruskan mengubah dan mengujinya di sini. Jalankan tinjauan Production Hardening sebelum pengguna sungguhan datang."
author: 'Sunil'
category: "Migrasi"
readTime: "11 menit baca"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ikhtisar</h2>

<p class="mt-4">Sekarang Anda dapat membawa aplikasi yang Anda bangun dengan Emergent ke Think4Ever. Aplikasi ini adalah aplikasi web dengan server sendiri dan database MongoDB. <strong>Anda membawa kodenya, memberikan alamat database milik Anda sendiri, lalu menekan Publish.</strong> Sekitar satu menit kemudian aplikasi sudah online di alamatnya sendiri, halaman dan servernya bersama-sama, dan sejak itu Anda mengubahnya di sini.</p>

<p class="mt-4">Panduan ini mengikuti satu contoh, yaitu papan tugas untuk sebuah tim.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Yang Anda butuhkan:</strong> kode aplikasi Anda di repositori GitHub (Emergent menyimpannya di sana), dan database MongoDB milik Anda sendiri. Paket gratis di MongoDB Atlas sudah cukup.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Yang dilakukan Think4Ever secara otomatis</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mengenali bahwa aplikasi dibuat dengan Emergent, beserta bagian web dan bagian servernya.</li>
<li>Mencari paket mana yang benar-benar dipakai bagian server, lalu memasangnya.</li>
<li>Menjalankan bagian server di alamat yang sama dengan halamannya, seperti saat berjalan di Emergent.</li>
<li>Memilih nama database, dan membuat rahasia yang dipakai aplikasi untuk menandatangani proses masuk.</li>
<li>Memeriksa alamat database Anda sebelum apa pun dibangun.</li>
<li>Membangun aplikasi, memberinya alamat dengan HTTPS, dan membuatnya online.</li>
<li>Menanyakan kepada aplikasi yang sudah dipublikasikan apakah bagian servernya sudah berjalan dan apakah database menjawab, lalu memberi tahu Anda.</li>
</ul>

<p class="mt-4">Daftar ke Think4Ever di <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> sebelum Anda mulai.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Apa yang pindah, dan apa yang tetap</h2>

<p class="mt-4">Sebagian aplikasi Anda ikut pindah bersama kode. Sebagian lain tetap di Emergent, dan Anda menggantinya dengan milik Anda sendiri.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Bagian aplikasi Anda</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Setelah pemindahan</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kode aplikasi, bagian web dan bagian server</td>
<td class="py-3 px-4 text-gray-800">Di proyek Think4Ever Anda. Mulai sekarang Anda mengubahnya di sini.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Database</td>
<td class="py-3 px-4 text-gray-800">Database MongoDB milik Anda sendiri. Aplikasi menyiapkan sendiri apa yang dibutuhkannya di sana.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Data dan berkas unggahan yang ada di Emergent</td>
<td class="py-3 px-4 text-gray-800">Semuanya tetap di sana: Emergent tidak mengizinkan databasenya diakses dari luar. Database baru dimulai dalam keadaan kosong.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kunci AI Emergent</td>
<td class="py-3 px-4 text-gray-800">Hanya berfungsi di dalam Emergent. Anda memasukkan kunci milik Anda sendiri dari layanan AI yang dipakai aplikasi Anda; jendela menyebutkan layanan yang mana.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Proses masuk lewat halaman Emergent sendiri</td>
<td class="py-3 px-4 text-gray-800">Halaman itu milik Emergent dan tidak dipindahkan. Minta agen di sini untuk menambahkan proses masuk milik Anda sendiri.</td>
</tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 1: Ambil kode dari Emergent</h2>

<p class="mt-4">Emergent menyerahkan seluruh proyek lewat GitHub. Anda melakukannya satu kali.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di Emergent, buka proyek Anda. Tekan tombol <strong>+</strong> di kiri bawah kotak pesan dan pilih <strong>Save to GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-1.jpg" alt="Menu + di Emergent dengan Save to GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Izinkan Emergent memakai akun GitHub Anda, pilih atau buat repositori, lalu tekan <strong>Save</strong>.</li>
</ol>

<p class="mt-4">Repositori kini ada di akun GitHub Anda. Anda memerlukan alamatnya di langkah 3. Jika Anda lebih suka berkas, buka repositori di GitHub dan pilih <strong>Code</strong>, lalu <strong>Download ZIP</strong>.</p>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Save to GitHub</strong> adalah bagian dari paket berbayar Emergent. Di paket gratis, Emergent menampilkan berkas tetapi tidak menyerahkannya.</p>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 2: Siapkan database</h2>

<p class="mt-4">Di dalam Emergent, database aplikasi Anda dikelola oleh Emergent. Di sini aplikasi memakai database MongoDB milik Anda. Jika Anda sudah punya, ambil connection string-nya dan lanjut ke langkah 3. Jika belum, database gratis hanya butuh beberapa menit:</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di <a href="https://cloud.mongodb.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cloud.mongodb.com</a> buat akun dan cluster, lalu pilih <strong>Free</strong>. MongoDB Atlas membuatkan pengguna database untuk Anda dan menampilkan passwordnya satu kali saja: simpanlah.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Buka <strong>Network Access</strong>, tekan <strong>Add IP Address</strong>, masukkan <code>0.0.0.0/0</code> dan tekan <strong>Confirm</strong>. Aplikasi Anda berjalan di host yang tidak memiliki alamat tetap, jadi database harus menerima koneksi dari mana saja; nama pengguna dan password-lah yang melindunginya.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-2.jpg" alt="Add IP Access List Entry di MongoDB Atlas dengan 0.0.0.0/0" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Buka cluster Anda, tekan <strong>Connect</strong>, pilih <strong>Drivers</strong> dan salin connection string-nya. Ganti <code>&lt;db_password&gt;</code>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-3.jpg" alt="dengan password pengguna database." class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 3: Bawa kode ke Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di Think4Ever, tekan <strong>Create New Project</strong>. Di layar pertama, pilih <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-4.jpg" alt="Pilih Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Pilih dari mana kode berasal: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> untuk repositori privat, atau <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-5.jpg" alt="Pilih dari mana kode berasal" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tempel alamat repositori, atau pilih ZIP, lalu tekan <strong>Import</strong>. Impor memakan waktu beberapa detik.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-6.jpg" alt="Unggah proyek Anda sebagai ZIP" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 4: Publikasikan</h2>

<p class="mt-4">Saat kode sudah masuk, jendela <strong>Publish App</strong> terbuka sendiri. Baris pertama menyebutkan apa yang ditemukan: aplikasi React dengan server Python, dibuat dengan Emergent, dengan MongoDB. Di bawahnya jendela menyebutkan apa yang tidak ikut pindah. Jendela meminta satu hal.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-7.jpg" alt="Jendela Publish App sebelum connection string dimasukkan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pilih alamat. Sebuah nama sudah terisi; ubah jika Anda mau. Baris di bawah kolom langsung menunjukkan apakah alamat itu masih tersedia.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Tempel connection string dari langkah 2 ke <strong>MongoDB connection string</strong>. Connection string langsung menuju tempat aplikasi Anda berjalan; Think4Ever tidak menyimpannya.</li>
</ol>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tekan <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-8.jpg" alt="Jendela Publish App dengan connection string yang sudah dimasukkan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Connection string diperiksa sebelum apa pun dibangun. Jika placeholder password masih ada di dalamnya, atau jika itu adalah alamat yang dipakai Emergent di dalam mesinnya sendiri, jendela langsung memberi tahu dan tidak ada yang dipublikasikan.</p>

<p class="mt-4">Jendela menampilkan setiap langkah. Prosesnya memakan waktu sekitar satu menit. Anda dapat menutup jendela; publikasi tetap berlanjut.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-9.jpg" alt="Kemajuan publikasi: menyiapkan, membaca, mengirim, membangun, online" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 5: Aplikasi Anda online</h2>

<p class="mt-4">Jendela menampilkan alamat. Di bawahnya Think4Ever menyebutkan apa yang ditemukannya saat bertanya kepada aplikasi yang dipublikasikan: bagian server menjawab, begitu pula databasenya.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-10.jpg" alt="Aplikasi online dan server serta databasenya menjawab" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jika database tidak menjawab, tempat yang sama menyebutkan alasannya dan apa yang harus diubah, paling sering aturan di langkah 2 di bawah <strong>Network Access</strong>, atau password di connection string.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-11.jpg" alt="Papan tugas di alamat barunya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikasi di alamat barunya.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 6: Ubah aplikasi</h2>

<p class="mt-4">Tekan tombol <strong>Dev Mode</strong> . File aplikasi Anda ada di kanan, chat dengan agen developer ada di kiri, dan bagian atas halaman menunjukkan di mana aplikasi online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-12.jpg" alt="Dev Mode dengan chat agen developer dan berkas aplikasi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Minta perubahan dengan kata-kata Anda sendiri, seperti yang Anda lakukan di Emergent. Sebutkan perubahannya dan bahwa Anda ingin perubahan itu online, dalam satu pesan:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Tambahkan prioritas pada tugas: Low, Normal, atau High. Pilih saat menambah tugas (Normal secara default), simpan bersama tugas, dan tampilkan di samping pemilik pada daftar. Lalu perbarui aplikasi live.</p>
</blockquote>

<p class="mt-4">Agen lebih dulu menunjukkan apa yang akan dilakukannya. <strong>Tidak ada yang berubah sampai Anda menekan Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-13.jpg" alt="Rencana agen, dengan Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lalu agen mengubah kode dan memperbarui aplikasi live. Perubahan ini menyentuh kedua bagian aplikasi: bagian server kini menyimpan prioritas bersama setiap tugas, dan bagian web memintanya serta menampilkannya. Dalam contoh ini prosesnya memakan waktu sekitar dua menit.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-14.jpg" alt="Agen melaporkan perubahan pada bagian server dan bagian web" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-15.jpg" alt="Papan tugas dengan kolom prioritas baru" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikasi di alamatnya, dengan perubahan.</figcaption>
</figure>

<p class="mt-4">Jika Anda meminta perubahan tanpa meminta agar dibuat online, agen hanya mengubah kode. Buat online nanti dengan <strong>Update the app</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 7: Uji aplikasi</h2>

<p class="mt-4">Minta di chat yang sama:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Uji aplikasi live: tambahkan tugas dengan judul "Call the supplier", pemilik "Anna", tanggal jatuh tempo apa saja, dan prioritas High. Periksa bahwa tugas muncul di daftar beserta prioritasnya, lalu tandai selesai dan periksa bahwa tugas dihitung di Done.</p>
</blockquote>

<p class="mt-4">Agen penguji membuka aplikasi Anda yang sudah dipublikasikan di browser miliknya sendiri, mengkliknya seperti manusia, dan melaporkan apa yang berfungsi dan apa yang tidak. Masalah yang ditemukannya disimpan sebagai isu yang dapat Anda serahkan kepada agen developer.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-16.jpg" alt="Agen penguji mengklik aplikasi live dan melaporkan hasilnya" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Agen penguji bekerja pada aplikasi yang sedang online, jadi publikasikan perubahan sebelum Anda meminta pengujiannya.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 8: Mulai, hentikan, dan perbarui</h2>

<p class="mt-4">Semuanya ada di satu jendela, <strong>Publish App</strong>. Di Dev Mode jendela itu ada di menu <strong>Run</strong> ; di Design Mode ada di bawah <strong>MCP &amp; Tools</strong>.</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Anda ingin</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Lakukan ini</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Memulai aplikasi (membuatnya online)</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Membuat perubahan kode menjadi online</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Update the app</strong>, atau minta agen: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Menghentikan aplikasi</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Memulai lagi setelah dihentikan</td>
<td class="py-3 px-4 text-gray-800">Tempel connection string sekali lagi dan tekan <strong>Publish</strong>. Alamat dan nama database diingat, sehingga data Anda tetap ada</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kembali ke keadaan berkas sebelumnya</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Versions</strong> dan pilih yang Anda inginkan</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Melihat mengapa pembaruan tidak selesai</td>
<td class="py-3 px-4 text-gray-800">Jendela menampilkan alasannya. <strong>Menampilkan log build</strong> membuka seluruh log</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Memakai domain Anda sendiri</td>
<td class="py-3 px-4 text-gray-800">Ketik di bawah <strong>Your own domain</strong> dan tekan <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mengubah database atau kunci layanan lain</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, lalu <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> bertanya dulu. Alamat berhenti menjawab dalam sekitar setengah menit. Proyek, kode, dan data di database Anda tidak disentuh.</p>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-17.jpg" alt="Konfirmasi Take the app offline?" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Untuk memulai aplikasi lagi, tempel connection string dan tekan <strong>Publish</strong>. Think4Ever tidak menyimpan connection string, jadi Think4Ever menanyakannya sekali lagi; alamatnya diingat.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-18.jpg" alt="Publish App setelah aplikasi dihentikan" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 9: Apa yang bekerja berbeda di sini</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Bagian server aplikasi Anda bekerja selama menjawab permintaan. Job yang dijalankannya dengan timer sendiri, atau koneksi langsung yang dibiarkannya terbuka, tidak berjalan di sini; jendela memberi tahu hal itu sebelum Anda mempublikasikan jika aplikasi Anda memilikinya.</li>
<li>Berkas yang disimpan aplikasi Anda di disk servernya bersifat sementara di sini. Unggahan yang harus bertahan memerlukan layanan penyimpanan; agen dapat menambahkannya.</li>
<li>Kunci yang dibaca bagian server saat mulai ditampilkan di jendela sebagai kolom tersendiri. Masukkan sebelum Anda mempublikasikan: tanpa kunci itu bagian server mungkin tidak mau mulai, dan jendela kemudian menyebutkan kuncinya.</li>
</ul>

<p class="mt-4">Bagian server yang membawa pustaka sangat berat (machine learning, browser) bisa terlalu besar untuk dijalankan di sini. Jendela memberi tahu hal itu, beserta ukurannya.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 10: Perkuat aplikasi Anda untuk produksi</h2>

<p class="mt-4">Aplikasi Anda sudah online dan sudah Anda uji. Sebelum memberikan alamatnya kepada pengguna sungguhan, periksa apakah kodenya siap bagi mereka. Emergent memberi Anda aplikasi yang berjalan dengan cepat; Production Hardening memberi tahu apa yang diperlukan agar aplikasi itu dapat berjalan dengan aman dan andal.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.1 Apa yang dilakukan Production Hardening</h3>

<p class="mt-4">Alat ini meninjau kode Anda terhadap daftar periksa kesiapan produksi yang mencakup sembilan pilar: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; dan Privacy &amp; Compliance. Anda mendapat tiga hal:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Production Readiness Score dan grade,</li>
<li>vonis untuk setiap pemeriksaan, beserta bukti yang ditemukannya di kode Anda,</li>
<li>permintaan perbaikan yang dapat Anda serahkan kepada agen developer Think4Ever atau agen koding Anda sendiri.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Laporan Production Hardening: skor kesiapan, teknologi yang terdeteksi, dan pemeriksaan pertama pilar Security" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Baca selengkapnya tentang laporan, pilar, dan pemeriksaannya di <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Dokumentasi Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.2 Mulai tinjauan</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di layar onboarding Think4Ever, pilih <strong>Production Hardening</strong>.</li>
<li>Impor kode yang sama dengan yang Anda pindahkan tadi: tempel URL GitHub publik (Anda dapat memilih branch) atau unggah ZIP. Jika repositori yang dibuat Emergent untuk Anda bersifat privat, unduh sebagai ZIP dari GitHub (<strong>Code → Download ZIP</strong>) dan unggah itu. Repositori privat harus diimpor sebagai ZIP.</li>
<li>Think4Ever mendeteksi tech stack (untuk aplikasi ini, bagian web React dengan server Python dan MongoDB) dan menganalisis kode untuk memetakan alur bisnis, peran dan izin, serta objek data. Tinjauan dimulai setelah peta ini siap.</li>
<li>Satu agen peninjau per pilar menjalankan pemeriksaannya, dan Anda dapat memantau kemajuan pilar demi pilar. Anda dapat menutup jendela; tinjauan terus berjalan.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang dilihat para peninjau</h3>

<p class="mt-4">Setiap peninjau menerima ringkasan konsep, profil teknologi, struktur berkas workspace, dan berkas kunci seperti manifes dependensi, Dockerfile, konfigurasi CI, README, dan titik masuk. Peninjau dapat meminta berkas tambahan, hingga tiga putaran masing-masing delapan. Nilai dalam berkas <code>.env</code> diganti dengan nama variabelnya saja, berkas di atas 400 KB tidak pernah dibaca, dan seluruh repositori tidak pernah dikirim ke model.</p>

<p class="mt-4">Tinjauan hanya bekerja pada salinan kode di workspace Think4Ever Anda. Tinjauan tidak pernah terhubung ke komputer Anda atau ke repositori asli. Ringkasan proses dan setiap vonis, beserta bukti dan rekomendasinya, disimpan bersama proyek Anda.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Rahasia Anda tidak ikut ditinjau.</strong> Connection string MongoDB Anda tidak pernah disimpan oleh Think4Ever, dan kunci apa pun di berkas <code>.env</code> dikurangi menjadi namanya saja sebelum apa pun dikirim ke model.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.3 Baca laporannya</h3>

<p class="mt-4">Setiap pemeriksaan berakhir dengan salah satu dari empat status:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Artinya</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Peninjau menemukan bukti bahwa pemeriksaan terpenuhi.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Terpenuhi sebagian. Disertai tingkat keparahan yang memberi tahu seberapa cepat harus ditangani.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Tidak terpenuhi. Disertai tingkat keparahan (nilai default untuk pemeriksaan itu, yang dapat disesuaikan peninjau untuk temuan tertentu).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Pemeriksaan tidak berlaku untuk stack yang terdeteksi, sehingga dilewati sebelum peninjau mana pun dijalankan. Pemeriksaan yang berakhir tanpa vonis dicatat sebagai error dan juga tercantum di sini.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Setiap hasil menjelaskan alasannya dan mengutip berkas serta rentang baris yang menjadi dasarnya, sehingga Anda dapat membuka kode dan melihat sendiri masalahnya. Gunakan filter di atas daftar periksa untuk menampilkan hanya pemeriksaan yang gagal, peringatan, lulus, atau tidak berlaku. Mulailah dengan <strong>Failed</strong>.</p>

<p class="mt-4">Header laporan merangkum prosesnya: skor dan grade, jumlah per status, ringkasan dalam bahasa sederhana tentang masalah paling mendesak, kapan proses dimulai dan berapa lama, stack yang terdeteksi, jumlah berkas yang dipindai, serta model dan jumlah panggilan model yang dipakai.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cara skor dihitung</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Score = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Hasilnya dibulatkan ke bilangan bulat. Pemeriksaan yang tidak berlaku dan yang tanpa vonis tidak dihitung, sehingga aplikasi kecil tidak dihukum karena fitur yang tidak dimilikinya. Tingkat keparahan tidak mengubah skor; hanya menentukan urutan perbaikan. Misalnya, 25 lulus, 6 peringatan, dan 4 gagal menghasilkan 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.4 Perbaiki temuan</h3>

<p class="mt-4">Anda dapat memperbaiki semuanya sekaligus atau satu temuan satu per satu:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> menyerahkan semua pemeriksaan yang gagal ditambah peringatan dengan tingkat keparahan kritis dan tinggi, hingga 12 sekaligus.</li>
<li><strong>Fix this check</strong>, di samping hasil mana pun, menyerahkan hanya satu temuan itu.</li>
</ul>

<p class="mt-4">Dengan cara apa pun, Anda lalu memilih siapa yang membuat perbaikan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opsi 1: Agen developer Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Agen membaca berkas yang dikutip sebagai bukti.</li>
<li>Sebelum mengubah apa pun, agen menampilkan rencana: setiap berkas yang akan dibuat, diperbarui, atau dihapus, apa yang dilakukan setiap perubahan, dan pemeriksaan mana yang ditangani perubahan itu.</li>
<li>Tekan <strong>Confirm &amp; Apply</strong> untuk melanjutkan, atau <strong>Reject</strong> untuk membuang rencana. Tidak ada yang berubah sampai Anda mengonfirmasi.</li>
</ol>

<p class="mt-4">Opsi ini memakai kredit platform. Agen menulis langsung ke berkas di workspace Think4Ever Anda dan setelahnya menjalankan pengujian atau lint proyek yang sudah ada, jika ada. Agen tidak membuka pull request atau melakukan commit untuk Anda; lakukan commit dan push dari jendela Version Control (GitHub, GitLab, atau Bitbucket). Lalu tekan <strong>Update the app</strong> di jendela <strong>Publish App</strong> (atau minta agen membuat perubahan online) agar perbaikan sampai ke alamat live Anda.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opsi 2: Agen koding Anda sendiri (MCP)</h3>

<p class="mt-4">Salin permintaan perbaikan ke Claude Code, Cursor, atau Codex. Permintaan itu berisi temuan, bukti, perbaikan yang direkomendasikan, dan panggilan thinkMCP yang dapat dipakai alat Anda untuk mengambil hasil lengkap dan aturan penilaian. Alat Anda mengedit salinan lokal kode Anda dengan langganannya sendiri, sehingga kredit Think4Ever tidak terpakai.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Penting:</strong> tinjauan selalu mengaudit salinan kode di workspace Think4Ever Anda. Jika Anda memperbaiki secara lokal, impor ulang kode atau tulis kembali lewat API berkas sebelum menjalankan tinjauan lagi. Jika tidak, proses berikutnya akan menilai kode yang lama.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">10.5 Verifikasi dan jaga tetap kuat</h3>

<p class="mt-4">Tidak ada langkah verifikasi tersendiri: tinjauan berikutnya adalah verifikasinya. Tekan <strong>Run again</strong> setelah setiap putaran perbaikan dan sebelum setiap rilis. Ini menangkap regresi seperti rahasia yang kembali masuk ke kode atau pemeriksaan otorisasi yang dihapus. Proses sebelumnya tetap ada di riwayat tinjauan sehingga Anda dapat membandingkan skor dari waktu ke waktu, dan <strong>PDF</strong> mengekspor laporan apa pun untuk dibagikan kepada tim atau pelanggan Anda.</p>

<p class="mt-4">Production Hardening membaca kode tetapi tidak membangun, menjalankan, atau menguji aplikasi. Dua hal melengkapinya:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Agen penguji (lihat Uji aplikasi) menguji aplikasi live setelah perbaikan dipublikasikan.</li>
<li>Uji penetrasi sebelum rilis besar, karena pen test menyerang aplikasi yang berjalan, sesuatu yang tidak dapat dilakukan tinjauan statis.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang perlu dilihat dengan saksama di aplikasi Emergent</h3>

<p class="mt-4">Beberapa bagian dari pemindahan ini layak mendapat perhatian lebih saat Anda membaca laporan:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Database.</strong> Aturan jaringan MongoDB Anda terbuka untuk <code>0.0.0.0/0</code>, jadi nama pengguna dan password database-lah yang melindunginya. Perlakukan setiap temuan tentang cara connection string atau kredensial ditangani sebagai hal mendesak.</li>
<li><strong>Proses masuk.</strong> Halaman masuk Emergent tidak ikut pindah bersama aplikasi Anda. Jika Anda meminta agen developer menambahkan milik Anda sendiri, temuan Security akan menunjukkan apakah rute dan data benar-benar dilindunginya.</li>
<li><strong>Unggahan dan pekerjaan latar belakang.</strong> Berkas yang disimpan di disk server bersifat sementara, dan job berbasis timer tidak berjalan (Langkah 9). Temuan Reliability dan Data di area ini biasanya berarti menambahkan layanan penyimpanan atau memindahkan pekerjaannya.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Perlu diketahui</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ini tidak menggantikan pemindaian keamanan bawaan platform Anda. Tetaplah memakainya; Production Hardening menambahkan delapan pilar lainnya dan bekerja pada kode dari sumber mana pun.</li>
<li>Laporan ini bukan sertifikasi SOC 2. Laporan ini adalah bukti tentang apa yang diperiksa dan apa yang ditemukan. SOC 2 adalah atestasi dari auditor independen. Pemeriksaan SEC-03, SEC-09, PRIV-01, dan PRIV-02 mencakup kontrol yang diperiksa dalam tinjauan SOC 2 dan GDPR.</li>
<li>Otomatiskan. Mulai proses dengan <code>POST /v1/projects/{id}/hardening/run</code> memakai token akses dengan scope <code>agents:submit</code> (membaca tinjauan memerlukan <code>projects:read</code>). Token dapat dibatasi untuk proyek tertentu. <code>get_hardening_checklist</code> dengan <code>include_instructions</code> mengembalikan daftar periksa dan aturan penilaian lewat API atau MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips dan FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bisakah saya memindahkan aplikasi Emergent saya di paket gratis?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Fitur <strong>Save to GitHub</strong> adalah bagian dari paket berbayar Emergent. Di paket gratis, Emergent menampilkan berkas tetapi tidak menyerahkannya, sehingga Anda tidak dapat mengambil kode lewat GitHub.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah data dan berkas unggahan saya ikut pindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Emergent tidak mengizinkan databasenya diakses dari luar, jadi data dan berkas unggahan tetap di sana. Database MongoDB yang baru dimulai dalam keadaan kosong, dan aplikasi menyiapkan sendiri apa yang dibutuhkannya di sana.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mengapa database menerima koneksi dari 0.0.0.0/0?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Aplikasi Anda berjalan di host yang tidak memiliki alamat tetap, jadi database harus menerima koneksi dari mana saja. Nama pengguna dan password database-lah yang melindunginya.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah Think4Ever menyimpan connection string saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Connection string langsung menuju tempat aplikasi Anda berjalan. Karena itu Think4Ever menanyakannya lagi saat Anda memulai aplikasi setelah dihentikan.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Proses masuk saya berasal dari Emergent. Sekarang bagaimana?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Halaman masuk Emergent milik Emergent dan tidak dipindahkan. Minta agen developer di Think4Ever untuk menambahkan proses masuk milik Anda sendiri.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600"><strong>Siap membawa aplikasi Anda?</strong> Mulai gratis di <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, pilih <strong>Analyze existing code</strong>, dan bawa proyek Emergent Anda.</p>
</section>
