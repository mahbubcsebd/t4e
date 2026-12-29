---
title: 'Cara: Rancang di Think, Tulis Kode di Claude'
date: '2026-10-07'
description: 'Pelajari cara menghubungkan Claude Code ke Think4Ever melalui MCP dan membangun proyek Anda langsung dari desain yang disetujui.'
author: 'Sunil'
category: 'Pengembangan'
readTime: '5 menit baca'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ikhtisar</h2>
<p>Think4Ever menyimpan desain proyek Anda: konsep, kebutuhan, alur, layar UI, dan tugas. Claude Code menulis kodenya. Server Think MCP menghubungkan keduanya, sehingga Claude Code membaca desain Think Anda dan membangun berdasarkannya.</p>

<p class="mt-4">Panduan ini menunjukkan cara:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Menghubungkan proyek Claude Code ke Think4Ever dalam waktu sekitar dua menit</li>
<li>Memilih bagaimana dan di mana kode dibangun</li>
<li>Membangun, menguji, dan menjalankan aplikasi di URL Think4Ever publik</li>
<li>Menjaga Think4Ever dan kode Anda tetap sinkron</li>
</ul>

<p class="mt-4">Langkah yang sama berlaku untuk agen koding apa pun yang mendukung MCP, seperti Cursor atau OpenAI Codex.</p>

<p class="mt-4"><strong>Untuk siapa panduan ini.</strong> Jika Anda bekerja sendirian di proyek kecil, Claude Code saja mungkin sudah cukup. Gunakan Think4Ever bersama Claude Code saat beberapa pengembang berbagi satu proyek, atau saat Anda perlu melihat dan mengendalikan alur bisnis di baliknya. Think4Ever menyimpan "otak" bersama proyek, sehingga anggota tim dapat bekerja secara paralel dari sesi Claude Code masing-masing.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Cara bagian-bagian terhubung" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Cara bagian-bagian terhubung</figcaption>
</figure>

<p>Claude Code membaca desain dari proyek Think4Ever Anda dan menulis kode ke workspace Think4Ever tempat aplikasi berjalan.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sebelum Anda memulai</h2>
<p>Anda memerlukan:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Akun Think4Ever dan proyek yang konsepnya sudah tersedia (kebutuhan, alur, dan idealnya layar UI)</li>
<li>Claude Code yang terpasang di Windows atau macOS</li>
<li>Folder kosong di komputer Anda untuk proyek ini</li>
<li>Opsional: Git atau sistem kontrol versi lain, jika Anda ingin kode berada di repositori Anda sendiri</li>
</ul>

<p class="mt-4"><strong>Tips:</strong> rancang layar UI di Think4Ever sebelum mulai menulis kode. Aplikasi demo melewati langkah ini, sehingga Claude Code merancang layarnya sendiri. Ketika layar direncanakan di Think4Ever terlebih dahulu, aplikasi dibangun layar demi layar mengikuti desain tersebut dan hasilnya terlihat jauh lebih baik.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 1: Hubungkan Claude Code ke Think4Ever</h2>
<p>Anda menghubungkannya sekali per proyek. Prosesnya memakan waktu sekitar dua menit.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Buat folder proyek di komputer Anda, buka terminal, lakukan <code>cd</code> ke dalamnya, dan jalankan Claude Code.</li>
<li>Di Think4Ever, buka proyek Anda dan pilih <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Menu MCP dan Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klik <strong>Create token</strong> lalu segera salin tokennya. Token hanya ditampilkan satu kali. Anda dapat mengelola atau mencabut token nanti di <strong>API → Access Tokens</strong>.</li>
<li>Salin perintah <strong>Add the server</strong> dari halaman yang sama. Bentuknya seperti ini:</li>
</ol>

<div class="my-6">
<pre class="bg-gray-50 rounded-xl p-4 overflow-x-auto text-sm border border-gray-200"><code>claude mcp add think4ever \
  --transport http https://&lt;your-think4ever-cell&gt;/mcp \
  --header "Authorization: Bearer &lt;your-token&gt;"</code></pre>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-3.jpg" alt="Halaman MCP Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li>Tempelkan perintah ke terminal Anda, atau ke Claude Code dan biarkan Claude menjalankannya. Claude Code mengonfirmasi bahwa server MCP Think4Ever telah ditambahkan dan terhubung.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Penyiapan terminal Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Mulai ulang Claude Code di folder yang sama. Alat dari server MCP baru hanya dimuat pada sesi baru. Anda juga bisa menjalankan <code>/mcp</code> untuk memastikan alat sudah termuat.</li>
<li>Periksa koneksinya. Tanyakan kepada Claude Code seperti <em>"Do you see my Think4Ever project?"</em> Claude seharusnya menyebutkan nama proyek Anda.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Memeriksa koneksi dengan Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Untuk membagikan penyiapan ini kepada tim Anda, halaman yang sama juga menawarkan <code>--scope user</code> (tersedia di setiap proyek) dan berkas <code>.mcp.json</code> yang dapat Anda commit ke repositori. Jangan pernah menaruh token Anda di file yang Anda commit. Buat file bersama membaca token dari variabel lingkungan, dan minta setiap orang membuat token mereka sendiri.</p>

<p class="mt-4">Setelah terhubung, Claude Code dapat memakai alat Think MCP untuk membaca dan mengubah proyek Anda:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Area</th><th class="px-6 py-3 border border-gray-200">Yang dapat dilakukan agen</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projects</td><td class="px-6 py-4 border border-gray-200">Mendaftar, mengambil, membuat, dan memperbarui proyek</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept</td><td class="px-6 py-4 border border-gray-200">Mengambil konsep aktif, mendaftar opsi teknologi</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Tasks</td><td class="px-6 py-4 border border-gray-200">Mendaftar tugas, mengambil satu tugas</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Files</td><td class="px-6 py-4 border border-gray-200">Mengambil pohon berkas, mencari berkas, mencari di dalam berkas, cari dan ganti, menghapus berkas</td></tr>
</tbody>
</table>
</div>

<p>Untuk melihat semua alat, buka <strong>MCP & Tools → Tools & Test</strong> di proyek Think4Ever Anda dan klik <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Daftar MCP Tools" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 2: Pilih cara membangun</h2>
<p>Tanyakan kepada Claude Code bagaimana Anda dapat mengembangkan proyek ini, misalnya: <em>"Which development options do we have?"</em> Anda tidak perlu menyebut lokal atau cloud. Server Think MCP sudah memberi tahu Claude Code tentang opsi yang tersedia, dan Claude akan mencantumkannya untuk Anda.</p>

<p class="mt-4">Dalam setiap skenario Anda merancang di Think4Ever. Yang berubah adalah siapa yang menulis kode dan di mana kode berjalan.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Skenario</th>
<th class="px-6 py-3 border border-gray-200">Siapa yang membangun</th>
<th class="px-6 py-3 border border-gray-200">Di mana berjalan</th>
<th class="px-6 py-3 border border-gray-200">Penggunaan AI</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Rancang di Think4Ever, bangun di Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Agen Think4Ever (Developer, Database, Security, Test Cases, dan lainnya) menulis kode dari desain Anda</td>
<td class="px-6 py-4 border border-gray-200">Cloud Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Kredit AI Think4Ever</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Rancang di Think4Ever, bangun lokal dengan Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Claude Code membaca desain melalui MCP dan membangun aplikasi di folder lokal Anda</td>
<td class="px-6 py-4 border border-gray-200">Mesin Anda. Anda menjalankan server aplikasi, database, dan layanan secara lokal (misalnya Node dan MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Paket Claude Code Anda</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Rancang di Think4Ever, bangun di cloud Think4Ever melalui Claude Code (disarankan)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code membaca desain dan menulis kode langsung ke workspace Think4Ever Anda</td>
<td class="px-6 py-4 border border-gray-200">Alat cloud Think4Ever: server aplikasi, database, layanan, dan URL publik</td>
<td class="px-6 py-4 border border-gray-200">Paket Claude Code Anda</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code mungkin memakai namanya sendiri untuk opsi ini. Pada demo, Claude menyebutnya "Develop inside Think4Ever" (skenario 1), "Develop locally with me" (skenario 2), dan "Hybrid" (skenario 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Opsi pengembangan Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Disarankan: skenario 3.</strong> Claude Code melakukan penulisan kode di paket Anda sendiri, dan Think4Ever menjaga desain, aplikasi ter-host, dan database-nya berada di satu tempat yang digunakan bersama oleh tim Anda.</p>

<p class="mt-4">Untuk skenario 3, Claude Code lalu menanyakan <strong>bagaimana kode seharusnya dibangun di dalam Think4Ever</strong>. Pilih <strong>I write it into Think4Ever</strong>. Claude Code kemudian menulis setiap berkas langsung ke workspace Think4Ever Anda. Pilihan lain menyerahkan penulisan kode ke agen Think4Ever, yaitu skenario 1 yang memakai kredit AI Think4Ever.</p>

<p class="mt-4">Jika Claude Code tetap mulai menulis berkas secara lokal, katakan <em>"not locally"</em>. Claude akan menanyakan apakah perancah lokal perlu dihapus lalu beralih menulis ke Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Memilih cara kode dibangun" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 3: Bangun, uji, dan jalankan aplikasi</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Mulai pengembangan.</strong> Perintahkan Claude Code untuk mulai membangun. Claude menulis berkas ke proyek Think4Ever Anda, dan Anda dapat melihat berkas muncul di penjelajah berkas proyek saat ditulis.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Menyaksikan berkas muncul di Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Jalankan layanan.</strong> Perintahkan Claude Code untuk memulai layanan. Think4Ever menghosting aplikasi dan memberi Anda URL publik yang dapat dibuka siapa saja. Bagikan URL tersebut ke Claude Code.</li>
<li><strong>Biarkan Claude Code mengujinya.</strong> Claude Code membuka URL publik di peramban, memeriksa halaman, dan memperbaiki bug yang ditemukan. Semua proses debugging berlangsung di Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code menguji aplikasi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Tambahkan data demo.</strong> Aplikasi baru masih kosong. Minta Claude Code untuk <em>"also add demo data"</em>. Dalam demo, Claude menambahkan skrip seed berisi artis dan lagu demo beserta gambar sampul.</li>
<li><strong>Biarkan Think4Ever ikut memperbaiki masalah.</strong> Agen Think4Ever dapat menemukan masalah pada kode yang dikirim Claude Code. Kirimkan temuan untuk diperbaiki dari Think4Ever. Di sini, dua agen bekerja pada proyek yang sama.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever dan Claude Code bekerja bersama" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Tinjau dan iterasi.</strong> Buka URL publik, periksa aplikasi, dan minta Claude Code melakukan perubahan desain atau fitur apa pun.</li>
</ol>

<p class="mt-4"><strong>Kendalikan seberapa keras Claude Code berpikir.</strong> Di Claude Code Anda dapat mengatur tingkat effort (misalnya high, medium, atau max). Effort lebih tinggi berarti penalaran lebih panjang di setiap langkah dan penggunaan token lebih banyak.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tips dan pemecahan masalah</h2>

<p class="mt-4"><strong>Claude Code membangun secara lokal padahal saya sudah minta membangun di Think4Ever.</strong> Claude Code tidak selalu mematuhi instruksi. Terkadang ia membangun dan menguji di mesin Anda terlebih dahulu, lalu melakukan push ke Think4Ever. Jika Anda tidak menginginkan itu, katakan dengan jelas sejak awal: <em>"Do not run anything locally. Build and run only inside Think4Ever."</em> Ingatkan jika ia menyimpang.</p>

<p class="mt-4"><strong>Dua agen saling menimpa kode satu sama lain.</strong> Jangan biarkan Claude Code dan agen Think4Ever mengubah berkas yang sama pada waktu bersamaan. Tunggu satu selesai, atau hentikan salah satunya, sebelum yang lain mulai.</p>

<p class="mt-4"><strong>Aplikasi di Think4Ever belum menampilkan perubahan terbaru saya.</strong> Claude Code mungkin masih melakukan deploy, atau ia membangun secara lokal dan belum mengirimnya. Tunggu deploy selesai, lalu jalankan aplikasi lagi di Think4Ever.</p>

<p class="mt-4"><strong>Tautan mengarah ke database lokal setelah memindahkan kode.</strong> Kode yang awalnya ditulis untuk mesin Anda (tautan database, string koneksi) harus diperbarui sebelum berjalan di Think4Ever. Minta Claude Code memperbaikinya untuk lingkungan Think4Ever.</p>

<p class="mt-4"><strong>Konsep Think4Ever kedaluwarsa setelah penulisan kode.</strong> Minta Think4Ever memulai pemindaian ulang kode. Itu akan memperbarui struktur proyek dan konsep agar kembali cocok.</p>

<p class="mt-4"><strong>Kontrol versi.</strong> Anda punya dua pilihan: simpan kode secara lokal dan hubungkan Git atau SVN dari mesin Anda, atau gunakan kontrol versi Think4Ever. Pilih yang paling cocok untuk tim Anda.</p>

<p class="mt-4"><strong>Bekerja sebagai tim.</strong> Beri rekan tim akses ke proyek Think4Ever. Masing-masing menghubungkan sesi Claude Code miliknya sendiri (Langkah 1) dan bekerja secara paralel tanpa saling merusak pekerjaan.</p>

<p class="mt-4"><strong>Agen koding lainnya.</strong> Cursor, OpenAI Codex, dan agen lain yang mendukung MCP terhubung dengan cara yang sama dan mendapatkan alat Think MCP yang sama.</p>
</section>

</div>
