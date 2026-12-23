---
title: 'Cara: Rancang di Think, Tulis Kode di Codex'
date: '2026-10-15'
description: 'Pelajari cara menghubungkan OpenAI Codex ke Think4Ever melalui MCP dan membangun proyek Anda langsung dari desain yang disetujui.'
category: 'Pengembangan'
readTime: '5 menit baca'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ikhtisar</h2>
<p>Anda merancang aplikasi di Think4Ever, mulai dari niat bisnis hingga blueprint dan layar UI yang disetujui. Lalu OpenAI Codex membangunnya di komputer Anda dengan membaca desain dari Think4Ever melalui MCP. Think4Ever tetap menjadi sumber kebenaran desain sementara Codex menulis dan menguji kode pada langganan OpenAI Anda sendiri.</p>

<p class="mt-4">Panduan ini mengikuti contoh nyata, <strong>AppointFlow</strong>: sistem pemesanan janji temu yang menghubungkan pelanggan dengan penyedia layanan, lengkap dengan dasbor terpisah bagi pelanggan, penyedia layanan, dan administrator. Panduan ini mencakup:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Merancang aplikasi dari niat dan menyetujui blueprint</li>
<li>Memilih tema dan menghasilkan layar UI</li>
<li>Menghubungkan Codex ke Think4Ever</li>
<li>Memberikan ringkasan build ke Codex dan memverifikasi hasilnya</li>
</ul>

<p class="mt-4">Pendekatan yang sama berlaku untuk Claude Code. Lihat <a href="/id/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Cara: Rancang di Think, Tulis Kode di Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sebelum Anda memulai</h2>
<p>Anda memerlukan:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Akun Think4Ever</li>
<li>Codex yang sudah terpasang dan masuk dengan akun OpenAI Anda</li>
<li>Node.js, agar Codex dapat menjalankan bridge npx yang menghubungkannya ke Think4Ever</li>
<li>Folder kosong di komputer Anda untuk aplikasi tersebut</li>
</ul>

<p class="mt-4">Jauhkan token akses dari tangkapan layar dan kontrol versi.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 1: Rancang aplikasi di Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pilih Design from intent.</strong> Buat proyek lalu pilih <strong>Design from intent &rarr; Design a system</strong>. Rute ini mengubah hasil bisnis menjadi desain sistem yang dapat ditinjau sebelum kode apa pun ditulis.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Pilih Design from intent di Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Deskripsikan tujuan bisnisnya.</strong> Sampaikan apa yang harus dicapai aplikasi: pengguna, alur kerja utama, batasan bisnis, tumpukan teknologi pilihan, integrasi, dan tolok ukur keberhasilannya. Lampirkan spesifikasi atau purwarupa jika relevan. Lalu klik <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Deskripsikan tujuan bisnis" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Selesaikan keputusan awal.</strong> Think4Ever menandai konflik dan pilihan terbuka dalam deskripsi Anda, seperti ketidakcocokan tumpukan teknologi, ORM, model pembayaran, dan saluran notifikasi. Pilih opsi yang dimaksud untuk masing-masing agar desain tidak bertumpu pada asumsi tersembunyi, lalu klik <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Selesaikan keputusan awal" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Kerjakan putaran Analisis Kebutuhan.</strong> Setiap putaran mengajukan pertanyaan yang lebih spesifik, misalnya cara slot pemesanan dibuat, mekanisme uang muka, atau apakah pelanggan dapat memesan sebagai tamu. Pilih opsi yang sesuai, tambahkan jawaban Anda sendiri lewat <strong>Add new item</strong>, atau centang <strong>Let AI decide</strong> hanya bila pilihannya tidak berpengaruh besar. Klik <strong>Submit Answers</strong> setelah tiap putaran.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Analisis Kebutuhan Putaran 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Analisis Kebutuhan Putaran 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Setujui blueprint.</strong> Tinjau kumpulan tujuan, peran, aturan, alur kerja, dan keputusan teknis. Perbaiki apa pun yang belum lengkap atau saling bertentangan, lalu klik <strong>Approve &amp; Build</strong>. Ini adalah serah terima dari definisi produk menuju desain yang dihasilkan.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Setujui blueprint" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Pilih tema.</strong> Pilih tema visual yang sesuai dengan produk. Klik <strong>Full Demo</strong> untuk menjelajahi tema, lalu klik <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Pilih tema" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Hasilkan UI.</strong> Mulai build UI dan tunggu hingga selesai. Layar muncul satu per satu saat rampung. AppointFlow memperoleh 21 layar mencakup alur pelanggan, penyedia layanan, dan admin.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Hasilkan layar UI" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Tinjau layarnya.</strong> Buka <strong>UI Designs</strong> lalu periksa galeri dan purwarupa interaktif <strong>Preview Designs</strong> di seluruh alur utama. Perbaiki layar yang kurang atau keputusan produk di Think4Ever sebelum mulai menulis kode.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Tinjau layar UI" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 2: Hubungkan Codex ke Think4Ever</h2>

<p>Anda cukup menghubungkannya sekali. Setelah itu, setiap sesi Codex di komputer Anda dapat membaca desain Think4Ever Anda.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di proyek Think4Ever Anda, buka <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Klik <strong>Create token</strong> lalu segera salin tokennya. Token hanya ditampilkan satu kali. Anda dapat mengelola atau mencabut token nanti di <strong>API &rarr; Access Tokens</strong>.</li>
<li>Salin blok konfigurasi yang dihasilkan ke berkas konfigurasi Codex Anda, <code>~/.codex/config.toml</code>. Codex menjangkau server HTTP Think4Ever melalui bridge mcp-remote. Blok tersebut tampak seperti ini, dengan alamat server dan token Anda sendiri:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>[mcp_servers.think4ever]
command = "npx"
args = [
  "-y", "mcp-remote",
  "https://YOUR_THINK_CELL/mcp",
  "--header", "Authorization: Bearer tf_YOUR_TOKEN"
]</code></pre>
</div>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li>Simpan berkas dan mulai ulang Codex. Alat Think4Ever akan dimuat pada sesi baru.</li>
<li>Periksa koneksinya: minta Codex mencantumkan alat Think4Ever-nya, atau menyebutkan nama proyek aktif Anda.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="MCP dan Tools — panel Codex di Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jangan pernah melakukan commit token ke repositori Anda.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 3: Berikan ringkasan build ke Codex</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pilih Build with Codex.</strong> Di UI Designs, klik <strong>Build UI</strong>. Pada <strong>How do you want to build it?</strong>, pilih <strong>Codex</strong>. Codex membangun di komputer Anda memakai langganan OpenAI Anda, jadi tidak ada kredit Think4Ever yang terpakai.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Pilih Build with Codex di UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Salin ringkasannya.</strong> Panel Codex merangkum koneksi satu kali (dengan tautan ke <strong>Open the connection guide</strong>) dan menampilkan ringkasan build spesifik proyek. Klik <strong>Copy the brief</strong>. Ringkasan ini menyebut proyek serta konsep Anda, dan memerintahkan Codex memuat konsep aktif, kebutuhan teknis, setiap blok konsep, dan setiap desain UI sebelum menulis kode. Salin ulang setiap kali Anda berpindah proyek atau membangun ulang konsep.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Salin ringkasan build dari panel Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Buka folder proyek kosong.</strong> Di Codex, buat atau pilih folder kosong dan buka sebagai root proyek. Codex menulis aplikasi beserta instruksi proyeknya di sana.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Buka folder proyek kosong di Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Tempelkan ringkasan dan kirim.</strong> Mulai tugas baru, tempelkan seluruh ringkasan, lalu kirim. Biarkan Codex memuat desain dari Think4Ever sebelum membuat berkas apa pun. Ringkasan ini juga meminta Codex bertanya alih-alih menebak ketika spesifikasi tidak jelas, serta memeriksa kodenya terhadap daftar periksa penguatan (hardening) Think4Ever sebelum menyatakan build selesai.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Tempelkan ringkasan dan kirim ke Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 4: Bangun dan verifikasi aplikasi</h2>

<p>Codex menyusun kerangka aplikasi, memasang dependensi, menjalankan pemeriksaannya, dan membandingkan hasilnya dengan desain Think4Ever. Setujui setiap perintah hanya bila sesuai dengan proyek dan lingkungan Anda.</p>

<p class="mt-4">Setelah selesai, periksa apakah:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Tumpukan teknologi sesuai dengan kebutuhan teknis Think4Ever</li>
<li>Setiap layar penting di Think4Ever memiliki rute atau status aplikasi</li>
<li>Peran, izin, validasi, status kesalahan, dan aturan bisnis ditegakkan di kode</li>
<li>Tata letak, formulir, navigasi, dan perilaku responsif sesuai dengan desain UI</li>
<li>Pengujian dan build produksi lolos, serta aplikasi dapat berjalan dari checkout yang bersih</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Prompt tindak lanjut yang berguna</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"Compare the current app with every Think UI design and list the remaining differences before changing code."</em></li>
<li><em>"Run the tests and production build, fix failures, then summarize the commands and results."</em></li>
<li><em>"Reload the Think role definitions and check every route for missing permission enforcement."</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pemecahan Masalah</h2>

<p class="mt-4"><strong>Codex tidak melihat alat Think4Ever.</strong> Mulai ulang Codex setelah mengubah <code>config.toml</code>. Jika bridge tidak mau berjalan, pastikan Node.js dan npx sudah terpasang.</p>

<p class="mt-4"><strong>Kesalahan autentikasi.</strong> Buat token baru di Think4Ever, ganti token lama di <code>config.toml</code>, lalu mulai ulang Codex. Cabut token mana pun yang sempat terekspos.</p>

<p class="mt-4"><strong>Codex membuka desain yang salah.</strong> Salin ringkasan build baru dan periksa ID proyek serta ID konsepnya.</p>

<p class="mt-4"><strong>Aplikasi menyimpang dari desain.</strong> Minta Codex memuat ulang layar Think4Ever dan aturan bisnis terkait sebelum menyunting lebih banyak kode.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Referensi</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/id/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Cara: Rancang di Think, Tulis Kode di Claude</a>, alur kerja yang sama dengan Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Dokumentasi OpenAI Codex MCP</a></li>
</ul>
</section>

</div>
