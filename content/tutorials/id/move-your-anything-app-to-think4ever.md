---
title: 'Cara: Memindahkan Aplikasi Anything Anda ke Think4Ever'
seoTitle: 'Anything Tutup: Pindahkan Aplikasi Anything ke Think4Ever'
date: '2026-12-10'
description: 'Anything segera tutup. Pindahkan aplikasi Anything ke Think4Ever: ekspor, hubungkan database Neon Postgres Anda, lalu publikasikan dengan HTTPS.'
author: 'Sunil'
category: 'Migrasi'
readTime: '10 menit baca'
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ikhtisar</h2>

<p class="mt-4">Sekarang Anda dapat memindahkan aplikasi yang dibangun dengan Anything (anything.com) ke Think4Ever. Aplikasi ini adalah aplikasi web dengan halaman, fungsi tersendiri, dan database Postgres. <strong>Anda cukup membawa ekspor aplikasi Anda, memberikan alamat database milik Anda sendiri, lalu menekan Publish.</strong> Sekitar satu menit kemudian aplikasi online di alamatnya sendiri, lengkap dengan halaman, fungsi, dan datanya, dan sejak saat itu Anda mengubahnya di sini.</p>
<p class="mt-4">Panduan ini mengikuti satu contoh, yaitu situs dana komunitas dengan daftar proyek, donasi, dan relawan.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Yang Anda butuhkan:</strong> ekspor aplikasi Anda dari Anything (satu berkas ZIP), serta database Postgres milik Anda sendiri di Neon. Paket gratisnya sudah cukup. Anything mematikan layanannya pada 4 Januari 2027 dan menghapus apa yang belum diekspor pada 4 Maret 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Yang dilakukan Think4Ever secara otomatis</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mengenali bahwa aplikasi dibuat dengan Anything, di mana pun ekspornya menempatkan berkas.</li>
<li>Membangun halaman serta fungsi aplikasi dan menjalankannya bersama di satu alamat, sama seperti saat berjalan di Anything.</li>
<li>Memeriksa alamat database Anda sebelum apa pun dibangun.</li>
<li>Memasukkan data aplikasi ke database Anda dari ekspor database Anything.</li>
<li>Membuat tabel login apabila aplikasi memiliki akun, beserta secret penandatangan login-nya.</li>
<li>Memberi aplikasi alamat dengan HTTPS dan menayangkannya secara online.</li>
<li>Memeriksa apakah aplikasi yang dipublikasikan berhasil menyala dan apakah database-nya merespons, lalu memberi tahu Anda.</li>
<li>Menjalankan perubahan database yang ditulis agen nanti setiap kali Anda memperbarui aplikasi.</li>
</ul>
<p class="mt-4">Daftar ke Think4Ever di <a href="/id/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> sebelum Anda memulai.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Yang ikut berpindah, dan yang tetap di tempat</h2>

<p class="mt-4">Sebagian komponen aplikasi berpindah bersama kode. Sebagian lainnya tetap berada di Anything, dan Anda menggantinya dengan layanan milik Anda sendiri.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Bagian aplikasi Anda</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Setelah dipindahkan</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kode aplikasi, halaman, dan fungsi</td>
<td class="py-3 px-4 text-gray-800">Berada di proyek Think4Ever Anda. Sejak sekarang Anda mengubahnya di sini.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Database</td>
<td class="py-3 px-4 text-gray-800">Database Postgres milik Anda sendiri di Neon. Anything menggunakan jenis yang sama, sehingga aplikasi langsung bekerja dengannya.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Data rekaman</td>
<td class="py-3 px-4 text-gray-800">Ikut berpindah: berkas <code>production.sql</code> dari ekspor dimasukkan ke database Anda pada publikasi pertama.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Akun pengguna Anda</td>
<td class="py-3 px-4 text-gray-800">Akun pengguna juga tersimpan sebagai data dan ikut berpindah. Pengguna masuk dengan email dan kata sandi yang sama.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Layanan bawaan Anything (AI dan integrasi lainnya)</td>
<td class="py-3 px-4 text-gray-800">Dijawab oleh server milik Anything dan berhenti ketika Anything mematikannya. Jendela menunjukkan layanan apa saja yang dipakai aplikasi; agen di sini dapat menggantinya dengan layanan milik Anda.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Berkas yang diunggah pengguna</td>
<td class="py-3 px-4 text-gray-800">Berkas yang diunggah sebelumnya tetap berada di tujuan tautannya. Unggahan baru memerlukan penyimpanan milik Anda; agen dapat menambahkannya.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Pembayaran</td>
<td class="py-3 px-4 text-gray-800">Masukkan kunci rahasia akun Stripe Anda sendiri di pengaturan. Lepas akun Stripe di Anything hanya setelah aplikasi aktif di sini.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Aplikasi seluler</td>
<td class="py-3 px-4 text-gray-800">Publish App menerbitkan aplikasi web secara online. Aplikasi seluler tidak dibangun olehnya.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 1: Keluarkan aplikasi Anda dari Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Masuk ke <strong>anything.com/migrate</strong>, pilih <strong>Export</strong>, lalu tekan <strong>Continue to export</strong>.</li>
<li>Pilih proyek Anda dan tekan <strong>Export selected</strong>. Anything mengirim email berisi tautan ke satu berkas ZIP yang memuat kode, database, aset, dan rahasia aplikasi.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Jika Anda hanya memiliki kode aplikasi</strong> (<strong>Code → Download Project</strong>), ambil datanya secara terpisah: buka penampil database di Anything dan tekan <strong>Export database</strong>. ZIP yang Anda terima berisi dua berkas; <code>production.sql</code> adalah berkas berisi data aplikasi aktif Anda. Langkah 4 menjelaskan di mana menambahkannya.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 2: Siapkan database</h2>

<p class="mt-4">Di dalam Anything, database aplikasi Anda disimpan oleh Anything. Di sini aplikasi memakai database Postgres milik Anda sendiri. Jika Anda sudah memilikinya di Neon, ambil connection string-nya lalu lanjut ke langkah 3. Jika belum, database gratis hanya butuh dua menit:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> buat akun dan proyek baru. Wilayah mana pun bisa; yang paling dekat dengan pengguna Anda adalah yang terbaik.</li>
<li>Di halaman proyek tekan <strong>Connect</strong>, tekan <strong>Show password</strong>, lalu salin connection string-nya. Bentuknya mirip <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Gunakan database baru yang kosong.</strong> Data dari ekspor dimasukkan ke database yang belum memiliki tabel aplikasi apa pun.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 3: Impor berkas ekspor</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di Think4Ever tekan <strong>Create New Project</strong>. Pada layar pertama pilih <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Layar awal Think4Ever dengan Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Pilih <strong>Upload a ZIP</strong>. Jika Anda menyimpan kode di repositori GitHub, pilih <strong>Public GitHub URL</strong> atau <strong>Connect a repository</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Pilih Upload a ZIP, Public GitHub URL, atau Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pilih ZIP hasil ekspor lalu tekan <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Unggah proyek sebagai ZIP dengan berkas ekspor terpilih" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 4: Publikasikan</h2>

<p class="mt-4">Begitu ekspor masuk, jendela <strong>Publish App</strong> terbuka dengan sendirinya. Baris pertama menyebutkan apa yang ditemukan: aplikasi React dengan fungsi tersendiri, dibuat dengan Anything, memakai database PostgreSQL. Di bawahnya jendela menjelaskan apa yang ikut terbawa dan yang tidak. Anda hanya diminta satu hal.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Jendela Publish App sebelum connection string dimasukkan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pilih alamatnya. Sebuah nama sudah terisi otomatis; ubah jika mau. Baris di bawah kolom langsung memberi tahu apakah alamat tersebut masih tersedia.</li>
<li>Tempelkan connection string dari langkah 2 ke <strong>Database connection string</strong>. String dikirim langsung ke tempat aplikasi berjalan; Think4Ever tidak menyimpannya.</li>
<li>Tekan <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Jendela Publish App dengan alamat dan connection string terisi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Connection string diuji terlebih dahulu sebelum apa pun dibangun. Jika kata sandinya salah, masih ada placeholder di dalamnya, atau database bukan di Neon, jendela langsung memberi tahu dan tidak ada yang dipublikasikan.</p>
<p class="mt-4">Jendela menampilkan setiap langkah. Prosesnya memakan waktu sekitar satu menit. Anda boleh menutup jendela; publikasi tetap berjalan.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Jendela Publish App menampilkan setiap langkah publikasi" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Jika ZIP Anda hanya berisi kode</h3>

<p class="mt-4">Jendela akan memberi tahu bahwa data tidak ikut di dalam proyek. Tekan <strong>Add the database export (.sql)</strong> lalu pilih berkas <code>production.sql</code> dari langkah 1. Berkas ini akan dimasukkan ke database Anda saat Anda mempublikasikan.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Jendela Publish App meminta ekspor database saat ZIP hanya berisi kode" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 5: Aplikasi Anda sudah online</h2>

<p class="mt-4">Jendela menampilkan alamatnya. Di bawahnya Think4Ever melaporkan hasil pemeriksaannya terhadap aplikasi yang dipublikasikan: aplikasi merespons, dan database-nya juga merespons. Baris berikutnya menyebutkan berapa banyak tabel dan data yang berhasil diimpor.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Aplikasi sudah online, dan database-nya merespons" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jika database tidak merespons, tempat yang sama menjelaskan alasannya dan apa yang perlu diubah.</p>
<p class="mt-4">Aplikasi di alamat barunya, lengkap dengan datanya:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Situs dana komunitas yang dipublikasikan di alamat barunya, beserta datanya" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 6: Ubah aplikasi</h2>

<p class="mt-4">Tekan tombol <strong>Dev Mode</strong>. Berkas aplikasi Anda ada di sisi kanan, chat dengan agen pengembang ada di sisi kiri, dan bagian atas halaman menampilkan alamat tempat aplikasi online.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode dengan chat agen pengembang dan berkas aplikasi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Minta perubahan dengan kata-kata Anda sendiri, seperti yang biasa Anda lakukan di Anything. Sebutkan perubahannya dan bahwa Anda ingin langsung ditayangkan, dalam satu pesan:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Add a location to projects: a new text column "location" in the database with the default value "Riverside district". Return it from the functions that read projects, and show it on each project card of the home page, under the title, as "Location: ...". Then update the live app.</p>
</blockquote>

<p class="mt-4">Agen terlebih dahulu memperlihatkan apa yang akan dilakukan. <strong>Tidak ada yang berubah sebelum Anda menekan Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Daftar perubahan terencana dengan Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lalu agen mengubah kode dan memperbarui aplikasi aktif. Perubahan ini membutuhkan kolom baru di database: agen menulisnya sebagai berkas SQL kecil di dalam proyek, dan Think4Ever menjalankan berkas itu di database Anda sebelum versi baru tayang. Tidak ada yang perlu Anda ketik atau tempel. Pada contoh ini prosesnya hanya memakan waktu sedikit di atas dua menit.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Agen pengembang melaporkan bahwa perubahan selesai dan sudah tayang" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Aplikasi di alamatnya, dengan perubahan tersebut:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Aplikasi aktif menampilkan lokasi pada setiap kartu proyek" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jika Anda meminta perubahan tanpa meminta untuk menayangkannya, agen hanya mengubah kodenya. Tayangkan nanti dengan <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 7: Uji aplikasi</h2>

<p class="mt-4">Minta di chat yang sama:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Test the live app: open the home page and check that each of the three project cards shows "Location: Riverside district". Then open the page /admin and check that the dashboard shows the total raised and the recent donations.</p>
</blockquote>

<p class="mt-4">Agen penguji membuka aplikasi terpublikasi Anda di perambannya sendiri, mengekliknya layaknya pengunjung nyata, lalu melaporkan apa yang berfungsi dan apa yang tidak. Masalah yang ditemukannya disimpan sebagai isu yang dapat Anda serahkan ke agen pengembang.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Agen penguji mengeklik aplikasi aktif dan melaporkan hasilnya" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Penguji bekerja pada aplikasi yang sedang online, jadi publikasikan perubahan terlebih dahulu sebelum memintanya menguji.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 8: Nyalakan, matikan, dan perbarui</h2>

<p class="mt-4">Semuanya ada di satu jendela, <strong>Publish App</strong>. Di Dev Mode letaknya ada di menu <strong>Run</strong>; di Design Mode ada di bawah <strong>MCP &amp; Tools</strong>.</p>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Menyalakan aplikasi (membuatnya online)</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Menayangkan perubahan kode secara online</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Update the app</strong>, atau minta agen: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Menghentikan aplikasi</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Menyalakannya lagi setelah dihentikan</td>
<td class="py-3 px-4 text-gray-800">Tempelkan connection string lagi lalu tekan <strong>Publish</strong>. Alamatnya tetap diingat, dan data Anda aman di database Anda</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kembali ke kondisi berkas sebelumnya</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Versions</strong> lalu pilih versi yang diinginkan</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Melihat alasan pembaruan gagal selesai</td>
<td class="py-3 px-4 text-gray-800">Jendela menampilkan alasannya. <strong>Show the build log</strong> membuka seluruh log</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Memakai domain Anda sendiri</td>
<td class="py-3 px-4 text-gray-800">Ketik di bawah <strong>Your own domain</strong> lalu tekan <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mengubah database atau kunci layanan lain</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, lalu <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> meminta konfirmasi dulu. Alamat berhenti merespons dalam sekitar setengah menit. Proyek, kode, dan data di database Anda tidak disentuh.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Dialog Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Untuk menyalakan aplikasi lagi, tempelkan connection string dan tekan <strong>Publish</strong>. Think4Ever tidak menyimpan connection string, jadi jendela memintanya lagi satu kali; alamatnya tetap diingat.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Jendela Publish App dengan tombol Versions, siap dipublikasikan lagi" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Penguatan Produksi (Production Hardening)</h2>

<p class="mt-4">Baca cara kerjanya di <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentasi Production Hardening</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pertanyaan yang sering diajukan</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kapan Anything berhenti beroperasi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (sebelumnya Create) mematikan hosting-nya pada 4 Januari 2027 dan menghapus yang belum diekspor pada 4 Maret 2027. Ekspor aplikasi Anda sebelum itu.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apa yang saya perlukan untuk memindahkan aplikasi Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ekspor aplikasi Anda dari Anything (satu file ZIP), database Postgres milik Anda sendiri di Neon (yang gratis sudah cukup), dan akun Think4Ever.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah data (record) saya ikut berpindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ya. Think4Ever memasukkan record aplikasi Anda ke database Anda sendiri dari ekspor database Anything. Jika aplikasi punya akun, tabel untuk proses masuk juga dibuat.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Berapa lama mempublikasikan aplikasi Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sekitar satu menit setelah Anda menekan Publikasikan. Think4Ever lebih dulu memeriksa alamat database Anda, membangun halaman dan fungsinya, memberi aplikasi alamat dengan HTTPS, lalu menanyakan kepada aplikasi yang terbit apakah sudah berjalan dan apakah databasenya menjawab.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Bandingkan Think4Ever dengan pembuat aplikasi AI lainnya</a></p>
</section>
