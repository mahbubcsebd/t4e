---
title: "Menggunakan Blueprint Secara Nyata"
description: "Cara memakai artefak desain Think4Ever per fase SDLC dan peran: kebutuhan, alur, aturan, data, arsitektur, desain UI, dan laporan kesiapan."
category: "Desain & Bangun"
readTime: "8 menit baca"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ikhtisar</h2>
<p>Setiap proyek Think4Ever menghasilkan Blueprint Hidup: kebutuhan, alur, aturan, data, arsitektur, dan layar, semuanya terhubung dan dapat ditinjau. <strong>Panduan ini membahas apa yang Anda lakukan dengan artefak tersebut setelah memilikinya</strong>: mana yang penting di setiap fase pengiriman, siapa yang perlu membuka apa, dan apa yang dihemat oleh tim.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Jalur pengiriman:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Niat bisnis</span>
<span class="text-gray-400">atau</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Kode yang ada</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Blueprint Hidup</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Bangun dengan agen mana pun</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Verifikasi &amp; kuatkan</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Ubah dengan aman</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI membuat kode murah. Blueprint menjaganya tetap benar.</h2>

<p>Agen koding bekerja dari apa pun yang ada di sesinya. Masing-masing orang hanya melihat irisan sistemnya sendiri. Artefak desain Think4Ever adalah catatan bersama yang dibaca keduanya, sehingga keputusan yang dibuat saat tinjauan kebutuhan tetap sama dengan acuan yang dibangun agen tiga minggu kemudian.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kejelasan</h3>
<p class="text-sm text-gray-600">Semua orang melihat sistem yang sama, dalam tampilan yang sesuai dengan perannya: alur untuk analis, ERD untuk insinyur, skor kesiapan untuk pimpinan.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Koherensi</h3>
<p class="text-sm text-gray-600">Setiap agen dan setiap pengembang membangun dari spesifikasi yang telah ditinjau yang sama, ditarik melalui MCP ke Claude Code, Cursor, Codex, atau agen Think4Ever sendiri.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kendali</h3>
<p class="text-sm text-gray-600">Perubahan diperiksa terhadap aturan dan alur yang disetujui terlebih dahulu, sehingga konflik terlihat saat tinjauan, bukan di produksi.</p>
</div>
</div>

<p class="mt-4">Artefak yang sama keluar baik saat Anda memulai dari satu kalimat niat bisnis (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) maupun dari repositori (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Itulah yang membuatnya berguna di seluruh siklus hidup: build baru dan sistem warisan akhirnya dijelaskan dengan cara yang sama.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Isi blueprint, dan pertanyaan yang dijawab masing-masing</h2>

<p>Tiga belas artefak dalam lima kelompok. Setiap kartu menyebut pertanyaan yang diselesaikannya, cara memakainya, dan siapa yang mendapat manfaat terbesar darinya.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Niat <span class="text-sm font-normal text-gray-500 ml-2">Apa yang sedang kita bangun, dan untuk siapa?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Kebutuhan</h4>
<span class="text-xs text-gray-500">tab &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apakah kita menyepakati tujuannya sebelum siapa pun menulis kode?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Tujuan, peran pengguna, epic, fitur, dan user story, dihasilkan oleh ThinkBrain dari tujuan dan jawaban Anda, lalu disetujui oleh Anda.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Menghilangkan centang cakupan yang tidak diinginkan, mengunci MVP, dan memberi setiap artefak berikutnya satu sumber turunan tunggal.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manajer bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pimpinan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Peta konsep</h4>
<span class="text-xs text-gray-500">tab &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apa bagian-bagian besarnya, dan bagaimana semuanya terhubung?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Blok konsep untuk setiap layar dan blok penyusun, dikelompokkan menurut modul, masing-masing dengan ringkasan bahasa sehari-hari, kolom, tindakan, koneksi, dan fase peta jalan.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Memeriksa desain sudah lengkap secara fungsional, memetakan dependensi, dan mengenalkan anggota baru tanpa membaca kode.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arsitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pengembang</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Manajer bisnis</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Arsitektur fungsional</h4>
<span class="text-xs text-gray-500">tab &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apa yang sebenarnya dilakukan aplikasi ini, dari awal hingga akhir?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Semua layar dan alur dipetakan menyeluruh sebagai satu konsep aplikasi.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Memandu pemangku kepentingan menelusuri seluruh produk dalam satu tampilan, atau memahami aplikasi warisan tanpa membuka kode.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manajer bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arsitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Mitra</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Perilaku <span class="text-sm font-normal text-gray-500 ml-2">Bagaimana seharusnya bekerja, dan apa yang harus selalu benar?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Alur bisnis</h4>
<span class="text-xs text-gray-500">tab &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apa yang terjadi, langkah demi langkah, saat pengguna melakukan ini?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Setiap proses dari pemicu hingga hasil: aktor, langkah bernomor, keputusan, jalur berhasil dan gagal, serta data yang disentuh.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Menemukan celah UX sebelum build, dan menurunkan skenario uji langsung dari jalur berhasil serta gagal.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manajer bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pengembang</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Aturan bisnis</h4>
<span class="text-xs text-gray-500">tab &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Logika apa yang mengatur bisnis, terlepas dari kode?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Bahasa sehari-hari dan ekspresi singkat, jenis aturan, tingkat keparahan, fase peta jalan, objek/alur tertaut, dan perilaku saat dilanggar.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Meninjau bersama pemilik bisnis, menangkap logika yang tidak pernah dituliskan, dan memeriksa perubahan yang diusulkan terhadap niat yang disetujui.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manajer bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Keamanan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pengembang</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Peran &amp; izin</h4>
<span class="text-xs text-gray-500">tab &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Siapa dapat melihat dan melakukan apa?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Jenis pengguna dan tindakan yang diizinkan, membentuk daftar kontrol akses untuk frontend dan API.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Menetapkan akses sebelum kode ada, lalu menguji dan mengaudit berdasarkannya.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Keamanan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arsitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Struktur <span class="text-sm font-normal text-gray-500 ml-2">Terbuat dari apa, dan ke mana data mengalir?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Objek data</h4>
<span class="text-xs text-gray-500">tab &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apa saja kata benda dalam sistem ini?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Entitas beserta kolom, tipe, dan kunci, serta relasinya (misalnya hewan peliharaan masuk ke satu kategori; pesanan per hewan peliharaan).</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Memberi setiap agen skema nyata agar tidak ada agen yang mengarangnya sendiri.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Pengembang</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arsitek</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Peta integrasi &amp; API</h4>
<span class="text-xs text-gray-500">tab &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Dengan apa sistem ini berkomunikasi di luar sistem?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Sistem eksternal (pembayaran, model AI, identitas), titik pertukaran data, endpoint API, kejadian siklus hidup, dan konfigurasi.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Mengenali risiko pihak ketiga dan perubahan kontrak sejak dini, serta merencanakan lingkungan.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arsitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Keamanan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pengembang</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Arsitektur teknis &amp; diagram</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Bagaimana sistem dibangun, dan bagaimana data bergerak?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Komponen per lapisan yang tertaut ke berkas sumber, ditambah diagram (ERD, DFD, keamanan, infrastruktur, sekuens, tumpukan teknologi).</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Meninjau keputusan desain, memberi penjelasan kepada auditor, dan menjaga diagram terus selaras dengan kode secara permanen.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arsitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Keamanan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pimpinan</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Pengalaman <span class="text-sm font-normal text-gray-500 ml-2">Apa yang akan dilihat pengguna?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Desain UI</h4>
<span class="text-xs text-gray-500">tab &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apakah ini produk yang kita setujui, sebelum kita membayar untuk membangunnya?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Satu layar per blok konsep, pratinjau interaktif semua layar, tampilan desktop/tablet/ponsel, suntingan tunjuk-dan-minta.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Mendapatkan persetujuan tampilan dan alur sejak dini; agen koding membangun layar demi layar mengikuti UI yang direncanakan.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manajer bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pengembang</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pimpinan</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Pengiriman &amp; jaminan <span class="text-sm font-normal text-gray-500 ml-2">Apa yang kita rilis, dalam urutan apa, dan apakah sudah siap?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Dokumen kebutuhan</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apa yang saya kirimkan ke pemangku kepentingan yang tidak akan masuk ke sistem?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Ringkasan Konsep, Spesifikasi Fungsional, Spesifikasi Teknis, dan Desain Database, dibuat ulang dari blueprint hidup.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Menyerahkan spesifikasi formal kepada sponsor, klien, dan auditor yang sesuai dengan apa yang benar-benar dibangun.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Pimpinan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Mitra</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Manajer bisnis</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Fase peta jalan &amp; rencana build</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apa yang kita bangun terlebih dahulu, dan siapa yang membangunnya?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> Fase yang diturunkan dari desain, serta rencana yang dapat ditinjau di mana tiap langkah menyebut halaman, API, agen, dan layar target.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Merilis secara bertahap, menyetujui rencana sebelum apa pun dijalankan, dan melacak progres langkah demi langkah.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Manajer bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arsitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pimpinan</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Laporan kesiapan produksi</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apakah ini aman untuk diletakkan di hadapan pengguna nyata?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Berisi</strong> 39 pemeriksaan di 9 pilar beserta temuan, skor kesiapan, dan peringkat A&ndash;E, dengan serah terima Fix findings lewat MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Menjaga gerbang rilis, memprioritaskan perbaikan berdasarkan keparahan, dan menyimpan bukti atas apa yang diaudit.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Audiens:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Keamanan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pimpinan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arsitek</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Artefak mana yang paling berperan di fase mana</h2>

<p>Blueprint bukanlah artefak fase desain yang lalu disimpan di laci. Sebagian besar artefak terus bekerja melewati build, pengujian, dan perubahan.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Legenda:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Utama:</strong> artefak ini menggerakkan keputusan di sini
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Pendukung:</strong> dikonsultasikan atau dijadikan pembanding
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artefak</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Temukan &amp; definisikan</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Rancang</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Bangun</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Uji &amp; verifikasi</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Rilis &amp; kuatkan</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Operasikan &amp; ubah</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Kebutuhan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Peta konsep</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Arsitektur fungsional</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Alur bisnis</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Aturan bisnis</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Peran &amp; izin</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Objek data</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Peta integrasi &amp; API</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Arsitektur teknis &amp; diagram</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Desain UI</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Dokumen kebutuhan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Peta jalan &amp; rencana build</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Laporan kesiapan produksi</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Pendukung"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Utama"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Enam momen di mana blueprint memberi hasil nyata</h2>

<p>Untuk tiap fase: momen yang sedang Anda jalani, artefak yang dibuka, tindakan yang dilakukan dengannya, dan apa yang diperoleh tim kembali. Layar diambil dari proyek Think4Ever nyata; klik salah satu untuk memperbesar.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 1 &middot; Temukan &amp; Definisikan</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ubah tujuan bisnis menjadi cakupan yang disetujui semua pihak</h3>
<p class="text-sm italic text-gray-600 mb-4">Anda punya ide, ringkasan, atau backlog Jira, serta sekelompok orang yang masing-masing membayangkan hal berbeda.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Tuliskan tujuan sebagai hasil akhir.</strong> &ldquo;Pelanggan dapat meminta pengembalian dana, manajer meninjau pengecualian, setiap keputusan tetap terlihat oleh pelanggan.&rdquo; Lampirkan spesifikasi atau impor dari Jira jika ada.</li>
<li><strong>Jawab pertanyaan ThinkBrain</strong> di Analisis Kebutuhan. Gunakan <em>Let AI decide</em> saat ragu dan tinjau pilihannya nanti.</li>
<li><strong>Tinjau Kebutuhan yang dihasilkan</strong> bersama-sama: tujuan, peran, epic, user story. Hilangkan centang yang di luar cakupan, lalu klik Approve &amp; Build.</li>
<li><strong>Bacakan aturan bisnis dengan lantang</strong> bersama pemilik bisnis. Itulah keputusan yang paling sering dibiarkan tersirat.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Yang Anda dapatkan</span>
Definisi produk yang disetujui dan berbahasa sederhana yang menjadi sumber turunan setiap artefak dan setiap agen berikutnya. Perbedaan pendapat muncul saat tinjauan, bukan saat demo sprint.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Layar Rancang aplikasi yang menanyakan apa yang harus dicapai aplikasi, dengan kotak tujuan bisnis dan desain solusi siap pakai" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Mulai dari hasil akhir.</strong> Kotak tujuan, ditambah 299 desain solusi siap pakai sebagai titik awal.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Tinjauan kebutuhan mencantumkan user story yang dihasilkan dengan kotak centang serta tombol Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Setujui sebelum apa pun dibangun.</strong> Peran, epic, dan user story, masing-masing dapat dicentang.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 2 &middot; Rancang</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Lihat seluruh sistem sebelum Anda membayar untuk membangunnya</h3>
<p class="text-sm italic text-gray-600 mb-4">Kebutuhan sudah disetujui. Kini pertanyaannya adalah apakah desainnya lengkap, konsisten, dan dapat dibangun.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Buka ringkasan Concept Ready.</strong> Ringkasan ini menghitung apa yang dibuat: blok konsep, objek data, alur, aturan, integrasi, dan peran.</li>
<li><strong>Telusuri alur bisnis</strong> untuk perjalanan utama. Pastikan tiap keputusan memiliki jalur berhasil maupun gagal, dan tiap langkah menyentuh data yang tepat.</li>
<li><strong>Hasilkan layar UI</strong>, satu per blok konsep, dan klik Preview Designs untuk menelusuri produk layaknya purwarupa interaktif.</li>
<li><strong>Tinjau arsitektur dan objek data</strong> bersama tech lead. Perbaiki apa pun di tahap ini, melalui chat atau suntingan langsung, selagi masih murah.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Yang Anda dapatkan</span>
Pandangan 360 derajat atas aplikasi sebelum pengembangan: niat bisnis, spesifikasi teknis, tampilan dan nuansa, serta alur kerja operasional, saling terhubung sehingga perubahan di satu sisi tampil di sisi lainnya.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Dialog Concept Ready di atas peta konsep mencantumkan jumlah blok konsep, objek data, alur, aturan, integrasi, dan peran" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Untuk contoh perencanaan pensiun, 75 item blueprint dari satu paragraf niat.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Kanvas Alur bisnis menampilkan langkah proses dan percabangannya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Alur bisnis</strong> beserta keputusan dan data per langkah.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Tab UI Designs dengan kisi layar yang dihasilkan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Desain UI,</strong> satu layar per blok konsep.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 3 &middot; Bangun</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Beri setiap agen koding spesifikasi yang sama yang telah ditinjau</h3>
<p class="text-sm italic text-gray-600 mb-4">Kode segera ditulis, mungkin oleh beberapa orang dan beberapa agen sekaligus.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Pilih siapa yang membangun.</strong> Agen Think4Ever di platform, atau Claude Code, Cursor, Codex, dan alat MCP lainnya dengan langganan Anda sendiri. Blueprint menjadi spesifikasi yang dapat dibaca mesin dalam kedua skenario.</li>
<li><strong>Hubungkan agen Anda sekali saja</strong> melalui MCP &amp; Tools. Agen lalu membaca konsep, alur, aturan, objek data, dan layar alih-alih menebaknya.</li>
<li><strong>Rencanakan per fase peta jalan.</strong> Centang hanya fase yang ingin dibangun sekarang, klik Draft plan, lalu tinjau halaman, API, data, agen, dan layar target tiap langkah sebelum menekan Confirm and run.</li>
<li><strong>Bangun layar demi layar</strong> mengikuti UI yang direncanakan. Tim yang melewatkan desain UI membiarkan alat koding mengarang layarnya sendiri, dan hasilnya tampak jelas.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Yang Anda dapatkan</span>
Agen mengimplementasikan sistem yang terdefinisi alih-alih mengarangnya. Dalam satu sesi Claude Code, agen menarik ERD 23 entitas beserta aturan bernama dari Think4Ever lalu menulis kode berdasarkannya, tanpa penjelasan ulang.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Dialog tinjau rencana mencantumkan langkah build beserta halaman, API, dan agen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Tinjau rencana.</strong> Setiap langkah menyebut apa yang dibangun dan agen mana yang mengerjakannya. Tidak ada yang berjalan sebelum Anda mengonfirmasi.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Dialog How do you want to build it menampilkan Claude Code, Cursor, Codex, dan Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Agen Anda, blueprint kami.</strong> Alat eksternal tidak memakai kredit Think4Ever.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Server Think MCP terhubung ke Claude Code, Codex, Cursor, VS Code, Gemini CLI, dan Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> menyajikan blueprint ke klien MCP mana pun.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 4 &middot; Uji &amp; Verifikasi</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Uji terhadap apa yang disetujui, bukan apa yang kebetulan ditulis di kode</h3>
<p class="text-sm italic text-gray-600 mb-4">Aplikasi berjalan. Aplikasi yang berjalan adalah hasil build, bukan bukti bahwa setiap kebutuhan terpenuhi.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Ubah alur menjadi skenario uji.</strong> Pemicu, aktor, langkah, dan jalur gagal tiap alur adalah kerangka uji yang siap pakai.</li>
<li><strong>Uji setiap jalur pelanggaran aturan.</strong> Aturan menyatakan persis apa yang seharusnya terjadi saat dilanggar (tolak dengan kode 400, autentikasi ulang, format ulang), sehingga hasil yang diharapkan sudah tertulis.</li>
<li><strong>Periksa akses terhadap Peran &amp; izin,</strong> satu peran pada satu waktu.</li>
<li><strong>Bandingkan layar yang dibangun dengan desain UI,</strong> lalu catat ketidaksesuaian sebagai tugas dengan konteks blueprint terlampir.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Yang Anda dapatkan</span>
Garis keterlacakan dari aturan yang disetujui hingga hasil pengujian. Contoh dari situs Think4Ever sendiri: jendela pengembalian dana yang disetujui 24 jam tetapi diimplementasikan 48 jam ditandai sebelum rilis, bukan setelah keluhan pelanggan.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Daftar aturan bisnis menampilkan jenis aturan, tingkat keparahan, fase, ekspresi, objek dan alur tertaut, serta perilaku saat dilanggar" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Aturan bisnis, Petstore.</strong> &ldquo;Username is the unique business key&rdquo;: ekspresi <code>!exists(user, user.username)</code>, tertaut ke pendaftaran dan profil, ditolak dengan 400 saat dilanggar.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Panel detail alur bisnis dengan pemicu, aktor, dan langkah bernomor" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Detail alur.</strong> Pet Search &amp; Discovery: validasi status, jalankan kueri, kembalikan daftar atau 400. Itu langsung menjadi satu kasus uji.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 5 &middot; Rilis &amp; Kuatkan</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Putuskan rilis atau tunda berdasarkan bukti</h3>
<p class="text-sm italic text-gray-600 mb-4">Seseorang harus memberi persetujuan akhir. Saat ini hal itu sering menjadi keputusan firasat atas kode yang tidak ditinjau menyeluruh oleh siapa pun.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Jalankan Production Hardening.</strong> Satu agen peninjau per pilar membaca konsep, pohon berkas, dan kode, lalu menilai 39 pemeriksaan.</li>
<li><strong>Baca ringkasannya terlebih dahulu.</strong> Ringkasan menyebutkan perbaikan paling mendesak dalam bahasa sederhana, sebelum daftar periksa.</li>
<li><strong>Klik Fix findings</strong> untuk menyerahkan pemeriksaan yang gagal ke agen Think4Ever atau agen Anda sendiri melalui MCP, lalu jalankan ulang.</li>
<li><strong>Bangun ulang dokumen kebutuhan</strong> agar spesifikasi yang Anda serahkan kepada sponsor, klien, atau auditor sesuai dengan rilisnya.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Yang Anda dapatkan</span>
Skor kesiapan, peringkat, dan daftar temuan yang dapat diekspor dan disimpan, alih-alih sekadar jaminan lisan dalam rapat.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Laporan kesiapan produksi untuk Natter dengan skor 57, Peringkat D, 2 gagal, 15 peringatan, 5 lulus, dan daftar periksa keamanan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Laporan kesiapan Natter.</strong> 86 berkas ditinjau dalam waktu kurang dari enam menit: skor 57, Peringkat D. Temuan teratas, SEC-03, adalah hilangnya otorisasi sisi server: pengguna terhubung mana pun dapat menyamar sebagai siapa saja.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Halaman Dokumen Kebutuhan dengan kartu Ringkasan Konsep, Spesifikasi Fungsional, Spesifikasi Teknis, dan Desain Database" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Dokumen kebutuhan</strong>, masing-masing dengan Open dan Rebuild, dibuat ulang dari blueprint terkini.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fase 6 &middot; Operasikan &amp; Ubah</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ubah sistem yang ada tanpa merusaknya</h3>
<p class="text-sm italic text-gray-600 mb-4">Aplikasi sudah berjalan, atau merupakan warisan, dan orang-orang yang menulisnya mungkin sudah tidak ada. Setiap perubahan membawa risiko.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Petakan kodenya.</strong> Pilih Analyze existing code, arahkan ke repositori dan branch. Repositori sumber tidak diubah.</li>
<li><strong>Lakukan onboarding dengan ringkasan.</strong> Anggota tim baru membaca ringkasan layar dan alur bisnis terlebih dahulu, lalu arsitekturnya. Jauh lebih cepat daripada membaca kode.</li>
<li><strong>Rencanakan perubahan di blueprint.</strong> Sunting blok, item, koneksi, atau fasenya, lalu periksa alur, aturan, dan objek mana saja yang disentuhnya.</li>
<li><strong>Pindai ulang setelah perubahan di luar platform.</strong> Jika kode berubah di luar Think4Ever, pemindaian ulang mengembalikan keselarasan blueprint.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Yang Anda dapatkan</span>
Dokumentasi yang dipulihkan untuk sistem yang tidak memilikinya, onboarding lebih cepat, serta perubahan yang diperiksa dampaknya sebelum diterapkan.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Arsitektur layar dan blok OpenAPI Petstore dikelompokkan dalam modul beserta perjalanan pelanggan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, dipetakan dari kode.</strong> Empat modul dan perjalanan pelanggan: otorisasi, jelajahi, lihat hewan peliharaan, buat dan kelola pesanan.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Arsitektur teknis aplikasi dengan komponen dikelompokkan berdasarkan lapisan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Arsitektur teknis</strong> per lapisan, setiap blok tertaut ke berkasnya.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Dialog Edit Block dengan fase, item, dan koneksi" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Sunting blok</strong>: fase, item, dan koneksi.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Blueprint yang sama, klik pertama berbeda</h2>

<p>Persona mengikuti draf Nilai dan Diferensiasi proyek. Setiap panel menjelaskan pertanyaan utama peran tersebut, artefak yang paling dulu dibuka, rutinitas singkat, dan hasil yang dapat diklaim setelahnya.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Pimpinan bisnis &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Apakah kita mendapatkan kendali dan imbal hasil dari apa yang kita belanjakan pada pengembangan AI?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka pertama kali:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Laporan kesiapan produksi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dokumen kebutuhan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fase peta jalan</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Periksa skor kesiapan dan peringkat pada setiap kandidat rilis.</li>
<li>Baca Ringkasan Konsep untuk program yang Anda sponsori.</li>
<li>Minta fase peta jalan sebelum penganggaran, bukan setelahnya.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Satu catatan terkelola lintas tim, vendor, dan agen; pengetahuan yang tetap tinggal di perusahaan; bukti siap saat auditor atau pelanggan meminta.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Skalakan pengembangan AI tanpa kehilangan kendali atas apa yang dibangun.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Manajer bisnis &middot; Pemilik produk, BA, manajer pengiriman</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Apakah yang dirilis akan sesuai dengan yang kami setujui?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka pertama kali:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Kebutuhan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Alur bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Aturan bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Desain UI</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Setujui kebutuhan dan hilangkan centang cakupan yang di luar batas.</li>
<li>Telusuri alur utama dan klik pratinjau UI bersama pemangku kepentingan.</li>
<li>Tinjau keparahan tiap aturan dan perilaku saat dilanggar, lalu setujui rencana build per fase.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Apa yang dirilis sesuai dengan yang disetujui, dengan jauh lebih sedikit kejutan di akhir dan garis pelacakan dari aturan ke kode.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Setujui niatnya. Pastikan itu yang dibangun.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Arsitek &middot; Tech lead</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Bagaimana saya menjaga desain tetap utuh ketika sepuluh agen menulis kode?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka pertama kali:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arsitektur teknis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Objek data</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Peta integrasi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Peta konsep</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Tinjau arsitektur per lapisan dan ERD sebelum build dimulai.</li>
<li>Hubungkan agen tim melalui MCP agar semuanya membaca kontrak yang sama.</li>
<li>Periksa dampak di blueprint sebelum menyetujui perubahan; jalankan hardening sebelum setiap rilis.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Arsitektur yang ditegakkan, bukan sekadar didokumentasikan, serta refactoring dan modernisasi sistem warisan yang lebih aman.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Arsitektur Anda, ditegakkan di setiap agen.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Pengembang</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Mengapa saya terus menjelaskan ulang produk ini ke setiap agen?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka pertama kali:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Peta konsep &amp; ringkasan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Objek data</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Aturan bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Desain UI</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Hubungkan Claude Code, Cursor, atau Codex ke proyek sekali saja.</li>
<li>Minta agen menarik konsep, skema, dan aturan sebelum menulis kode.</li>
<li>Pada repositori warisan, baca ringkasan blok dan alur terlebih dahulu.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Lebih sedikit penulisan prompt ulang dan pengerjaan ulang, agen berhenti mengarang skema, dan onboarding ke kode asing tanpa membacanya baris demi baris.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Berhenti menjelaskan ulang produk Anda ke setiap agen.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Keamanan &middot; Risiko &amp; Kepatuhan</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Apa yang seharusnya dilakukan sistem ini, dan bisakah saya membuktikannya?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka pertama kali:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Alur bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Aturan bisnis</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Peran &amp; izin</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Laporan kesiapan</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Turunkan kasus uji dari jalur gagal alur dan pelanggaran aturan.</li>
<li>Uji akses satu peran pada satu waktu terhadap matriks izin.</li>
<li>Gunakan DFD, diagram keamanan, dan laporan hardening sebagai bukti tinjauan.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Dokumentasi, alur data, dan aturan tertaut untuk kode yang tidak mereka tulis, serta temuan yang diurutkan menurut keparahan.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Tinjau sistemnya, bukan hanya diff-nya.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Mitra Konsultasi &amp; Pengiriman</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Bagaimana saya menyerahkan hasil yang terkelola dan melakukan serah terima dengan rapi?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka pertama kali:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arsitektur fungsional</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dokumen kebutuhan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rencana build</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Petakan sistem klien yang ada pada minggu pertama.</li>
<li>Sepakati cakupan dan fase pada blueprint, bukan di slide.</li>
<li>Serahkan blueprint beserta spesifikasi yang dibangun ulang bersama kode.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Metode pengiriman yang dapat diulang dan dijual sebagai hasil nyata, dengan pengetahuan ditransfer secara rapi ke klien.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Pahami, enkode, bangun, kelola.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tiga proyek, dari awal hingga akhir</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Dari niat</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Perencana pensiun AI</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Satu paragraf: aplikasi perencanaan pensiun pribadi yang memberi saran layaknya bankir investasi profesional. Setelah penemuan penuh dan satu persetujuan, ThinkBrain menghasilkan blueprint di bawah ini.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">23</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">blok</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">20</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">objek data</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">alur</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">aturan</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">integrasi</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">peran</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 layar, dari Login hingga Scenario Modeling dan Admin Console di tiga fase peta jalan. Agen menuntaskan rencana 22 langkah menuju peluncuran.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Dari kode yang ada</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">API Spring Boot publik untuk hewan peliharaan, pesanan, dan pengguna, diimpor dari GitHub (26 berkas). Tidak seorang pun menulis dokumen desain; Think4Ever memulihkannya.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">layar</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">alur</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">aturan</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">objek</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">peran</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">modul</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Aturan seperti &ldquo;Nama pengguna unik&rdquo; dan &ldquo;Token sesi kedaluwarsa setelah 1 jam&rdquo; dipulihkan langsung ke bahasa sehari-hari untuk dikonfirmasi.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Penguatan produksi</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Aplikasi pesan Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Frontend pesan React yang dibangun dengan Lovable. Tampak sudah selesai. Tinjauan kesiapan berkata sebaliknya.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">kesiapan</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">peringkat</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">berkas</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">gagal</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">peringatan</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">lulus</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Identitas sepenuhnya disuplai oleh klien, sehingga siapa pun dapat menyamar sebagai siapa saja. Langsung diserahkan ke agen melalui Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Peta Struktur Proyek terisi per domain saat analisis kode" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Peta struktur</strong> terisi per domain saat Petstore dianalisis.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Ringkasan berbahasa sederhana dari sebuah layar: di mana letaknya dan siapa yang memakainya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Ringkasan blok</strong>: apa yang dapat dilakukan di sini, siapa penggunanya, hal yang perlu diketahui.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Objek data Pet, User, Order, Category, dan Tag beserta relasinya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Objek data</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Galeri Diagram Teknis dengan kartu diagram tumpukan teknologi, keamanan, infrastruktur, ERD, DFD, dan lainnya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Galeri <strong>diagram teknis</strong> (mode Dev).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Yang berubah saat artefak desain selalu hidup</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Momen</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Tanpa blueprint hidup</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Dengan artefak Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Kick-off</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Kebutuhan di slide dan tiket, ditafsirkan berbeda oleh setiap tim</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Tujuan, peran, epic, dan story yang disetujui yang menjadi turunan setiap artefak berikutnya</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Tinjauan desain</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Diagram digambar sekali, usang pada sprint berikutnya</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Konsep, alur, data, dan layar dihasilkan bersama dan dijaga tetap terhubung</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Sesi agen</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Bagian awal setiap sesi dihabiskan untuk menjelaskan ulang model data dan aturan</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Agen menarik skema, aturan, dan layar melalui MCP lalu membangun berdasarkannya</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Pengujian</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Kasus uji direkayasa balik dari kode yang terlanjur ditulis</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Kasus uji diambil dari alur yang disetujui dan jalur pelanggaran aturan</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Rilis</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Keputusan rilis berdasarkan keyakinan semata</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Skor kesiapan, peringkat, dan temuan terurut, dengan perbaikan diserahkan ke agen</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Perubahan &amp; onboarding</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Baca kodenya, tanya siapa saja yang tersisa</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Baca ringkasan dan alur, periksa dampak di blueprint, pindai ulang agar tetap selaras</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Sumber dan catatan</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Deskripsi artefak:</strong> dokumentasi think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Designer introduction</a>), Panduan Pengguna Think4Ever v1.1, serta panduan praktis <a href="/id/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Membangun Aplikasi dari Niat</a>, <a href="/id/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Mengubah Kode yang Ada Menjadi Blueprint Hidup</a>, dan <a href="/id/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Rancang di Think, Tulis Kode di Claude</a>.</li>
<li><strong>Contoh dan hitungan:</strong> Diambil dari panduan-panduan tersebut, buku putih Production Hardening (Natter), dan buku putih <em>One Spec, Every Agent</em> (sesi Claude Code). Contoh pengembalian dana 24 jam vs 48 jam berasal dari halaman How it works think4ever.com.</li>
<li><strong>Persona, hasil, dan pesan:</strong> Berasal dari draf Nilai dan Diferensiasi proyek. Rutinitas persona dan peta fase adalah rekomendasi yang ditulis untuk panduan ini, bukan perilaku produk otomatis.</li>
<li><strong>Tangkapan layar:</strong> Tangkapan layar diagram teknis dan dokumen kebutuhan berasal dari panduan pengguna dan menampilkan antarmuka mode Dev versi sebelumnya.</li>
</ul>
</section>

</div>
