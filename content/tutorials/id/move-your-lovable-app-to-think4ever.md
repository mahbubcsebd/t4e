---
unlisted: true
title: "Cara: Memindahkan Aplikasi Lovable Anda ke Think4Ever dan membuat laporan Production Hardening"
seoTitle: "Cara Memindahkan Aplikasi Lovable Anda ke Think4Ever dan membuat laporan Production Hardening"
date: "2026-12-04"
description: "Bawa aplikasi Lovable Anda ke Think4Ever. Publikasikan dengan HTTPS, dengan atau tanpa database, fungsi server, dan AI, lalu teruskan mengubahnya di sini."
author: 'Sunil'
category: "Migrasi"
readTime: "13 menit baca"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ikhtisar</h2>

<p class="mt-4">Sekarang Anda dapat membawa proyek yang Anda bangun dengan Lovable ke Think4Ever, dan Think4Ever yang menghostingnya. <strong>Anda membawa kodenya lalu menekan Publish. Think4Ever menyiapkan semuanya dan menjalankan aplikasi Anda di sisi kami</strong>, di alamatnya sendiri dengan HTTPS. Sejak itu Anda terus mengerjakannya di dalam Think4Ever: minta perubahan dengan kata-kata Anda sendiri, seperti di Lovable, dan para agen mengubah kode serta memperbarui aplikasi live.</p>

<p class="mt-4">Ada dua cara memindahkan aplikasi Lovable. Cara yang sesuai tergantung pada apa yang dilakukan aplikasi Anda:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Jalur A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Aplikasi tanpa database</p>
<p class="mt-2 text-sm text-gray-600">Tidak menyimpan data di server: kalkulator, alat bantu, situs, halaman landing.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Yang Anda butuhkan:</strong> hanya kodenya. Tidak ada akun yang perlu dihubungkan dan tidak ada yang perlu dimasukkan.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online dalam:</strong> sekitar satu menit.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Jalur B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Aplikasi dengan database, fungsi server, atau AI</p>
<p class="mt-2 text-sm text-gray-600">Menyimpan data, memasukkan pengguna, menjalankan fungsi server, atau memakai AI Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Yang Anda butuhkan:</strong> kode dan proyek Supabase milik Anda sendiri, yang dihubungkan dengan satu klik.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Online dalam:</strong> sekitar satu menit. Tabel dan fungsi disiapkan untuk Anda.</p>
</div>
</div>

<p class="mt-6">Kedua jalur dimulai dengan cara yang sama: Anda mengambil kode dari Lovable dan membawanya ke Think4Ever. Bagian itu dijelaskan satu kali. Lalu ikuti jalur yang sesuai dengan aplikasi Anda. Keduanya berakhir di tempat yang sama, yaitu aplikasi yang online dan dapat Anda ubah, uji, hentikan, dan mulai dari satu jendela.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Yang dilakukan Think4Ever secara otomatis</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mengenali bahwa aplikasi dibuat dengan Lovable, jenis proyek Lovable yang mana, dan apa yang dibutuhkannya.</li>
<li>Memasang dan membangunnya seperti yang dilakukan Lovable.</li>
<li>Menyarankan alamat dan memeriksa apakah alamat itu masih tersedia.</li>
<li><strong>Khusus Jalur B:</strong> mengisi alamat dan kunci proyek Supabase Anda, membuat tabel aplikasi di sana, dan menempatkan fungsi servernya. Think4Ever mencari kunci mana yang dibaca fungsi dan hanya meminta kunci itu kepada Anda.</li>
<li><strong>Khusus Jalur B:</strong> membuat permintaan yang dikirim fungsi Anda ke AI Lovable dijawab oleh Claude.</li>
<li>Membangun aplikasi, memberinya alamat dengan HTTPS, dan membuatnya online.</li>
</ul>

<p class="mt-4">Sebelum Anda mulai <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> Daftar ke Think4Ever di sana. Paket gratis, Think Free, tidak memiliki biaya platform dan menyertakan 500 kredit.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 1: Ambil kode dari Lovable</h2>

<p class="mt-4">Lovable menyerahkan seluruh proyek lewat Git. Anda melakukannya satu kali, untuk kedua jalur.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di Lovable, buka proyek Anda. Buka menu dengan nama proyek dan pilih <strong>Settings</strong>.</li>
<li>Open <strong>Developer</strong>, lalu <strong>Git</strong>, dan pilih <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Pengaturan Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tekan <strong>Add connection</strong> dan izinkan Lovable memakai akun GitHub Anda. Lovable membuat repositori berisi kode proyek Anda.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection ke GitHub di Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Repositori kini ada di akun GitHub Anda. Anda memerlukan alamatnya di langkah berikutnya. Jika Anda lebih suka berkas, buka repositori di GitHub dan pilih <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 2: Bawa kode ke Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di Think4Ever, tekan <strong>Create New Project</strong>. Di layar pertama, pilih <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Pilih Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Pilih dari mana kode berasal: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> untuk repositori privat, atau <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Pilih dari mana kode berasal" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tempel alamat repositori, atau pilih ZIP, lalu tekan <strong>Import</strong>. Impor memakan waktu beberapa detik.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Unggah proyek sebagai ZIP dan impor" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Saat kode sudah masuk, jendela <strong>Publish App</strong> terbuka sendiri. Apa yang diminta selanjutnya tergantung pada aplikasi Anda: lanjutkan dengan <strong>Jalur A</strong> jika aplikasi Anda tidak menyimpan data, atau dengan <strong>Jalur B</strong> jika memiliki database, fungsi server, atau AI.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Jalur A: Aplikasi Lovable tanpa database</h2>

<p class="mt-4">Contoh ini memindahkan kalkulator nutrisi.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publish</h3>

<p class="mt-4"> <strong>Publish App</strong> Baris pertama jendela ini menyebutkan apa yang ditemukan: aplikasi React, dibuat dengan Lovable. Sebuah nama untuk alamat sudah terisi; ubah jika Anda mau. Baris di bawah kolom langsung menunjukkan apakah alamat itu masih tersedia. Tekan <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Jendela Publish App dengan nama untuk alamat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jendela menampilkan setiap langkah. Prosesnya memakan waktu sekitar satu menit. Anda dapat menutup jendela; publikasi tetap berlanjut.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Kemajuan publikasi, langkah demi langkah" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Aplikasi Anda online</h3>

<p class="mt-4">Jendela menampilkan alamat. <strong>Open</strong> membuka aplikasi, <strong>Copy</strong> menyalin alamat.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Aplikasi online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Kalkulator nutrisi di alamat barunya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Kalkulator nutrisi, dipindahkan dari Lovable, di alamat barunya.</figcaption>
</figure>

<p class="mt-4">Aplikasi Anda sudah dipindahkan. Untuk mengubahnya, mengujinya, atau menghentikan dan memulainya, buka bagian <strong>Setelah pemindahan</strong> di bawah.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Jalur B: Aplikasi Lovable dengan database, fungsi server, dan AI</h2>

<p class="mt-4">Contoh ini memindahkan situs yang mendaftar acara untuk developer. Situs ini memiliki empat tabel, empat fungsi server, proses masuk, dan tiga fungsinya memakai AI Lovable.</p>

<p class="mt-4"><strong>Yang Anda butuhkan:</strong> akun Supabase dengan proyek baru yang kosong di dalamnya. Paket gratis sudah cukup. Anda masuk ke sana satu kali. Tidak ada yang perlu disalin darinya dan tidak ada SQL yang perlu dijalankan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang pindah, dan apa yang tetap</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kode aplikasi</td>
<td class="py-3 px-4 text-gray-800">Di proyek Think4Ever Anda. Mulai sekarang Anda mengubahnya di sini.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tabel, aturan, dan proses masuk</td>
<td class="py-3 px-4 text-gray-800">Dibuat di proyek Supabase Anda sendiri, sama seperti sebelumnya.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Fungsi server</td>
<td class="py-3 px-4 text-gray-800">Berjalan di proyek Supabase Anda sendiri.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">AI Lovable</td>
<td class="py-3 px-4 text-gray-800">Hanya menjawab di dalam Lovable. Permintaan yang sama dijawab oleh Claude, dengan kunci Anthropic milik Anda sendiri.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Baris dan akun pengguna di database Lovable</td>
<td class="py-3 px-4 text-gray-800">Semuanya tetap di sana; database baru dimulai dalam keadaan kosong. Orang mendaftar lagi di aplikasi yang sudah dipindahkan.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hubungkan proyek Supabase Anda</h3>

<p class="mt-4"> <strong>Publish App</strong> menyebutkan apa yang ditemukan: aplikasi React, dibuat dengan Lovable, dengan Supabase. Jendela juga mendaftar fungsi server aplikasi dan kunci yang dibacanya.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pilih alamat.</strong> Sebuah nama sudah terisi; ubah jika Anda mau. Baris di bawah kolom langsung menunjukkan apakah alamat itu masih tersedia.</li>
<li><strong>Tekan Connect Supabase.</strong> Jendela Supabase terbuka. Masuk jika diminta, pilih organisasi Anda, dan tekan <strong>Authorize</strong>. Jendela menutup sendiri.</li>
<li><strong>Pilih proyek Supabase untuk aplikasi ini:</strong> yang baru dan kosong. Jendela mendaftar proyek dari organisasi itu.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Pilih proyek Supabase untuk aplikasi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pilih organisasi yang memiliki proyek Anda. Supabase memberi akses untuk satu organisasi dalam satu waktu. Jika Anda memilih yang lain, tekan <strong>Connect again</strong> dan pilih organisasi itu di sana. Anda menghubungkan Supabase satu kali saja: aplikasi berikutnya hanya menanyakan proyek Supabase mana yang dipakainya.</p>

<p class="mt-4">Jendela kini menampilkan proyek Supabase Anda. Alamat dan kuncinya sudah diisikan untuk Anda. Tabel dan fungsi server disiapkan saat Anda mempublikasikan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Proyek Supabase terhubung, fungsi server terdaftar" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Masukkan kunci fungsi Anda</h3>

<p class="mt-4">Fungsi server sering membaca kunci layanan lain. Think4Ever mencari nama kunci yang dibaca fungsi Anda, sehingga Anda hanya diminta mengisi kunci itu. Tekan <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Kunci fungsi Anda" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Kunci yang Anda masukkan langsung menuju proyek Supabase Anda.</strong> Think4Ever tidak menyimpannya.</li>
<li><strong>Kunci Anthropic Anda</strong> diminta saat sebuah fungsi memakai AI Lovable. AI Lovable hanya menjawab di dalam Lovable; dengan kunci Anda, permintaan yang sama dijawab oleh Claude. Fungsi Anda tidak ditulis ulang.</li>
<li><strong>Kunci lainnya</strong> adalah kunci yang sudah dimiliki aplikasi Anda di Lovable. Dalam contoh ini itu adalah kunci layanan yang membaca halaman web. Masukkan kunci yang dipakai aplikasi Anda; fungsi yang kuncinya belum diisi tidak akan berfungsi sampai Anda mengisinya.</li>
</ul>

<p class="mt-4">Anda dapat mempublikasikan dulu dan memasukkan kunci nanti: jendela menyimpan daftarnya dan menyebutkan kunci mana yang belum diisi.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Publish</h3>

<p class="mt-4">Tekan <strong>Publish</strong>. Think4Ever membuat tabel di proyek Supabase Anda, menempatkan fungsi, membangun aplikasi, dan membuatnya online. Dalam contoh ini prosesnya kurang dari satu menit. Anda dapat menutup jendela; publikasi tetap berlanjut.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Publikasi: tabel dan fungsi di proyek Supabase Anda" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Aplikasi Anda online</h3>

<p class="mt-4">Jendela menampilkan alamat, proyek Supabase, dan bahwa semua fungsi sudah terpasang.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Aplikasi online dengan proyek Supabase dan fungsinya" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Pengguna masuk ke aplikasi Anda? Beri tahu Supabase alamat barunya.</strong> Jendela menunjukkan apa yang perlu dimasukkan di bawah <strong>Yang perlu Anda lakukan</strong>: di Supabase buka <strong>Authentication → URL Configuration</strong> dan atur kedua alamat di sana. Tanpa ini, proses masuk mengirim orang ke alamat lama.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Situs acara di alamat barunya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Situs acara, dipindahkan dari Lovable, di alamat barunya.</figcaption>
</figure>

<p class="mt-4">Di proyek Supabase Anda, Anda dapat melihat apa yang sudah disiapkan. Tabel aplikasi:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Tabel aplikasi di Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Dan fungsi servernya:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Fungsi server aplikasi di Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Setelah pemindahan: ubah, uji, dan jalankan aplikasi Anda</h2>

<p class="mt-4">Mulai sekarang, setiap aplikasi bekerja dengan cara yang sama, lewat jalur mana pun aplikasi itu masuk.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ubah aplikasi</h3>

<p class="mt-4">Tekan tombol <strong>Dev Mode</strong> . Berkas aplikasi Anda ada di kanan, chat dengan agen developer ada di kiri, dan bagian atas halaman menunjukkan di mana aplikasi online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode dengan chat agen developer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Minta perubahan dengan kata-kata Anda sendiri, seperti yang Anda lakukan di Lovable. Sebutkan perubahannya dan bahwa Anda ingin perubahan itu online, dalam satu pesan. Untuk kalkulator nutrisi dari Jalur A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Tambahkan satu baris pendek di bawah judul pada header: "Free for everyone. No sign-up needed." Lalu perbarui aplikasi live.</p>
</blockquote>

<p class="mt-4">Agen lebih dulu menunjukkan apa yang akan dilakukannya. <strong>Tidak ada yang berubah sampai Anda menekan Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Agen developer menunjukkan perubahan sebelum menerapkannya" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lalu agen mengubah kode dan memperbarui aplikasi live. Dalam contoh ini prosesnya memakan waktu sekitar dua menit.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Agen melaporkan bahwa perubahan sudah online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Kalkulator dengan baris baru di bawah judul" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikasi di alamatnya, dengan perubahan.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Saat perubahan membutuhkan database</h3>

<p class="mt-4">Untuk aplikasi dari Jalur B caranya sama. Untuk situs acara:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Tambahkan teks "Organizer" opsional pada acara: simpan bersama acara dan tampilkan di kartu acara jika diisi. Lalu perbarui aplikasi live.</p>
</blockquote>

<p class="mt-4">Perubahan ini memerlukan kolom baru di database, jadi rencananya memiliki berkas untuk itu. Tidak ada yang berubah sampai Anda menekan <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Rencana mencakup perubahan database" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lalu agen mengubah kode dan memperbarui aplikasi live. Dalam contoh ini prosesnya memakan waktu sedikit lebih dari satu menit.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Perubahan selesai dan dipublikasikan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever menambahkan kolom di proyek Supabase Anda selama pembaruan: tabel acara kini memiliki satu kolom lebih banyak. <strong>Anda tidak menjalankan apa pun secara manual.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Tabel acara memiliki satu kolom lebih banyak" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Saat perubahan menyentuh sebuah fungsi server, fungsi itu dipasang ulang selama pembaruan. Fungsi lainnya dibiarkan apa adanya. Perubahan yang akan menghapus data ditunjukkan kepada Anda lebih dulu dan baru berjalan setelah Anda menjawab ya.</p>

<p class="mt-4">Jika Anda meminta perubahan tanpa meminta agar dibuat online, agen hanya mengubah kode. Buat online nanti dengan <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uji aplikasi</h3>

<p class="mt-4">Minta di chat yang sama, dan sebutkan apa yang harus diperiksa:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Uji aplikasi live: periksa bahwa baris "Free for everyone. No sign-up needed." tampil di bawah judul, lalu masukkan usia 35, tinggi 70, dan berat 180 dan periksa bahwa hasil dihitung.</p>
</blockquote>

<p class="mt-4">Agen penguji membuka aplikasi Anda yang sudah dipublikasikan di browser miliknya sendiri, mengkliknya seperti manusia, dan melaporkan apa yang berfungsi dan apa yang tidak. Masalah yang ditemukannya disimpan sebagai isu yang dapat Anda serahkan kepada agen developer.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Laporan dari agen penguji" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Agen penguji bekerja pada aplikasi yang sedang online, jadi publikasikan perubahan sebelum Anda meminta pengujiannya. Untuk aplikasi dengan database, agen dapat membaca database Anda tetapi tidak dapat mengubahnya.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mulai, hentikan, dan perbarui</h3>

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
<td class="py-3 px-4 text-gray-800">Tekan <strong>Publish</strong>. Alamatnya tetap sama, dan untuk Jalur B Supabase masih terhubung; tidak ada yang perlu dimasukkan lagi</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mengubah kunci layanan lain</td>
<td class="py-3 px-4 text-gray-800">Kunci fungsi server Anda: <strong>Enter the keys</strong>. Kunci lainnya: <strong>Settings</strong>, lalu <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> bertanya dulu. Alamat berhenti menjawab dalam sekitar setengah menit. Proyek dan kode Anda tidak disentuh, dan untuk Jalur B, tabel, fungsi, dan data di Supabase juga tidak.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Konfirmasi Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Untuk memulai aplikasi lagi, tekan <strong>Publish</strong>. Alamat diingat, begitu pula proyek Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Publikasikan lagi di alamat yang sama" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pahami aplikasi Anda</h3>

<p class="mt-4">Think4Ever dapat membaca kode yang Anda bawa dan membangun <strong>Blueprint Hidup</strong> aplikasi dari kode itu: layar, alur bisnis, data, peran, dan aturannya. Buka proyek dan tekan <strong>Analyze my codebase</strong>. Lihat <a href="/id/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cara: Mengubah Kode yang Ada Menjadi Blueprint Hidup</a> untuk panduan lengkap.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Buat laporan Production Hardening</h2>

<p class="mt-4">Aplikasi Lovable Anda kini live di Think4Ever, dan Anda dapat mengubah serta mengujinya dari satu jendela. Langkah terakhir sebelum mengundang pengguna sungguhan adalah mencari tahu apakah kodenya siap produksi. Itulah gunanya laporan Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang dilakukan Production Hardening</h3>

<p class="mt-4">Alat ini meninjau kode Anda terhadap daftar periksa kesiapan produksi yang mencakup sembilan pilar: Security; Configuration &amp; Environment; Reliability &amp; Error Handling; Data &amp; Database; Observability; Performance &amp; Scalability; Build, Deploy &amp; Operations; Testing &amp; Quality; dan Privacy &amp; Compliance. Alat ini bekerja pada kode dari sumber mana pun: platform vibe-coding seperti Lovable, agen koding, atau tim konvensional. Anda mendapat tiga hal:</p>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mulai tinjauan</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di layar onboarding Think4Ever, pilih <strong>Production Hardening</strong>.</li>
<li>Impor kode yang sama dengan yang Anda pindahkan tadi: tempel URL GitHub publik (Anda dapat memilih branch) atau unggah ZIP. Gunakan repositori yang dibuat Lovable di Langkah 1. Jika privat, unduh dari GitHub sebagai ZIP (<strong>Code → Download ZIP</strong>) dan unggah itu. Repositori privat harus diimpor sebagai ZIP.</li>
<li>Think4Ever mendeteksi tech stack (misalnya aplikasi React, ditambah Supabase untuk aplikasi Jalur B) dan menganalisis kode untuk memetakan alur bisnis, peran dan izin, serta objek data. Tinjauan dimulai setelah peta ini siap.</li>
<li>Satu agen peninjau per pilar menjalankan pemeriksaannya, dan Anda dapat memantau kemajuan pilar demi pilar. Anda dapat menutup jendela; tinjauan terus berjalan.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang dilihat para peninjau</h3>

<p class="mt-4">Setiap peninjau menerima ringkasan konsep, profil teknologi, struktur berkas workspace, dan berkas kunci seperti manifes dependensi, Dockerfile, konfigurasi CI, README, dan titik masuk. Peninjau dapat meminta berkas tambahan, hingga tiga putaran masing-masing delapan. Nilai dalam berkas <code>.env</code> diganti dengan nama variabelnya saja, berkas di atas 400 KB tidak pernah dibaca, dan seluruh repositori tidak pernah dikirim ke model.</p>

<p class="mt-4">Tinjauan hanya bekerja pada salinan kode di workspace Think4Ever Anda. Tinjauan tidak pernah terhubung ke komputer Anda atau ke repositori asli. Ringkasan proses dan setiap vonis, beserta bukti dan rekomendasinya, disimpan bersama proyek Anda.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Kunci Anda tidak ikut ditinjau.</strong> Kunci yang Anda masukkan untuk fungsi server langsung menuju proyek Supabase Anda dan tidak disimpan oleh Think4Ever, dan nilai apa pun di berkas <code>.env</code> dikurangi menjadi namanya saja sebelum apa pun dikirim ke model.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Baca laporannya</h3>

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

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Perbaiki temuan</h3>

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

<p class="mt-4">Opsi ini memakai kredit platform. Agen menulis langsung ke berkas di workspace Think4Ever Anda dan setelahnya menjalankan pengujian atau lint proyek yang sudah ada, jika ada. Agen tidak membuka pull request atau melakukan commit untuk Anda; lakukan commit dan push dari jendela Version Control (GitHub, GitLab, atau Bitbucket). Lalu tekan <strong>Update the app</strong> (atau minta agen membuat perubahan online) agar perbaikan sampai ke alamat live Anda. Untuk aplikasi Jalur B, setiap perubahan database dalam rencana diterapkan selama pembaruan, dan apa pun yang akan menghapus data ditunjukkan kepada Anda lebih dulu.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Opsi 2: Agen koding Anda sendiri (MCP)</h3>

<p class="mt-4">Salin permintaan perbaikan ke Claude Code, Cursor, atau Codex. Permintaan itu berisi temuan, bukti, perbaikan yang direkomendasikan, dan panggilan thinkMCP yang dapat dipakai alat Anda untuk mengambil hasil lengkap dan aturan penilaian. Alat Anda mengedit salinan lokal kode Anda dengan langganannya sendiri, sehingga kredit Think4Ever tidak terpakai.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Penting:</strong> tinjauan selalu mengaudit salinan kode di workspace Think4Ever Anda. Jika Anda memperbaiki secara lokal, impor ulang kode atau tulis kembali lewat API berkas sebelum menjalankan tinjauan lagi. Jika tidak, proses berikutnya akan menilai kode yang lama.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Verifikasi dan jaga tetap kuat</h3>

<p class="mt-4">Tidak ada langkah verifikasi tersendiri: tinjauan berikutnya adalah verifikasinya. Tekan <strong>Run again</strong> setelah setiap putaran perbaikan dan sebelum setiap rilis. Ini menangkap regresi seperti rahasia yang kembali masuk ke kode atau pemeriksaan otorisasi yang dihapus. Proses sebelumnya tetap ada di riwayat tinjauan sehingga Anda dapat membandingkan skor dari waktu ke waktu, dan <strong>PDF</strong> mengekspor laporan apa pun untuk dibagikan kepada tim atau pelanggan Anda.</p>

<p class="mt-4">Production Hardening membaca kode tetapi tidak membangun, menjalankan, atau menguji aplikasi. Dua hal melengkapinya:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Agen penguji (lihat Uji aplikasi) menguji aplikasi live setelah perbaikan dipublikasikan.</li>
<li>Uji penetrasi sebelum rilis besar, karena pen test menyerang aplikasi yang berjalan, sesuatu yang tidak dapat dilakukan tinjauan statis.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang diharapkan untuk setiap jalur</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Jalur</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Fokus laporan biasanya</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Jalur A</strong>: tanpa database</td>
<td class="py-3 px-4 text-gray-800">Pemeriksaan yang memerlukan database atau server, seperti Row Level Security, ditandai Not applicable dan tidak dihitung dalam skor. Fokusnya diperkirakan pada konfigurasi, build dan deploy, performa, dan keamanan front-end.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Jalur B</strong>: Supabase, fungsi, AI</td>
<td class="py-3 px-4 text-gray-800">Seluruh daftar periksa berlaku. Aplikasi Anda berbicara dengan Supabase dari browser, sehingga pemeriksaan tentang database yang terekspos ke klien, seperti Row Level Security, berlaku. Baca temuan Security dan Data &amp; Database lebih dulu, dan perhatikan baik-baik bagaimana proses masuk melindungi setiap tabel dan fungsi server.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Tips:</strong> setelah memperbaiki temuan terkait proses masuk, pastikan Anda juga sudah melakukan langkah manual di bawah <strong>Yang perlu Anda lakukan</strong>: mengatur dua alamat di Supabase <strong>Authentication → URL Configuration</strong>. Tinjauan membaca kode Anda, bukan pengaturan Supabase Anda.</p>
</blockquote>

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
<span>Jalur mana yang cocok untuk saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anda tidak perlu memutuskan di awal. Setelah impor, jendela Publish App menyebutkan apa yang ditemukannya. Jika menyebut Supabase atau mendaftar fungsi server, ikuti Jalur B; jika tidak, Jalur A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah data di aplikasi Lovable saya ikut pindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Tabel, aturan, dan proses masuk dibuat ulang di proyek Supabase Anda sendiri, tetapi baris dan akun pengguna di database Lovable tetap di sana. Database baru dimulai dalam keadaan kosong, dan orang mendaftar lagi di aplikasi yang sudah dipindahkan.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mengapa saya memerlukan kunci Anthropic?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hanya jika fungsi aplikasi Anda memakai AI Lovable. AI itu hanya menjawab di dalam Lovable. Dengan kunci Anthropic milik Anda, permintaan yang sama dijawab oleh Claude, dan fungsi Anda tidak ditulis ulang.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah Think4Ever menyimpan kunci saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Kunci yang Anda masukkan untuk fungsi Anda langsung menuju proyek Supabase Anda. Think4Ever tidak menyimpannya.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Katakan "update the live app".</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Sertakan perubahan dan permintaan untuk mempublikasikannya dalam satu pesan, dan agen melakukan keduanya. Publikasikan sebelum Anda meminta pengujian: agen penguji selalu bekerja pada aplikasi yang sedang online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bisakah saya mengimpor repositori privat?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ya. Pilih <strong>Connect a repository</strong>, atau unduh repositori sebagai ZIP dan pilih <strong>Upload a ZIP</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Alamat apa yang didapat aplikasi saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nama pilihan Anda di thinkapp.ai dengan HTTPS, misalnya <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Anda juga dapat menghubungkan domain Anda sendiri di bawah <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah Think4Ever berafiliasi dengan Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Kami menulis panduan ini untuk membantu para pembangun Lovable membawa aplikasi mereka ke Think4Ever dan terus mengerjakannya di sini.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Berapa biayanya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak ada biaya platform. Think Free gratis ($0) dan menyertakan 500 kredit, satu proyek, dan Anda membawa kunci AI sendiri. Jika Anda memindahkan lebih dari satu aplikasi, paket kredit Think New mulai dari $25 untuk 500 kredit, dengan proyek tanpa batas, dan Anda hanya membayar apa yang dipakai.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bisakah saya terus membangun dengan Claude Code atau Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ya. Hubungkan keduanya ke proyek Anda lewat Think MCP Server. Alat eksternal berjalan di langganan Anda sendiri dan tidak memakai kredit Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Siap memindahkan aplikasi Anda?</strong> Mulai gratis di <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, pilih <strong>Analyze existing code</strong>, dan bawa proyek Lovable Anda.</p>
</section>
