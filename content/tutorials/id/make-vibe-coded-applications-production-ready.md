---
title: 'Cara: Membuat Aplikasi Vibe-Coded Siap Produksi'
date: '2026-10-15'
seoTitle: "Cara Membuat Aplikasi Vibe-Coded Siap Produksi (Checklist)"
description: 'Audit aplikasi buatan AI untuk keamanan, konfigurasi, keandalan, data, dan penerapan, lalu perbaiki bagian yang kurang sebelum peluncuran.'
category: 'Pengembangan'
readTime: '6 menit baca'
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Sudah tahu alasannya? Langsung ke instruksi langkah demi langkah &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Mengapa aplikasi vibe-coded belum siap untuk perusahaan</h2>

<p>Pembuat aplikasi AI seperti Lovable dan Emergent dapat mengubah ide menjadi aplikasi berjalan dalam hitungan jam. Kecepatan itu datang dari membangun <strong>jalur ideal</strong>: alur di mana setiap pengguna bersikap wajar, setiap layanan merespons, dan lalu lintas tetap rendah. Aplikasi perusahaan harus bertahan menghadapi penyalahgunaan, kegagalan dependensi, dan lonjakan lalu lintas, serta tetap mudah dipelihara oleh insinyur yang mewarisinya.</p>

<p class="mt-4">Agar demo cepat berjalan, aplikasi vibe-coded sering mengambil jalan pintas yang tidak semestinya ada di sistem perusahaan:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Front end berbicara langsung dengan database.</strong> Peramban membaca dan menulis data langsung, hanya dilindungi aturan level baris database. Tidak ada lapisan server untuk menegakkan logika bisnis, memeriksa izin, atau memvalidasi masukan.</li>
<li><strong>Kepercayaan diletakkan di peramban.</strong> Identitas, peran, atau harga dikirim oleh klien, sehingga pengguna dapat mengubahnya.</li>
<li><strong>Rahasia dan pengaturan di-hardcode.</strong> Kunci API tertanam di kode, dan konfigurasi tidak dipisahkan berdasarkan lingkungan.</li>
<li><strong>Kegagalan tidak ditangani.</strong> Tidak ada percobaan ulang, cadangan, atau pesan kesalahan yang ramah, dan stack trace bocor ke pengguna.</li>
<li><strong>Tidak ada yang bisa melihat apa yang terjadi.</strong> Tidak ada pencatatan terstruktur, pelacakan kesalahan, atau metrik.</li>
<li><strong>Dibangun untuk satu pengguna.</strong> Status dalam memori rusak saat aplikasi berjalan di lebih dari satu server, dan daftar tidak dipaginasi.</li>
<li><strong>Tidak ada jalur menuju produksi.</strong> Tidak ada migrasi database berversi, pipeline CI, pencadangan, pengujian, atau buku panduan operasional.</li>
</ul>

<p class="mt-4">Pemindaian pra-publikasi bawaan pembuat aplikasi membantu, tetapi hanya memeriksa pengaturan keamanan satu platform. Pemindaian tersebut tidak mencakup kebutuhan perusahaan yang lebih luas: konfigurasi, keandalan, data, observabilitas, performa, penerapan, pengujian, dan privasi.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> menutup kesenjangan tersebut. Fitur ini mengaudit basis kode mana pun—baik dari Lovable, Emergent, agen koding, maupun tim tradisional—terhadap daftar periksa kesiapan produksi. Anda memperoleh skor, bukti terutip untuk setiap temuan, serta perbaikan yang Anda setujui sebelum apa pun diubah.</p>

<p class="mt-4">Bacaan lanjutan: <a href="/id/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Dari prototipe ke produksi</a> dan <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">dokumentasi Production Hardening</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yang diperiksa Production Hardening</h2>

<p>Tinjauan mencakup sembilan pilar. Masing-masing memiliki agen peninjau sendiri dan serangkaian pemeriksaan.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Pilar</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Pemeriksaan</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Kesenjangan umum pada aplikasi vibe-coded</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Keamanan</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Row-level security terlalu longgar, tanpa otorisasi sisi server, sesi lemah, rahasia terekspos, tanpa pembatasan laju atau header keamanan</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Data &amp; Database</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Tanpa migrasi berversi, koneksi tak terbatas, batasan dan indeks hilang, tanpa pencadangan</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Observabilitas</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Tanpa pencatatan terstruktur, ID korelasi, pelacakan kesalahan, atau metrik</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Keandalan &amp; Penanganan Kesalahan</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Pengecualian tidak tertangani, stack trace bocor, tanpa cadangan saat dependensi gagal</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Performa &amp; Skalabilitas</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Status dalam memori yang gagal antar-instans, daftar tanpa paginasi, kueri N+1, proses lambat dalam permintaan</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Build, Penerapan &amp; Operasional</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Runtime tidak dipin, tanpa pipeline CI, kontainer berjalan sebagai root dengan rahasia tertanam, tanpa buku panduan operasional</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Konfigurasi &amp; Lingkungan</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Parameter di-hardcode, variabel lingkungan tidak divalidasi, pergeseran konfigurasi</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Pengujian &amp; Kualitas</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Cakupan pengujian otomatis sangat minim atau tidak ada</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Privasi &amp; Kepatuhan</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Data pribadi tidak diminimalkan atau dienkripsi, tanpa jalur penghapusan, tanpa jejak audit untuk tindakan sensitif</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Setiap pilar memiliki daftar periksanya sendiri dengan ID, apa yang dipersyaratkan, dan keparahan default. Pilar Keamanan adalah yang terbesar:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Daftar periksa pilar Keamanan (SEC-01 hingga SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Daftar periksa untuk kesembilan pilar berada di tab <strong>Full checklist</strong>.</p>

<p class="mt-4">Setiap pemeriksaan mendapat salah satu dari empat hasil, lengkap dengan penalarannya serta berkas dan rentang baris yang menjadi dasarnya:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> pemeriksaan terpenuhi.</li>
<li><strong>Warning:</strong> kesenjangan sebagian, dengan tingkat keparahan.</li>
<li><strong>Failed:</strong> kesenjangan jelas, dengan tingkat keparahan.</li>
<li><strong>Not applicable:</strong> pemeriksaan tidak berlaku bagi tumpukan teknologi Anda, misalnya row-level security saat tidak ada database yang terekspos ke klien.</li>
</ul>

<p class="mt-6"><strong>Skor Kesiapan Produksi</strong> adalah proporsi pemeriksaan yang berlaku dan lulus, dengan peringatan dihitung setengah, diberi peringkat A hingga E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Tingkat keparahan tidak mengubah skor. Keparahan menentukan urutan perbaikan hal-hal tersebut.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Skala penilaian kesiapan produksi (A hingga E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Contoh dari blog:</strong> aplikasi pesan React buatan Lovable, <strong>Natter</strong> (86 berkas), ditinjau dalam waktu kurang dari enam menit dan meraih skor <strong>57, peringkat D</strong>. Temuan paling mendesaknya adalah identitas pengguna sepenuhnya dikirim oleh peramban, sehingga pengguna mana pun dapat menyamar sebagai pengguna lain. Karena aplikasi ini tidak memiliki database, pemindaian yang hanya berfokus pada row-level security tidak akan menemukan apa pun.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Tinjauan Production Hardening pada Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Langkah demi langkah</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 1: Mulai proyek penguatan (hardening)</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pada layar onboarding Think4Ever (<em>"What do you need to understand or change?"</em>), pilih <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Pilih Production hardening pada layar onboarding" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Masukkan basis kode dengan salah satu dari tiga cara:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> gunakan proyek lokal tanpa menghubungkan akun kontrol sumber</li>
<li><strong>Public GitHub URL:</strong> tempel tautan repositori publik lalu pilih branch</li>
<li><strong>Connect a repository:</strong> otorisasi repositori GitHub, GitLab, Bitbucket, Git, atau SVN dengan kredensial</li>
</ul>
<p class="mt-2">Untuk aplikasi Lovable atau Emergent, hubungkan repositori GitHub tempatnya tersinkronisasi, atau ekspor kodenya sebagai ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Masukkan basis kode untuk dikuatkan (harden)" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 2: Biarkan Think4Ever memetakan sistem</h3>

<p>Think4Ever mendeteksi tumpukan teknologi dan membangun konsep proyek: alur bisnis (beserta peran, layar, dan data untuk setiap langkah), peran dan izin, serta objek data. Pemeriksaan dinilai terhadap peta ini, sehingga tinjauan memahami apa yang dimaksudkan untuk dilakukan aplikasi, bukan sekadar bagaimana kode terlihat. Tinjauan menunggu sampai peta ini selesai.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Membangun konsep Anda dari basis kode" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 3: Jalankan tinjauan</h3>

<p>Satu agen peninjau per pilar mengerjakan pemeriksaannya. Setiap agen membaca ringkasan konsep, pohon berkas, serta berkas penting seperti manifes dependensi, Dockerfile, konfigurasi CI, README, dan titik masuk, serta dapat meminta lebih banyak berkas sumber. Progres diperbarui secara langsung, dan Anda dapat menutup jendela selagi berjalan.</p>

<p class="mt-4">Tinjauan ini adalah <strong>pembacaan statis kode sumber</strong>. Ia tidak mem-build, menjalankan, atau menguji aplikasi Anda. Nilai dalam berkas <code>.env</code> disembunyikan dari para peninjau, yang hanya melihat nama variabelnya saja.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Meninjau basis kode Anda untuk produksi" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 4: Baca laporannya</h3>

<p>Tajuk laporan menampilkan skor dan peringkat, jumlah pemeriksaan di tiap status, ringkasan bahasa sehari-hari untuk masalah paling mendesak, tumpukan yang terdeteksi, jumlah berkas yang dipindai, dan model yang digunakan. Gunakan <strong>Report Filters</strong> untuk menampilkan pemeriksaan gagal, peringatan, lulus, atau tidak berlaku. Setiap hasil mengutip berkas dan baris yang mendasarinya.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Skor kesiapan produksi dan ringkasan temuan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Gunakan <strong>PDF</strong> untuk mengekspor laporan bagi tim atau auditor Anda. Eksekusi sebelumnya tersimpan di riwayat tinjauan.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Laporan tinjauan lengkap dan Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 5: Perbaiki temuan</h3>

<p>Klik <strong>Fix findings</strong> untuk memperbaiki setiap pemeriksaan yang gagal ditambah peringatan berkeparahan kritis dan tinggi, hingga 12 sekaligus, atau <strong>Fix this check</strong> untuk satu temuan saja. Lalu pilih siapa yang mengerjakannya:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Klik Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Pilih cara Anda ingin memperbaiki temuan" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Agen pengembang Think4Ever</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Agen koding Anda sendiri</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Cara</td>
<td class="p-3 border border-gray-200">Berjalan di mode DEV di dalam Think4Ever</td>
<td class="p-3 border border-gray-200">Salin permintaan perbaikan ke Claude Code, Cursor, atau Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kendali</td>
<td class="p-3 border border-gray-200">Menampilkan rencana berisi setiap berkas yang akan dibuat, diubah, atau dihapus dan pemeriksaan mana yang diperbaiki tiap perubahan. Tidak ada yang berubah sebelum Anda mengklik <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Alat Anda menyunting salinan lokal Anda sesuai aturan persetujuannya sendiri</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Biaya</td>
<td class="p-3 border border-gray-200">Memakai kredit Think4Ever</td>
<td class="p-3 border border-gray-200">Memakai langganan Anda sendiri, tanpa kredit Think4Ever</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Menyimpan hasil</td>
<td class="p-3 border border-gray-200">Menulis ke berkas workspace. Lakukan commit dan push dari <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">Impor ulang kode yang telah diperbaiki ke Think4Ever sebelum menjalankan ulang tinjauan</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Tinjau rencana perubahan lalu Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Permintaan perbaikan untuk alat eksternal menyertakan temuan, bukti, rekomendasi, dan pemanggilan Think MCP yang mengambil hasil lengkap serta aturan penilaian.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 6: Jalankan ulang sebelum setiap rilis</h3>

<p>Klik <strong>Run again</strong> setelah setiap putaran perbaikan dan sebelum setiap rilis. Eksekusi baru memeriksa perbaikan Anda dan menangkap regresi, seperti rahasia yang menyelinap kembali atau pemeriksaan otorisasi yang terhapus. Anda juga dapat memulai eksekusi dari REST API (<code>POST /v1/projects/{id}/hardening/run</code>) atau melalui MCP, misalnya dari pipeline CI.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Jalur yang disarankan menuju produksi</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Jalankan pemindaian keamanan bawaan pembuat aplikasi Anda, misalnya pemeriksaan pra-publikasi Lovable.</li>
<li>Lakukan penguatan (harden) aplikasi dengan Think4Ever di kesembilan pilar.</li>
<li>Jalankan ulang tinjauan Think4Ever sebelum setiap rilis.</li>
<li>Jalankan uji penetrasi sebelum rilis besar.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">FAQ</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah ini menggantikan pemindaian bawaan pembuat aplikasi saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Teruslah menggunakannya. Production Hardening mencakup seluruh sembilan pilar, bukan hanya keamanan, dan bekerja pada kode dari sumber mana pun.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah laporan ini merupakan sertifikasi SOC 2?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Laporan ini adalah bukti apa yang diperiksa dan ditemukan, yang membantu tinjauan SOC 2 dan GDPR, tetapi bukan atestasi auditor independen.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah ini menggantikan uji penetrasi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Fitur ini membaca kode sumber tanpa menjalankan aplikasi. Jalankan uji penetrasi sebelum rilis besar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apa yang terjadi dengan kode saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tinjauan hanya membaca salinan yang diimpor ke workspace Think4Ever Anda. Ia tidak pernah terhubung ke komputer Anda atau repositori asli Anda. Peninjau melihat ringkasan, pohon berkas, dan sekumpulan berkas terbatas, dengan nilai <code>.env</code> disembunyikan. Berkas di atas 400 KB tidak pernah dibaca.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Haruskah saya memperbaiki semuanya di dalam Think4Ever?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Anda dapat mengirim temuan ke Claude Code, Cursor, atau Codex lalu memperbaikinya di lingkungan Anda sendiri tanpa memakai kredit Think4Ever. Lihat <a href="/id/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Cara: Rancang di Think, Tulis Kode di Claude</a> untuk menghubungkan alat Anda.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah skor akan naik setelah saya memperbaikinya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Jalankan tinjauan lagi. Setiap eksekusi disimpan dengan skor dan keputusannya sendiri, sehingga Anda dapat memantau kemajuan dan mendeteksi regresi.</p>
</div>
</details>
</div>
</section>

</div>
