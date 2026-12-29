---
title: 'Pindahkan aplikasi Emergent anda ke Think4Ever dan dapatkan laporan Production Hardening'
seoTitle: 'Daripada Emergent ke Think4Ever: Production Hardening'
date: '2026-12-17'
description: 'Eksport kod aplikasi Emergent anda, import ke Think4Ever dan dapatkan laporan Production Hardening dengan skor, penemuan bersumber dan pembetulan.'
author: 'Sunil'
category: "Migrasi"
readTime: "6 min bacaan"
hideThumbnail: true
---

<section>
<p class="mt-4">Eksport kod sekali, import sekali, dan biarkan sembilan ejen penyemak memeriksanya. Anda mendapat skor kesediaan, keputusan bagi setiap semakan, dan fail di sebalik setiap penemuan.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-summary.png" width="1511" height="636" alt="Ringkasan kesediaan pengeluaran daripada laporan contoh: skor 33, gred E, dengan 14 gagal, 20 amaran, 2 lulus dan 3 tidak berkenaan" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sebelum anda bermula</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Projek Emergent pada pelan berbayar. Pada pelan percuma, Emergent memaparkan fail tetapi tidak menyerahkannya.</li>
<li>Akaun GitHub</li>
<li>Akaun Think4Ever. <a href="/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Daftar di think4ever.com</a>. Pelan percuma, Think Free, tiada yuran platform dan merangkumi 500 kredit serta satu projek, digunakan dengan kunci AI anda sendiri.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Apa yang dipindahkan</h2>

<p class="mt-4">Hanya kod anda: bahagian web React dan pelayan Python. Anda tidak perlu menyediakan pangkalan data MongoDB untuk mendapatkan laporan.</p>
<p class="mt-4">Rekod, fail dimuat naik, kunci AI Emergent dan halaman log masuk Emergent kekal di Emergent.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 1: Keluarkan kod daripada Emergent</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Di Emergent, buka projek anda.</li>
<li>Tekan <strong>+</strong> di bahagian bawah kiri kotak mesej dan pilih <strong>Save to GitHub</strong>.</li>
<li>Benarkan Emergent menggunakan akaun GitHub anda, pilih atau cipta repositori, dan tekan <strong>Save</strong>. Catat branch jika diminta.</li>
<li>Buka repositori di GitHub. Jika ia <strong>awam</strong>, salin alamatnya. Jika ia <strong>peribadi</strong>, pilih <strong>Code → Download ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/emergent-save-to-github.png" width="1234" height="421" alt="Menu tambah dalam kotak mesej Emergent dengan Save to GitHub ditandakan" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Save to GitHub terdapat dalam menu + pada kotak mesej.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 2: Bawa kod ke Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Di Think4Ever, cipta projek baharu. Pada skrin pertama, cari <strong>Production hardening</strong> dan pilih <strong>Harden a project</strong>.</li>
<li>Pilih sumber kod:
<ul class="list-disc pl-6 mt-2 space-y-2">
<li><strong>Public GitHub URL</strong> untuk repositori awam. Tampal alamatnya dan pilih branch tempat anda menyimpan.</li>
<li><strong>Upload a ZIP</strong> untuk repositori peribadi. Pilih ZIP daripada Langkah 1.</li>
</ul>
</li>
<li>Tekan <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/think4ever-onboarding.png" width="1256" height="424" alt="Skrin pertama Think4Ever dengan kad Production hardening ditandakan" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pilih Production hardening, bukan Analyze existing code.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/hardening-import-options.png" width="1512" height="684" alt="Pemilihan pangkalan kod untuk diperkukuh, dengan Upload a ZIP dan Public GitHub URL ditandakan" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pilih ZIP atau alamat GitHub awam.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/emergent/upload-zip.png" width="852" height="330" alt="Muat naik projek sebagai ZIP, dengan fail dipilih dan butang Import ditandakan" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Dengan ZIP: pilih fail, kemudian Import.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 3: Biarkan semakan berjalan</h2>

<p class="mt-4">Semakan bermula dengan sendirinya selepas import. Think4Ever terlebih dahulu memetakan aplikasi anda: teknologinya (React, Python dan MongoDB), aliran perniagaan, peranan, kebenaran dan objek data.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/building-concept.png" width="724" height="160" alt="Mesej: konsep sedang dibina daripada pangkalan kod anda, dan semakan Production Hardening bermula sejurus selepas itu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kemudian sembilan ejen penyemak melalui senarai semak, satu bagi setiap bidang: keselamatan, konfigurasi dan persekitaran, kebolehpercayaan dan pengendalian ralat, data dan pangkalan data, kebolehcerapan, prestasi dan kebolehskalaan, binaan, penggunaan dan operasi, pengujian dan kualiti, serta privasi dan pematuhan.</p>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/review-in-progress.png" width="1512" height="696" alt="Semakan sedang berjalan pada 44 peratus, bidang selesai ditanda dan keputusan muncul dalam senarai semak" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Semakan muncul apabila setiap bidang selesai. Anda boleh menutup tetingkap dan semakan tetap berjalan.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Nilai .env anda tidak dimasukkan dalam semakan.</strong> Penyemak hanya melihat nama pemboleh ubah. Seluruh repositori tidak pernah dihantar kepada model.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 4: Baca laporan anda</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Mulakan dengan ringkasan di bahagian atas. Ia menunjukkan skor dan gred, bilangan semakan mengikut status, dan isu paling mendesak.</li>
<li>Gunakan penapis di atas senarai semak. Buka <strong>Failed</strong> dahulu, kemudian <strong>Warnings</strong>.</li>
<li>Buka satu semakan untuk melihat penemuan, fail dan baris berkaitan, serta pembetulan yang disyorkan.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/report-checklist.png" width="890" height="758" alt="Senarai semak laporan dengan penapis gagal, amaran, lulus dan tidak berkenaan, memaparkan semakan keselamatan" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Senarai semak daripada laporan contoh aplikasi lain, dengan penapis di bahagian atas.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Maksud setiap status</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Passed (lulus)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Kod menunjukkan semakan dipenuhi.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Warning (amaran)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Dipenuhi sebahagiannya, dengan tahap keterukan.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Failed (gagal)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Tidak dipenuhi, dengan tahap keterukan.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Not applicable (tidak berkenaan)</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Tidak sesuai dengan aplikasi anda. Tidak dikira dalam skor.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Maksud setiap gred</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900">Gred</th><th class="py-3 px-4 font-semibold text-gray-900">Skor</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top">A</td>
<td class="py-3 px-4 text-gray-800 align-top">90 ke atas</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">B</td>
<td class="py-3 px-4 text-gray-800 align-top">75 hingga 89</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">C</td>
<td class="py-3 px-4 text-gray-800 align-top">60 hingga 74</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">D</td>
<td class="py-3 px-4 text-gray-800 align-top">40 hingga 59</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top">E</td>
<td class="py-3 px-4 text-gray-800 align-top">Bawah 40</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cara skor dikira</h3>

<p class="mt-4">Semakan yang lulus dikira satu, amaran setengah, dan yang gagal sifar. Skor ialah jumlah tersebut sebagai peratusan daripada semua semakan yang digredkan.</p>

<p class="mt-4">Laporan contoh mempunyai 2 lulus, 20 amaran dan 14 gagal: (2 + 10) ÷ 36 = <strong>33</strong>. Tahap keterukan tidak mengubah skor. Gunakannya untuk menentukan apa yang perlu dibetulkan dahulu.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Perkara yang perlu diteliti dalam aplikasi Emergent</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Akses pangkalan data:</strong> anggap mendesak penemuan tentang cara kod mengendalikan rentetan sambungan atau kata laluan MongoDB.</li>
<li><strong>Log masuk:</strong> jika aplikasi anda menggunakan halaman log masuk Emergent, rancang halaman sendiri. Penemuan keselamatan menunjukkan sama ada halaman dan data dilindungi.</li>
<li><strong>Muat naik dan tugas berjadual:</strong> penemuan kebolehpercayaan dan data di sini biasanya bermaksud menambah storan fail atau memindahkan kerja ke tempat lain.</li>
</ul>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 5: Betulkan penemuan</h2>

<p class="mt-4">Betulkan satu penemuan dengan <strong>Fix this check</strong> dalam semakan yang dibuka. Atau tekan <strong>Fix findings</strong> di bahagian bawah laporan untuk menghantar semua semakan gagal serta amaran kritikal dan tinggi, sehingga 12 sekali gus.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-this-check.png" width="754" height="630" alt="Semakan dibuka dengan penemuan, bukti, cadangan dan butang Fix this check ditandakan" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Semakan dibuka: penemuan, bukti, cadangan dan Fix this check.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full max-w-full mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/fix-findings.png" width="1512" height="42" alt="Bar di bahagian bawah laporan dengan bilangan penemuan sedia dibetulkan dan butang Fix findings ditandakan" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Fix findings menghantar yang paling penting bersama-sama.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pilih siapa yang membetulkan</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200"><th class="py-3 px-4 font-semibold text-gray-900"></th><th class="py-3 px-4 font-semibold text-gray-900">Ejen Think4Ever (mod DEV)</th><th class="py-3 px-4 font-semibold text-gray-900">Alat pengekodan anda sendiri melalui MCP</th></tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Apa yang anda lakukan</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Baca perubahan yang dirancang, kemudian tekan <strong>Confirm &amp; Apply</strong> atau <strong>Reject</strong>.</td>
<td class="py-3 px-4 text-gray-800 align-top">Salin permintaan pembetulan ke dalam Claude Code, Cursor, Codex atau alat MCP lain.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Tempat kod berubah</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Di ruang kerja Think4Ever anda</td>
<td class="py-3 px-4 text-gray-800 align-top">Di salinan setempat anda</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Kos</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Kredit Think4Ever</td>
<td class="py-3 px-4 text-gray-800 align-top">Langganan anda sendiri, tanpa kredit</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 align-top"><strong>Sebelum semakan seterusnya</strong></td>
<td class="py-3 px-4 text-gray-800 align-top">Tiada apa-apa</td>
<td class="py-3 px-4 text-gray-800 align-top">Import semula kod yang diubah, jika tidak semakan akan menilai kod lama.</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/choose-fixer.png" width="787" height="811" alt="Bagaimana anda mahu membetulkannya: Claude Code, Cursor, Codex atau ejen Think4Ever dalam mod DEV" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pilih alat sendiri atau ejen Think4Ever.</figcaption>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/confirm-and-apply.png" width="502" height="811" alt="Perubahan dirancang disenaraikan mengikut fail, dengan butang Reject dan Confirm and Apply" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Pelan menyenaraikan setiap fail. Tiada apa berubah sehingga anda mengesahkan.</figcaption>
</figure>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Pembetulan tidak muncul sendiri di Emergent.</strong> Ejen tidak membuat commit untuk anda. Simpan pembetulan dengan commit dan push dari tetingkap <strong>Version Control</strong>. Jika anda juga terus membina di Emergent, tarik versi terkini daripada GitHub di sana sebelum menggunakan Save to GitHub semula, supaya kedua-dua salinan tidak bercanggah.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 6: Jalankan semula dan eksport laporan</h2>

<ol class="list-decimal pl-6 mt-4 space-y-2">
<li>Tekan <strong>Run again</strong>. Semakan baharu menunjukkan sama ada pembetulan anda berjaya.</li>
<li>Bandingkan skor baharu dengan larian terdahulu dalam sejarah.</li>
<li>Ulangi Langkah 5 dan 6 sehingga anda berpuas hati dengan hasilnya.</li>
<li>Tekan <strong>PDF</strong> untuk mengeksport laporan dan berkongsinya.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/hardening/run-again-pdf.png" width="766" height="290" alt="Bahagian atas laporan dengan anak panah ke Run again dan butang PDF ditandakan" class="w-full h-auto" />
</div>
<figcaption class="mt-3 text-sm text-center text-gray-500">Run again dan PDF berada di bahagian atas kanan laporan.</figcaption>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 7: Terbitkan aplikasi</h2>

<p class="mt-4">Aplikasi anda belum dalam talian. Buka <strong>Publish App</strong> (dalam Dev Mode ia ada di menu <strong>Run</strong>; dalam Design Mode di bawah <strong>MCP &amp; Tools</strong>), pilih alamat dan tekan <strong>Publish</strong>. Ia mengambil satu hingga dua minit dan aplikasi berjalan dengan HTTPS. Jika aplikasi anda menggunakan Supabase, sambungkannya dalam tetingkap yang sama. Setiap projek yang anda simpan menggunakan 90 kredit sebulan; Think Free termasuk satu projek tanpa bayaran.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Untuk pengetahuan anda</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Semakan hanya membaca kod.</strong> Ia tidak membina, menjalankan atau menguji aplikasi anda, dan tidak dapat melihat tetapan pangkalan data anda. Fail melebihi 400 KB tidak dibaca.</li>
<li><strong>Ini bukan pensijilan SOC 2.</strong> Ia bukti tentang apa yang telah disemak. SEC-03, SEC-09, PRIV-01 dan PRIV-02 meliputi kawalan yang diperiksa dalam semakan SOC 2 dan GDPR.</li>
<li><strong>Ia tidak menggantikan imbasan keselamatan atau ujian penembusan.</strong> Gunakan kedua-duanya bersama laporan.</li>
<li><strong>Anda boleh mengautomasikannya.</strong> Panggil <code>POST /v1/projects/{id}/hardening/run</code> dengan token yang mempunyai skop <code>agents:submit</code>. Membaca keputusan memerlukan <code>projects:read</code>.</li>
</ul>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Soalan</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Berapa lama semakan mengambil masa?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ia bergantung pada kod anda. Laporan contoh mengambil 3 minit 45 saat untuk 86 fail.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Berapa kerap saya perlu menjalankannya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Selepas setiap pusingan pembetulan dan sebelum setiap keluaran.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bolehkah ini dibuat dengan pelan percuma Emergent?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Save to GitHub memerlukan pelan Emergent berbayar.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah rekod dan muat naik saya turut berpindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Hanya kod diimport.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah Think4Ever bergabung dengan Emergent?</span>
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
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Bacaan lanjut</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><a href="https://think4ever.com/docs/production_hardening/" class="text-blue-600 hover:underline">Dokumentasi Production Hardening</a></li>
<li><a href="/tutorials/add-co-developers-and-collaborators/" class="text-blue-600 hover:underline">Cara menambah pembangun bersama dan kolaborator ke projek anda</a></li>
<li><a href="/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Cara membina aplikasi daripada niat dalam Think4Ever</a></li>
<li><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Bandingkan Think4Ever dengan pembina aplikasi AI lain</a></li>
</ul>

</section>
