---
title: 'Pindahkan aplikasi Emergent Anda ke Think4Ever dan dapatkan laporan Production Hardening'
seoTitle: 'Dari Emergent ke Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Ekspor kode aplikasi Emergent Anda, impor ke Think4Ever, dan dapatkan laporan Production Hardening berisi skor, temuan bersumber, dan perbaikan.'
author: 'Sunil'
category: "Migrasi"
readTime: "6 menit baca"
hideThumbnail: true
---

<section>
<p class="mt-4">Ekspor kode sekali, impor sekali, lalu biarkan sembilan agen peninjau memeriksanya. Anda mendapatkan skor kesiapan, putusan untuk setiap pemeriksaan, dan file di balik setiap temuan.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Ringkasan kesiapan produksi dari laporan contoh: skor 33, nilai E, dengan 14 gagal, 20 peringatan, 2 lulus, dan 3 tidak berlaku" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sebelum memulai</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Proyek Emergent pada paket berbayar. Pada paket gratis, Emergent menampilkan file tetapi tidak menyerahkannya.</li>
<li>Akun GitHub</li>
<li>Akun Think4Ever. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Daftar di think4ever.com</a>. Paket gratis, Think Free, tanpa biaya platform serta mencakup 500 kredit dan satu proyek, digunakan dengan kunci AI Anda sendiri.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Apa yang dipindahkan</h2>

<p class="mt-4">Hanya kode Anda: bagian web React dan server Python. Anda tidak perlu menyiapkan database MongoDB untuk mendapatkan laporan.</p>
<p class="mt-4">Data, file unggahan, kunci AI Emergent, dan halaman masuk Emergent tetap di Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 1: Keluarkan kode dari Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Di Emergent, buka proyek Anda.</li>
<li>Tekan <strong>+</strong> di kiri bawah kotak pesan dan pilih <strong>Save to GitHub</strong>.</li>
<li>Izinkan Emergent menggunakan akun GitHub Anda, pilih atau buat repositori, lalu tekan <strong>Save</strong>. Catat branch jika diminta.</li>
<li>Buka repositori di GitHub. Jika <strong>publik</strong>, salin alamatnya. Jika <strong>privat</strong>, pilih <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Menu plus di kotak pesan Emergent dengan Save to GitHub ditandai" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub ada di menu + pada kotak pesan.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 2: Bawa kode ke Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Di Think4Ever, buat proyek baru. Pada layar pertama, temukan <strong>Production hardening</strong> dan pilih <strong>Harden a project</strong>.</li>
<li>Pilih asal kode:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> untuk repositori publik. Tempel alamatnya dan pilih branch tempat Anda menyimpan.</li>
<li><strong>Upload a ZIP</strong> untuk repositori privat. Pilih ZIP dari Langkah 1.</li>
</ul>
</li>
<li>Tekan <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Layar pertama Think4Ever dengan kartu Production hardening ditandai" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pilih Production hardening, bukan Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Pemilihan codebase yang akan diperkuat, dengan Upload a ZIP dan Public GitHub URL ditandai" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pilih ZIP atau alamat GitHub publik.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Unggah proyek sebagai ZIP, dengan file terpilih dan tombol Import ditandai" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Dengan ZIP: pilih file, lalu Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 3: Biarkan peninjauan berjalan</h2>

<p class="mt-4">Peninjauan dimulai sendiri setelah impor. Think4Ever terlebih dahulu memetakan aplikasi Anda: teknologinya (React, Python, dan MongoDB), alur bisnis, peran, izin, dan objek data.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Pesan: konsep sedang dibangun dari codebase Anda, dan peninjauan Production Hardening dimulai setelahnya" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kemudian sembilan agen peninjau mengerjakan daftar periksa, satu untuk setiap area: keamanan, konfigurasi dan lingkungan, keandalan dan penanganan kesalahan, data dan database, observabilitas, performa dan skalabilitas, build, deployment dan operasional, pengujian dan kualitas, serta privasi dan kepatuhan.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Peninjauan berjalan 44 persen, area selesai dicentang dan hasil muncul di daftar periksa" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pemeriksaan muncul saat tiap area selesai. Anda dapat menutup jendela dan peninjauan tetap berjalan.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Nilai .env Anda tidak ikut ditinjau.</strong> Peninjau hanya melihat nama variabel. Seluruh repositori tidak pernah dikirim ke model.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 4: Baca laporan Anda</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Mulai dari ringkasan di bagian atas. Ringkasan menampilkan skor dan nilai, jumlah pemeriksaan per status, dan masalah paling mendesak.</li>
<li>Gunakan filter di atas daftar periksa. Buka <strong>Failed</strong> lebih dulu, lalu <strong>Warnings</strong>.</li>
<li>Buka sebuah pemeriksaan untuk melihat temuan, file dan baris terkait, serta perbaikan yang disarankan.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Daftar periksa laporan dengan filter gagal, peringatan, lulus, dan tidak berlaku, menampilkan pemeriksaan keamanan" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Daftar periksa dari laporan contoh aplikasi lain, dengan filter di atas.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Arti setiap status</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (lulus)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Kode menunjukkan pemeriksaan terpenuhi.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (peringatan)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Terpenuhi sebagian, dengan tingkat keparahan.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (gagal)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Tidak terpenuhi, dengan tingkat keparahan.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (tidak berlaku)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Tidak sesuai dengan aplikasi Anda. Tidak dihitung dalam skor.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Arti setiap nilai</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Nilai</th><th class="py-3 px-4 font-semibold text-gray-900">Skor</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 ke atas</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 sampai 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 sampai 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 sampai 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Di bawah 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cara skor dihitung</h3>

<p class="mt-4">Pemeriksaan yang lulus dihitung satu, peringatan setengah, dan yang gagal nol. Skor adalah jumlah tersebut sebagai persentase dari semua pemeriksaan yang dinilai.</p>

<p class="mt-4">Laporan contoh memiliki 2 lulus, 20 peringatan, dan 14 gagal: (2 + 10) ÷ 36 = <strong>33</strong>. Tingkat keparahan tidak mengubah skor. Gunakan untuk menentukan apa yang diperbaiki lebih dulu.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Hal yang perlu dicermati pada aplikasi Emergent</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Akses database:</strong> anggap mendesak temuan tentang cara kode menangani string koneksi atau kata sandi MongoDB.</li>
<li><strong>Masuk:</strong> jika aplikasi Anda memakai halaman masuk Emergent, rencanakan halaman sendiri. Temuan keamanan menunjukkan apakah halaman dan data terlindungi.</li>
<li><strong>Unggahan dan tugas terjadwal:</strong> temuan keandalan dan data di sini biasanya berarti menambah penyimpanan file atau memindahkan pekerjaan ke tempat lain.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 5: Perbaiki temuan</h2>

<p class="mt-4">Perbaiki satu temuan dengan <strong>Fix this check</strong> di dalam pemeriksaan yang terbuka. Atau tekan <strong>Fix findings</strong> di bagian bawah laporan untuk mengirim semua pemeriksaan gagal beserta peringatan kritis dan tinggi, hingga 12 sekaligus.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Pemeriksaan terbuka berisi temuan, bukti, rekomendasi, dan tombol Fix this check ditandai" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pemeriksaan terbuka: temuan, bukti, rekomendasi, dan Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Bilah di bagian bawah laporan berisi jumlah temuan siap diperbaiki dengan tombol Fix findings ditandai" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings mengirim yang terpenting sekaligus.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pilih siapa yang memperbaiki</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Agen Think4Ever (mode DEV)</th><th class="py-3 px-4 font-semibold text-gray-900">Alat coding Anda sendiri lewat MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Yang Anda lakukan</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Baca rencana perubahan, lalu tekan <strong>Confirm &amp; Apply</strong> atau <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Salin permintaan perbaikan ke Claude Code, Cursor, Codex, atau alat MCP lain.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Tempat kode berubah</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Di workspace Think4Ever Anda</td>
<td class="py-3 px-4 text-gray-800 align-top">Di salinan lokal Anda</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Biaya</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Kredit Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Langganan Anda sendiri, tanpa kredit</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Sebelum peninjauan berikutnya</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Tidak ada</td>
<td class="py-3 px-4 text-gray-800 align-top">Impor kembali kode yang diubah, atau peninjauan akan menilai kode lama.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Bagaimana Anda ingin memperbaikinya: Claude Code, Cursor, Codex, atau agen Think4Ever dalam mode DEV" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pilih alat Anda sendiri atau agen Think4Ever.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Rencana perubahan per file, dengan tombol Reject dan Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Rencana mencantumkan setiap file. Tidak ada yang berubah sebelum Anda mengonfirmasi.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Perbaikan tidak muncul sendiri di Emergent.</strong> Agen tidak melakukan commit untuk Anda. Simpan perbaikan dengan commit dan push dari jendela <strong>Version Control</strong>. Jika Anda juga masih membangun di Emergent, tarik versi terbaru dari GitHub di sana sebelum memakai Save to GitHub lagi, agar kedua salinan tidak bentrok.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 6: Jalankan lagi dan ekspor laporan</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Tekan <strong>Run again</strong>. Peninjauan baru menunjukkan apakah perbaikan Anda berhasil.</li>
<li>Bandingkan skor baru dengan proses sebelumnya di riwayat.</li>
<li>Ulangi Langkah 5 dan 6 sampai Anda puas dengan hasilnya.</li>
<li>Tekan <strong>PDF</strong> untuk mengekspor laporan dan membagikannya.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Bagian atas laporan dengan panah ke Run again dan tombol PDF ditandai" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again dan PDF ada di kanan atas laporan.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 7: Terbitkan aplikasi</h2>

<p class="mt-4">Aplikasi Anda belum online. Buka <strong>Publish App</strong> (di Dev Mode ada di menu <strong>Run</strong>; di Design Mode di bawah <strong>MCP &amp; Tools</strong>), pilih alamat, lalu tekan <strong>Publish</strong>. Prosesnya satu hingga dua menit dan aplikasi berjalan dengan HTTPS. Jika aplikasi Anda memakai Supabase, hubungkan di jendela yang sama. Setiap proyek yang Anda simpan memakai 90 kredit per bulan; Think Free menyertakan satu proyek tanpa biaya.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Perlu diketahui</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Peninjauan hanya membaca kode.</strong> Ia tidak membangun, menjalankan, atau menguji aplikasi Anda, dan tidak dapat melihat pengaturan database Anda. File di atas 400 KB tidak dibaca.</li>
<li><strong>Ini bukan sertifikasi SOC 2.</strong> Ini bukti tentang apa yang telah diperiksa. SEC-03, SEC-09, PRIV-01, dan PRIV-02 mencakup kontrol yang diperiksa dalam tinjauan SOC 2 dan GDPR.</li>
<li><strong>Ini tidak menggantikan pemindaian keamanan atau uji penetrasi.</strong> Gunakan keduanya bersama laporan.</li>
<li><strong>Anda dapat mengotomatiskannya.</strong> Panggil <code>POST /v1/projects/{id}/hardening/run</code> dengan token yang memiliki scope <code>agents:submit</code>. Membaca hasil memerlukan <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Pertanyaan</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Berapa lama peninjauan berlangsung?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tergantung kode Anda. Laporan contoh memerlukan 3 menit 45 detik untuk 86 file.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Seberapa sering sebaiknya dijalankan?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Setelah setiap putaran perbaikan dan sebelum setiap rilis.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bisakah dilakukan dengan paket gratis Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Save to GitHub memerlukan paket Emergent berbayar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah data dan unggahan saya ikut pindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Hanya kode yang diimpor.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah Think4Ever berafiliasi dengan Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak.</p>
</div>
</details>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Baca selanjutnya</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Dokumentasi Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Cara menambahkan co-developer dan kolaborator ke proyek Anda</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Cara membangun aplikasi dari intent di Think4Ever</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Bandingkan Think4Ever dengan pembuat aplikasi AI lainnya</a></li>
</ul>

</section>
