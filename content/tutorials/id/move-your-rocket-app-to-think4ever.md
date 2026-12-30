---
title: "Cara: Memindahkan Aplikasi Rocket.new Anda ke Think4Ever"
seoTitle: "Rocket.new Akan Tutup: Pindahkan Aplikasi ke Think4Ever"
date: "2026-12-03"
description: "Rocket.new tutup pada 31 Desember 2026. Ekspor kode Rocket.new Anda, publikasikan di Think4Ever dengan HTTPS, pertahankan data Supabase Anda, lalu ubah, uji, dan jalankan aplikasi Anda."
seoDescription: "Rocket.new tutup pada 31 Desember 2026. Ekspor kode Anda, publikasikan di Think4Ever dengan HTTPS, pertahankan data Supabase, lalu lanjutkan pengembangan."
author: 'Sunil'
category: "Migrasi"
readTime: "10 menit baca"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ikhtisar</h2>

<p class="mt-4">Rocket.new akan tutup pada 31 Desember 2026. Rocket telah meminta penggunanya mengunduh kode dan data mereka sebelum tanggal itu dan tidak lagi menjual paket baru (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Jangan berharap aplikasi Anda tetap online di Rocket setelah 31 Desember. Jika Anda membangun aplikasi di Rocket, aplikasi itu membutuhkan rumah baru sebelum waktu tersebut.</p>

<p class="mt-4">Think4Ever mengambil kode yang sudah Anda miliki dan membuatnya online kembali, biasanya dalam satu sampai dua menit. Tidak ada yang dibuat ulang dari nol: <strong>Anda membawa kode, menekan Publish, dan aplikasi Anda berjalan di alamat barunya dengan HTTPS</strong>. Jika aplikasi Anda menyimpan datanya di Supabase, data itu tetap berada di proyek Supabase Anda sendiri dan aplikasi terus bekerja dengan data yang sama.</p>

<p class="mt-4">Setelah aplikasi online, Anda terus membangunnya dengan meminta dalam kata-kata sederhana. Agen developer mengubah kode dan memperbarui aplikasi live, agen penguji memeriksanya seperti seorang pengunjung, dan Think4Ever dapat mengubah kode Anda menjadi <strong>Blueprint Hidup</strong>: peta setiap layar, alur bisnis, aturan, dan objek data di aplikasi Anda.</p>

<p class="mt-4">Panduan ini mencakup tiga jalur. Pilih yang sesuai dengan aplikasi Anda:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Jalur 1: Aplikasi Rocket Anda tidak memiliki database.</strong> Sebuah situs, toko online, atau halaman landing. Anda membawa kode dan menekan Publish. Tidak ada akun yang perlu dihubungkan dan tidak ada yang perlu dimasukkan.</li>
<li><strong>Jalur 2: Aplikasi Rocket Anda memakai database Supabase.</strong> Anda membawa kode, menghubungkan akun Supabase Anda dengan satu klik, dan menekan Publish. Data Anda tidak dipindahkan.</li>
<li><strong>Jalur 3: Anda tidak punya kode untuk dibawa, atau ingin memulai dari awal.</strong> Deskripsikan aplikasi dengan kata-kata Anda sendiri. Think4Ever merancangnya, membangunnya dengan Next.js dan Supabase, dan membuatnya online.</li>
</ul>

<p class="mt-4">Ketiga jalur berakhir di tempat yang sama: aplikasi yang online dan dapat Anda ubah, uji, hentikan, dan mulai dari satu jendela. Bagian itu dijelaskan satu kali, setelah ketiga jalur.</p>

<p class="mt-4"><strong>Jangan menunggu sampai minggu terakhir.</strong> Ekspor kode Anda dari Rocket sekarang, meskipun Anda memindahkannya nanti. Think4Ever tidak berafiliasi dengan Rocket; kami menulis panduan ini untuk membantu para pembangun Rocket menjaga aplikasi mereka tetap berjalan.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sebelum Anda mulai: ambil kode Anda dari Rocket</h2>

<p class="mt-4">Think4Ever mengimpor kode aplikasi Anda dalam salah satu dari dua bentuk:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ZIP</strong> yang diunduh dari proyek Rocket Anda.</li>
<li><strong>Repositori GitHub</strong>, jika Anda mengaktifkan sinkronisasi GitHub di Rocket. Repositori publik maupun privat sama-sama bisa.</li>
</ul>

<p class="mt-4">Gunakan salah satunya sebelum 31 Desember. Jika bisa, gunakan sinkronisasi GitHub: ZIP dari Rocket dapat kehilangan sebagian pengaturan database, dan berkas yang Anda unggah harus berupa .zip. Jika ada yang kurang, Think4Ever memberi tahu apa itu dan, bila dapat diperbaiki, menyarankan caranya. Di Rocket, unduh kode dan sinkronisasi GitHub adalah fitur paket berbayar. Jika Anda berada di paket gratis Rocket dan tidak dapat mengekspor, ikuti <strong>Jalur 3</strong> dan deskripsikan aplikasi Anda sebagai gantinya.</p>

<p class="mt-4">Jika aplikasi Anda memakai Supabase, Anda tidak mengekspor apa pun dari database. Database, pengguna, dan berkas Anda sudah ada di proyek Supabase Anda sendiri, dan aplikasi terhubung kembali ke sana dari Think4Ever.</p>

<p class="mt-4">Lalu daftar ke Think4Ever di <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Paket gratis, Think Free, tidak memiliki biaya platform dan menyertakan 500 kredit. Setiap proyek yang Anda simpan memakai 90 kredit per bulan. Think Free menyertakan satu proyek tanpa biaya.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Jalur 1: Aplikasi Rocket tanpa database</h2>

<p class="mt-4">Untuk aplikasi yang tidak menyimpan data di server: situs, toko online, halaman landing. Contoh ini memindahkan situs toko kue. Dari impor sampai online memakan waktu beberapa menit, dan tidak ada akun yang perlu dihubungkan.</p>

<p class="mt-4"><strong>Yang dilakukan Think4Ever secara otomatis:</strong> mengenali ekspor dari Rocket, menyarankan alamat dan memeriksa apakah alamat itu tersedia, membangun aplikasi, memberinya alamat dengan HTTPS, dan membuatnya online.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 1: Bawa kode masuk</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pilih Analyze existing code.</strong> Tekan <strong>Create New Project</strong>. Di layar pertama, pilih <strong>Analyze existing code</strong>.</li>
<li><strong>Pilih dari mana kode berasal:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, atau <strong>Connect a repository</strong> untuk repositori privat.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Pilih dari mana kode berasal" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Tempel alamat repositori, atau pilih ZIP, lalu tekan Import.</strong> Impor memakan waktu beberapa detik.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Impor repositori atau ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 2: Publikasikan</h3>

<p class="mt-4">Saat kode sudah masuk, jendela <strong>Publish App</strong> terbuka sendiri. Jendela sudah tahu apa yang ditemukannya: aplikasi Next.js, dari Rocket. Sebuah nama untuk alamat sudah terisi; ubah jika Anda mau. Baris di bawah kolom langsung menunjukkan apakah alamat itu tersedia.</p>

<p class="mt-4"><strong>Other settings</strong> untuk kunci layanan yang mungkin dipakai aplikasi Anda, misalnya analitik. Biarkan kolom kosong jika aplikasi Anda tidak memakainya. Tekan <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Jendela Publish App dengan nama untuk alamat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jendela menampilkan setiap langkah. Prosesnya memakan waktu satu sampai dua menit. Anda dapat menutup jendela; publikasi tetap berlanjut.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Kemajuan publikasi, langkah demi langkah" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 3: Aplikasi Anda online</h3>

<p class="mt-4">Jendela menampilkan alamat. <strong>Open</strong> membuka aplikasi, <strong>Copy</strong> menyalin alamat.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Aplikasi online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Toko kue di alamat barunya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Toko kue, dipindahkan dari Rocket, di alamat barunya.</figcaption>
</figure>

<p class="mt-4">Aplikasi Anda sudah dipindahkan. Untuk mengubahnya, mengujinya, atau menghentikan dan memulainya, buka bagian <strong>Setelah pemindahan</strong> di bawah. Jika aplikasi Anda perlu menyimpan data nanti, misalnya formulir kontak, mintalah kepada agen developer: agen akan menawarkan Supabase, dan sejak itu aplikasi bekerja seperti di Jalur 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Jalur 2: Aplikasi Rocket dengan database Supabase</h2>

<p class="mt-4">Untuk aplikasi yang dibangun dengan Rocket dan menyimpan datanya di Supabase. Aplikasi terus bekerja dengan data yang sama dari alamat baru. Contoh ini memindahkan pengelola tugas.</p>

<p class="mt-4"><strong>Data Anda tidak dipindahkan.</strong> Database, pengguna, dan berkas Anda tetap berada di proyek Supabase Anda sendiri. Tidak ada yang diubah di dalamnya oleh pemindahan ini.</p>

<p class="mt-4"><strong>Yang dilakukan Think4Ever secara otomatis:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mengenali ekspor dari Rocket dan apa yang dibutuhkan aplikasi.</li>
<li>Mengisi alamat dan kunci proyek Supabase Anda. Tidak ada yang perlu disalin dan tidak ada SQL yang perlu dijalankan.</li>
<li>Membiarkan tabel dan data yang sudah ada apa adanya.</li>
<li>Membangun aplikasi, memberinya alamat dengan HTTPS, dan membuatnya online.</li>
<li>Nanti, saat sebuah perubahan membutuhkan tabel atau kolom baru, menambahkannya di proyek Supabase Anda selama pembaruan.</li>
</ul>

<p class="mt-4"><strong>Yang Anda butuhkan:</strong> kode aplikasi Anda (ZIP dari Rocket, atau repositori GitHub-nya) dan akun Supabase yang sudah dipakai aplikasi Anda. Anda masuk ke Supabase satu kali.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 1: Bawa kode masuk</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tekan <strong>Create New Project</strong>. Di layar pertama, pilih <strong>Analyze existing code</strong>.</li>
<li>Pilih dari mana kode berasal: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, atau <strong>Connect a repository</strong> untuk repositori privat.</li>
<li>Pilih berkasnya dan tekan <strong>Import</strong>. Impor memakan waktu beberapa detik.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Impor kode aplikasi" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 2: Hubungkan Supabase dan publikasikan</h3>

<p class="mt-4">Saat kode sudah masuk, jendela <strong>Publish App</strong> terbuka sendiri. Baris pertama menyebutkan apa yang ditemukan: aplikasi Next.js, dari Rocket, dengan Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pilih alamat.</strong> Sebuah nama sudah terisi; ubah jika Anda mau. Baris di bawah kolom langsung menunjukkan apakah alamat itu tersedia.</li>
<li><strong>Tekan Connect Supabase.</strong> Jendela Supabase terbuka. Masuk jika diminta, pilih organisasi Anda, dan tekan <strong>Authorize</strong>. Jendela menutup sendiri.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Hubungkan Supabase dari jendela Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pilih organisasi yang memiliki proyek aplikasi Anda. Supabase memberi akses untuk satu organisasi dalam satu waktu. Jika Anda memilih yang lain, jendela memberi tahu dan menawarkan <strong>Connect again</strong>.</p>

<p class="mt-4">Jendela kini menampilkan proyek Supabase Anda. Alamat dan kuncinya sudah diisikan untuk Anda, dan tabel aplikasi ditemukan di tempatnya. Jika organisasi memiliki beberapa proyek Supabase, pilih yang dipakai aplikasi ini.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Proyek Supabase terhubung, tabel ditemukan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> untuk kunci layanan lain yang mungkin dipakai aplikasi Anda. Biarkan kolom kosong jika aplikasi Anda tidak memakainya.</li>
<li><strong>Tekan Publish.</strong> Jendela menampilkan setiap langkah. Prosesnya memakan waktu satu sampai dua menit. Anda dapat menutup jendela; publikasi tetap berlanjut.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Mempublikasikan aplikasi dengan Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 3: Aplikasi Anda online</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Pengelola tugas sudah online" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Pengelola tugas di alamat barunya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Pengelola tugas di alamat barunya, dengan data yang dimilikinya sebelumnya.</figcaption>
</figure>

<p class="mt-4">Anda menghubungkan Supabase satu kali. Aplikasi berikutnya yang Anda bawa hanya menanyakan proyek Supabase mana yang dipakainya.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Jalur 3: Mulai dari awal dengan deskripsi</h2>

<p class="mt-4">Untuk para pembangun Rocket yang tidak punya kode untuk diekspor, atau lebih suka membangun ulang aplikasinya dengan bersih. Anda mendeskripsikan aplikasi; Think4Ever merancangnya, menulisnya dengan Next.js dan Supabase, menyiapkan databasenya, dan membuatnya online. Contoh ini adalah halaman pendaftaran untuk hari workshop perusahaan.</p>

<p class="mt-4"><strong>Yang Anda butuhkan:</strong> akun Supabase dengan sebuah proyek di dalamnya. Paket gratis sudah cukup. Anda masuk ke sana satu kali; tidak ada yang perlu disalin darinya dan tidak ada SQL yang perlu dijalankan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 1: Deskripsikan aplikasi</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tekan <strong>Create New Project</strong>. Di layar pertama, pilih <strong>Design from intent</strong>.</li>
<li>Tulis apa yang harus dilakukan aplikasi, dengan kata-kata Anda sendiri. Jika Anda membangun ulang aplikasi Rocket Anda, deskripsikan apa yang dilakukannya: halamannya, apa yang dapat dilakukan pengunjung, dan apa yang disimpannya.</li>
<li>Di bawah <strong>Where the app will run</strong> pilih <strong>Next.js + Supabase</strong>, dan tekan <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Deskripsikan aplikasi dan pilih di mana aplikasi akan berjalan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Deskripsi yang dipakai dalam contoh ini:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Aplikasi pendaftaran untuk hari workshop perusahaan. Pengunjung membuka halaman, melihat acara (nama, tanggal, dan tempatnya) dan mendaftar lewat formulir: nama, email, sesi mana yang diikuti (pagi, siang, atau keduanya), dan catatan singkat. Di bawah formulir semua orang melihat daftar pendaftar, yang terbaru di atas. Halaman kedua, Summary, menampilkan berapa orang yang mengikuti setiap sesi dan jumlah total pendaftar. Tidak ada yang perlu masuk.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 2: Jawab beberapa pertanyaan</h3>

<p class="mt-4">Asisten membaca deskripsi dan bertanya tentang hal-hal yang belum jelas. Pilih jawaban, tambahkan jawaban Anda sendiri, atau centang <strong>Let AI decide</strong>. Tekan <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Pertanyaan dari asisten" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Lalu asisten menampilkan kebutuhan yang akan dipakai untuk membangun. Hapus centang pada apa pun yang tidak Anda inginkan dan tekan <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 3: Blueprint dan desain layar</h3>

<p class="mt-4">Think4Ever membangun blueprint aplikasi: layar, alur bisnis, data, peran, dan aturannya. Anda dapat menontonnya dibangun; dalam contoh ini prosesnya kurang dari tiga menit. Setiap layar adalah kartu dengan teks, kolom, dan tombolnya.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Blueprint aplikasi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Buka <strong>UI Designs</strong> tab dan tekan <strong>Build UI screens</strong>.</li>
<li>Pilih tema dan tekan <strong>Create Design</strong>. Layar muncul di tab itu saat selesai.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Desain layar di tab UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> membukanya sebagai satu aplikasi yang dapat Anda klik, di desktop, tablet, atau ponsel.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 4: Bangun aplikasi</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tekan tombol <strong>Dev Mode</strong> .</li>
<li>Di jendela <strong>What's next?</strong> tekan <strong>Develop the app</strong> dan pilih <strong>Think4Ever Agents</strong>. Anda juga dapat menyerahkan desain ke Claude Code, Cursor, atau Codex lewat Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Pilih cara membangun aplikasi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tekan <strong>Draft plan</strong>. Telusuri rencananya dan tekan <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Para agen menulis seluruh aplikasi dari blueprint dan desain, langkah demi langkah. Dalam contoh ini prosesnya memakan waktu delapan menit.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 5: Publikasikan</h3>

<p class="mt-4">Saat aplikasi selesai dibangun, jendela <strong>Publish App</strong> terbuka sendiri. Jendela meminta dua hal dari Anda: alamat aplikasi Anda, dan proyek Supabase Anda. Tekan <strong>Connect Supabase</strong>, masuk, pilih organisasi Anda, dan tekan <strong>Authorize</strong>, seperti di Jalur 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Jendela Publish App dengan Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tekan <strong>Publish</strong>. Think4Ever membuat tabel aplikasi di proyek Supabase Anda, membangun aplikasi, dan membuatnya online. Prosesnya memakan waktu satu sampai dua menit.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Aplikasi pendaftaran workshop di alamatnya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikasi pendaftaran workshop di alamatnya. Apa yang dikirim pengunjung lewat formulir disimpan di proyek Supabase Anda.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Setelah pemindahan: ubah, uji, dan jalankan aplikasi Anda</h2>

<p class="mt-4">Mulai sekarang, setiap aplikasi bekerja dengan cara yang sama, lewat jalur mana pun aplikasi itu masuk.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ubah aplikasi</h3>

<p class="mt-4">Tekan tombol <strong>Dev Mode</strong> . Berkas aplikasi Anda ada di kanan, chat dengan agen developer ada di kiri, dan bagian atas halaman menunjukkan di mana aplikasi online.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode dengan chat agen developer" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Minta perubahan dengan kata-kata Anda sendiri. Sebutkan perubahannya dan bahwa Anda ingin perubahan itu online, dalam satu pesan:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Tambahkan tanggal jatuh tempo opsional pada tugas: kolom tanggal berlabel "Due date" di formulir tugas baru, disimpan bersama tugas, dan ditampilkan di samping tugas pada daftar. Lalu perbarui aplikasi live.</p>
</blockquote>

<p class="mt-4">Agen lebih dulu menunjukkan apa yang akan dilakukannya. <strong>Tidak ada yang berubah sampai Anda menekan Confirm &amp; Apply.</strong> Lalu agen mengubah kode dan memperbarui aplikasi live. Perubahan kecil biasanya online dalam sekitar dua menit.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Agen developer menunjukkan perubahan sebelum menerapkannya" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Saat sebuah perubahan membutuhkan kolom baru di database, Think4Ever menambahkannya di proyek Supabase Anda selama pembaruan. Anda tidak menjalankan apa pun secara manual. Tabel dan data yang sudah dimiliki aplikasi Anda tidak pernah disentuh oleh pembaruan, dan perubahan yang akan menghapus data ditunjukkan kepada Anda lebih dulu dan baru berjalan setelah Anda menjawab ya.</p>

<p class="mt-4">Jika Anda meminta perubahan tanpa meminta agar dibuat online, agen hanya mengubah kode. Buat online nanti dengan <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uji aplikasi</h3>

<p class="mt-4">Minta di chat yang sama:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Uji aplikasi live: tambahkan tugas dengan tanggal jatuh tempo, periksa bahwa tugas muncul di daftar beserta tanggalnya, dan periksa di database bahwa tugas tersimpan.</p>
</blockquote>

<p class="mt-4">Agen penguji membuka aplikasi Anda yang sudah dipublikasikan di browser miliknya sendiri, memakainya seperti manusia, melihat ke dalam database, dan melaporkan apa yang berfungsi dan apa yang tidak. Masalah yang ditemukannya disimpan sebagai isu yang dapat Anda serahkan kepada agen developer.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Laporan dari agen penguji" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Agen penguji bekerja pada aplikasi yang sedang online, jadi publikasikan perubahan sebelum Anda meminta pengujiannya. Agen hanya membuka aplikasi Anda, dan dapat membaca database tetapi tidak dapat mengubahnya.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mulai, hentikan, dan perbarui</h3>

<p class="mt-4">Semuanya ada di satu jendela, <strong>Publish App</strong>. Di Dev Mode jendela itu ada di menu <strong>Run</strong> ; di Design Mode ada di bawah <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App di menu Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Tekan <strong>Publish</strong>. Alamatnya tetap sama, dan Supabase masih terhubung; tidak ada yang perlu dimasukkan lagi</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Menghentikan publikasi yang sedang berjalan</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Stop</strong> di tampilan kemajuan</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Melihat apakah aplikasi online</td>
<td class="py-3 px-4 text-gray-800">Lihat bagian atas Dev Mode, atau tanya agen: "is my app online?"</td>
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
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, lalu <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> bertanya dulu. Alamat berhenti menjawab dalam sekitar setengah menit. Proyek, kode, dan data Anda di Supabase tidak disentuh. Untuk memulai aplikasi lagi, tekan <strong>Publish</strong>; alamat dan proyek Supabase diingat.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Konfirmasi Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pahami aplikasi Anda</h3>

<p class="mt-4">Think4Ever dapat membaca kode yang Anda bawa dan membangun <strong>Blueprint Hidup</strong> aplikasi dari kode itu: layar, alur bisnis, data, peran, dan aturannya. Buka proyek dan tekan <strong>Analyze my codebase</strong>. Dari blueprint, Anda juga bisa mendapatkan desain setiap layar: buka <strong>UI Designs</strong> dan tekan <strong>Build UI screens</strong>. Lihat <a href="/id/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cara: Mengubah Kode yang Ada Menjadi Blueprint Hidup</a> untuk panduan lengkap.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Tips dan FAQ</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Ekspor sekarang.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket telah meminta penggunanya mengunduh kode dan data mereka sebelum 31 Desember. Ambil kode Anda sekarang, meskipun Anda memindahkannya nanti.</p>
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
<p>Sertakan perubahan dan permintaan untuk mempublikasikannya dalam satu pesan, dan agen melakukan keduanya.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Publikasikan sebelum menguji.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Agen penguji selalu bekerja pada aplikasi yang sedang online.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah Think4Ever berafiliasi dengan Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Rocket mengumumkan akan tutup pada 31 Desember 2026, dan kami menulis panduan ini untuk membantu para pembangunnya memindahkan aplikasi mereka.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah data saya ikut pindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Jika aplikasi Anda memakai Supabase, database, pengguna, dan berkas Anda tetap berada di proyek Supabase Anda sendiri. Think4Ever menghubungkan aplikasi ke sana dan membiarkan tabel serta data yang ada apa adanya.</p>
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
<p>Ya. Pilih <strong>Connect a repository</strong>, atau unggah ZIP yang Anda unduh dari Rocket.</p>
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
<p>Nama pilihan Anda di thinkapp.ai dengan HTTPS, misalnya <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Anda juga dapat menghubungkan domain Anda sendiri di bawah <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bagaimana jika aplikasi Rocket saya tidak memiliki database, dan saya ingin menambahkannya nanti?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Minta agen developer apa yang Anda butuhkan, misalnya formulir kontak yang menyimpan pesan. Agen akan menawarkan Supabase, dan sejak itu aplikasi bekerja seperti di Jalur 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Saya memakai paket gratis Rocket dan tidak dapat mengekspor kode saya. Apakah saya masih bisa pindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ya. Ikuti Jalur 3: deskripsikan apa yang dilakukan aplikasi Anda, dan Think4Ever merancang serta membangunnya kembali dengan Next.js dan Supabase.</p>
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
<p>Tidak ada biaya platform. Think Free gratis ($0) dan menyertakan 500 kredit, satu proyek, dan Anda membawa kunci AI sendiri. Jika Anda memindahkan lebih dari satu aplikasi, paket kredit Think New mulai dari $25 untuk 500 kredit, dengan hingga 10 proyek, dan Anda hanya membayar apa yang dipakai. Setiap proyek yang Anda simpan memakai 90 kredit per bulan.</p>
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

<p class="mt-8 text-gray-600"><strong>Siap memindahkan aplikasi Anda?</strong> Mulai gratis di <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, pilih <strong>Analyze existing code</strong>, dan bawa aplikasi Rocket Anda sebelum 31 Desember.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pertanyaan yang sering diajukan</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Kapan Rocket.new tutup, dan apa yang masih bisa saya lakukan?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new tutup pada 31 Desember 2026. Rocket telah meminta penggunanya mengunduh kode dan data mereka sebelum tanggal itu dan tidak lagi menjual paket baru. Hingga 31 Desember Anda masih bisa mengekspor kode Anda, tetapi jangan berharap aplikasi Anda tetap online di Rocket setelah tanggal itu.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bagaimana cara mengambil kode dari Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Unduh ZIP dari proyek Rocket Anda, atau gunakan sinkronisasi GitHub lalu impor repositorinya, publik maupun privat. Sinkronisasi GitHub adalah pilihan yang lebih aman, karena ZIP dari Rocket bisa kehilangan sebagian pengaturan database. Di Rocket, unduh kode dan sinkronisasi GitHub adalah fitur paket berbayar; di paket gratis, deskripsikan saja aplikasi Anda (Jalur 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah data Supabase saya hilang saat pindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Database, pengguna, dan file Anda sudah ada di proyek Supabase milik Anda sendiri. Aplikasi terhubung lagi ke sana dari Think4Ever, jadi data Anda tidak berpindah dan tetap berfungsi seperti semula.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Berapa lama proses pindahnya, dan apakah aplikasi saya dibangun ulang?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Biasanya satu hingga dua menit. Tidak ada yang dibuat ulang dari nol: Anda membawa kode, menekan Publikasikan, dan aplikasi berjalan di alamat barunya dengan HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Bandingkan Think4Ever dengan pembuat aplikasi AI lainnya</a></p>
</section>
