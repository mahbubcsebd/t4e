---
title: "Cara Kami Membangun Dasbor Pertumbuhan dengan Think4Ever dan Cursor"
seoTitle: "Dasbor Pertumbuhan Kami, Dibuat dengan Think4Ever dan Cursor"
description: "Rancang sistem di Think4Ever, serahkan ringkasan build ke Cursor, dan periksa hasilnya terhadap desain. Begini cara kami membangun dasbor metrik pertumbuhan."
date: "17 November 2026"
readTime: "8 menit baca"
category: "Produk"
author: "Sunil Kishen"
image: "/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Setiap alat internal di Think4Ever dimulai sebagai desain di Think4Ever dan berakhir sebagai kode yang ditulis oleh agen koding AI. Kami merancang sistem di Think4Ever, lalu menyerahkan ringkasan build ke agen mana pun yang paling sesuai dengan pekerjaannya: Codex, Claude, atau, dalam tulisan ini, Cursor.</p>
<p class="mt-4">Berikut satu contoh nyata: dasbor yang digunakan tim pimpinan kami untuk memantau pertumbuhan Think4Ever. Dasbor ini mengikuti pola yang sama seperti tutorial <a href="/id/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Rancang di Think, Tulis Kode di Codex</a>, dengan Cursor sebagai penulis kodenya.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-1.jpg" alt="Dasbor yang sudah selesai: semua sumber data di satu tempat." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Dasbor yang sudah selesai: semua sumber data di satu tempat.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Masalahnya: angka kami tersebar di delapan tempat</h2>
<p>Data pertumbuhan kami tersebar di delapan alat, masing-masing mengukur bagian funnel yang berbeda, dengan angka yang tumpang tindih dan tanpa cara mudah untuk melakukan deduplikasi. Pimpinan menginginkan satu tampilan terpadu mengenai perkembangan akuisisi dan konversi, serta di mana hambatan terbesar berada, mulai dari saat seseorang melihat iklan hingga saat mereka membuat proyek.</p>
<p class="mt-4">Maka kami merencanakan satu dasbor tunggal yang:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Melacak akun baru setiap bulan dan seluruh funnel, dari tayangan iklan hingga pembuatan proyek</li>
<li>Menampilkan belanja iklan per platform dan kunjungan halaman arahan per saluran</li>
<li>Menarik data dari HubSpot, Google Analytics 4, Google Tag Manager, PostHog, Microsoft Clarity, Meta, LinkedIn, dan Google Ads</li>
<li>Hanya mengizinkan tim kami masuk, menggunakan single sign-on perusahaan</li>
</ul>
<p class="mt-4">Di dalamnya, setiap orang memiliki salah satu dari tiga peran:</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Peran</th><th class="py-3 px-4 font-bold border-b border-gray-200">Siapa</th><th class="py-3 px-4 font-bold border-b border-gray-200">Yang dapat dilakukan</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Admin</td><td class="py-3 px-4">Tim yang membangun dasbor</td><td class="py-3 px-4">Semua hal: menghubungkan dan menyinkronkan sumber data, menyunting data, dan menyiapkan metrik bagi pimpinan</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Read</td><td class="py-3 px-4">Pimpinan dan siapa pun yang membutuhkan angka</td><td class="py-3 px-4">Melihat setiap metrik</td></tr>
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Ads</td><td class="py-3 px-4">Tim pemasaran</td><td class="py-3 px-4">Semua hak pembaca, ditambah pengunggah iklan: unggah iklan sekali dan publikasikan ke Meta, LinkedIn, dan Google Ads</td></tr>
</tbody>
</table>
</div>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 1: Rancang di Think4Ever</h2>
<p>Kami tidak memulai di editor kode. Kami memulai di Think4Ever, melalui Design from intent.</p>
<ol class="list-decimal pl-6 mt-4 space-y-3">
<li><strong>Deskripsikan tujuannya.</strong> Kami menuliskan metrik yang kami inginkan, cara membaginya menjadi beberapa bagian, siapa yang akan memakai dasbor, dan seperti apa kondisi "selesai".</li>
<li><strong>Tetapkan keputusan besar sejak awal.</strong> Think4Ever langsung mengangkat pertanyaan terbuka di depan: seberapa sering data diperbarui, database mana yang dipakai, bagaimana mendefinisikan pengguna aktif, dan cara menghubungkan setiap sumber data.</li>
<li><strong>Jawab pertanyaan kebutuhan.</strong> Selama tiga putaran kami menetapkan definisi metrik, rentang tanggal, dan aturan akses. Kami hanya membiarkan AI memutuskan jika sebuah pilihan tidak berdampak besar.</li>
<li><strong>Setujui blueprint.</strong> Kami meninjau tujuan, peran, aturan, alur kerja, dan keputusan teknis, lalu mengklik Approve &amp; Build.</li>
<li><strong>Tinjau layarnya.</strong> Think4Ever menghasilkan kesembilan layar, mulai dari login hingga catatan linimasa. Kami memeriksanya di Preview Designs dan memperbaiki celahnya sebelum kode apa pun ada.</li>
</ol>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-2.jpg" alt="Kebutuhan: tujuan, peran, dan fitur yang disepakati sebelum menulis kode." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Kebutuhan: tujuan, peran, dan fitur yang disepakati sebelum menulis kode.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-3.jpg" alt="Blueprint di think4ever: setiap layar dan blok dasbor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Blueprint di Think4Ever: setiap layar dan blok dasbor.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-4.jpg" alt="Kesembilan layar yang dihasilkan, siap ditinjau." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Kesembilan layar yang dihasilkan, siap ditinjau.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-5.jpg" alt="Layar Data Sources sebagaimana dirancang di think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Layar Data Sources sebagaimana dirancang di Think4Ever.</figcaption>
</figure>
<p class="mt-4">Hasilnya adalah satu sumber kebenaran: setiap metrik terdefinisi dan setiap layar disepakati. Itulah yang membuat langkah berikutnya berjalan cepat.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 2: Serahkan desainnya ke Cursor</h2>
<p>Setelah desain disetujui, kami membiarkan Cursor menulis kodenya. Cursor membaca desain langsung dari Think4Ever melalui MCP, sehingga tidak ada yang hilang saat menyalin spesifikasi. <a href="https://think4ever.com/docs/think_mcp/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Dokumentasi Think MCP</a> kami menjelaskan cara menghubungkan Claude, Codex, dan Cursor.</p>
<p class="mt-4"><strong>Hubungkan Cursor sekali saja.</strong> Di proyek, buka MCP &amp; Tools dan buat token akses. Tambahkan server Think4Ever ke pengaturan MCP Cursor, mulai ulang Cursor, lalu pastikan alat Think4Ever termuat. Langkahnya sama seperti di tutorial <a href="/id/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Rancang di Think, Tulis Kode di Codex</a> kami.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-6.jpg" alt="think4ever memberi Anda cuplikan penyiapan Cursor. Token Anda hanya ditampilkan satu kali." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever memberi Anda cuplikan penyiapan Cursor. Token Anda hanya ditampilkan satu kali.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-7.jpg" alt="think4ever terhubung di Cursor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever terhubung di Cursor.</figcaption>
</figure>
<p class="mt-4"><strong>Salin ringkasan build.</strong> Di UI Designs, klik Build UI dan salin ringkasannya. Ringkasan itu memerintahkan agen memuat konsep, kebutuhan teknis, dan desain layar sebelum menulis kode apa pun.</p>
<p class="mt-4"><strong>Mulai di folder kosong.</strong> Kami membuka folder baru di Cursor, menempelkan ringkasannya, dan membiarkan Cursor menarik desainnya.</p>
<p class="mt-4">Dari sana, Cursor membangun aplikasi Node.js dan Express dengan database MySQL dan frontend JavaScript murni. Cursor menghubungkan sumber data dan membangun setiap layar sesuai desain yang disetujui. Build berjalan di Cursor, sehingga tidak memakan kredit Think4Ever.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-8.jpg" alt="Cursor membangun dasbor dari desain think4ever." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cursor membangun dasbor dari desain Think4Ever.</figcaption>
</figure>
<h3 class="text-xl font-bold text-gray-900 mb-3 mt-6">Membawa kode kembali</h3>
<p>Untuk menjaga desain dan kode tetap selaras, kami menghubungkan proyek ke GitHub melalui kontrol versi Think4Ever. Satu push dari Cursor dan satu pull di Think4Ever, lalu Think4Ever membaca kodenya dan memetakan apa yang telah dibangun Cursor.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-9.jpg" alt="Kode dasbor di GitHub." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Kode dasbor di GitHub.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-10.jpg" alt="think4ever membaca ulang kode dan memetakannya ke desain." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Think4Ever membaca ulang kode dan memetakannya ke desain.</figcaption>
</figure>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-11.jpg" alt="Cara bagian-bagiannya menyatu: setiap sumber masuk ke satu database sebelum dibaca oleh dasbor." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Cara bagian-bagiannya menyatu: setiap sumber masuk ke satu database sebelum dibaca oleh dasbor.</figcaption>
</figure>
<p class="mt-4">Think4Ever juga memeriksa kode terhadap aturan build kami sendiri. Platform menandai bahwa semua rute API berada di satu berkas server, bukan di folder terpisah. Untuk alat internal saat ini hal tersebut tidak masalah, dan tinjauan penguatan produksi kami akan memberi tahu apakah perlu dipisah sebelum berkembang lebih besar.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 3: Periksa terhadap desain</h2>
<p>Karena desain tersimpan di Think4Ever, pertanyaan "apakah sudah selesai?" memiliki jawaban yang jelas. Kami meminta Cursor memeriksa pekerjaannya terhadap blueprint:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Setiap layar di desain memiliki halaman</li>
<li>Definisi metrik di kode sesuai dengan yang kami sepakati</li>
<li>Peran ditegakkan: pembaca tidak dapat menyunting data atau menyinkronkan sumber</li>
<li>Setiap bagan memiliki kondisi kosong, memuat, dan kesalahan</li>
<li>Pengujian dan build lolos dari checkout yang bersih</li>
</ul>
<p class="mt-4">Saat kode menyimpang, kami tidak berdebat dengan agen. Kami memintanya memuat ulang layar dan aturan terkait dari Think4Ever lalu memperbaiki kesenjangannya. Ketika menginginkan perubahan, kami melakukannya di desain terlebih dahulu, lalu meminta Cursor membangun ulang dari ringkasan yang diperbarui.</p>
<p class="mt-4">Dari prompt pertama hingga dasbor yang dipakai tim setiap hari memakan waktu dua hari, termasuk perubahan yang dikerjakan anggota tim secara paralel.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Satu desain, banyak agen koding</h2>
<p>Dasbor ini bukan satu-satunya. Setiap alat internal yang kami bangun mengikuti siklus yang sama: rancang di Think4Ever, bangun dengan agen koding AI mana pun yang sesuai, dan periksa hasilnya terhadap desain.</p>
<p class="mt-4">Dengan begitu kami dapat memilih agen per proyek tanpa mengubah cara kerja: Cursor saat ingin tetap di editor, Codex untuk eksekusi otonom berdurasi panjang, dan Claude untuk meninjau alat serta menemukan celah logika. Untuk menggunakan Claude Code sebagai pembangunnya, lihat tutorial <a href="/id/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Rancang di Think, Tulis Kode di Claude</a> kami. Desain, aturan, dan daftar periksanya tetap sama.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor/how-we-built-our-growth-metrics-dashboard-with-think4ever-and-cursor-12.jpg" alt="Satu desain di think4ever memberi umpan ke setiap agen koding." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Satu desain di Think4Ever memberi umpan ke setiap agen koding.</figcaption>
</figure>
<p class="mt-4">Alat lain yang kami bangun dengan cara ini mencakup alat untuk program pengembang awal kami serta Research Hub, yang melacak apa yang sudah kami selesaikan dan apa yang masih kurang.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yang kami pelajari</h2>
<p><strong>Definisikan metrik sebelum kode.</strong> Sebagian besar bug dasbor adalah bug definisi. Menyepakati apa yang dihitung sebagai pengguna aktif pada tahap kebutuhan menghemat pengerjaan ulang kami.</p>
<p class="mt-4"><strong>Ubah desainnya, bukan prompt-nya.</strong> Saat sesuatu perlu diubah, perbarui di Think4Ever lalu bangun ulang. Desain tetap menjadi sumber kebenaran.</p>
<p class="mt-4"><strong>Jaga ringkasan tetap mutakhir.</strong> Salin ulang setiap kali Anda mengubah desain atau berpindah proyek, jika tidak agen akan bekerja dari versi lama.</p>
<p class="mt-4"><strong>Perlakukan token seperti kata sandi.</strong> Jauhkan dari kode dan tangkapan layar, dan cabut token mana pun yang bocor.</p>
<p class="mt-4"><strong>Gunakan setiap alat untuk keunggulan terbaiknya.</strong> Sekarang ada lebih banyak agen AI dari sebelumnya. Tantangannya adalah mengetahui mana yang cocok untuk setiap pekerjaan dan menghubungkannya. Think4Ever mempermudah koneksi itu dan mencegah konteks hilang.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Coba sendiri</h2>
<p>Pilih satu alat internal yang selama ini Anda tunda. Rancang di Think4Ever, hubungkan agen koding favorit Anda, dan biarkan agen membangunnya dari ringkasan tersebut. Anda dapat <a href="https://portal.think4ever.com/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">memulai gratis</a>, dengan 500 kredit.</p>
<p class="mt-4">Ingin panduan penyiapan langkah demi langkah? Lihat tutorial kami, <a href="/id/tutorials/design-in-think-code-in-codex/" class="text-[#1b30a7] hover:underline font-medium">Rancang di Think, Tulis Kode di Codex</a>. Langkah yang sama berlaku untuk Cursor.</p>
</section>
</div>
