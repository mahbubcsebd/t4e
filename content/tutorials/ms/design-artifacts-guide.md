---
title: "Menggunakan Blueprint dalam Praktik"
description: "Cara menggunakan artifak reka bentuk yang dijana Think4Ever, mengikut fasa SDLC dan peranan: keperluan, aliran, peraturan, data, seni bina, reka bentuk UI dan laporan kesediaan."
seoDescription: "Cara menggunakan artifak reka bentuk Think4Ever mengikut fasa dan peranan: keperluan, aliran, peraturan, data, seni bina, UI dan laporan kesediaan."
category: "Reka Bentuk & Binaan"
readTime: "8 min bacaan"
hideThumbnail: true
image: "/images/tutorials/design-artifacts-guide/concept-ready.jpg"
date: "2026-03-20"
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Gambaran Keseluruhan</h2>
<p>Setiap projek Think4Ever menghasilkan Blueprint Hidup: keperluan, aliran, peraturan, data, seni bina dan skrin, semuanya berhubung dan boleh disemak. <strong>Panduan ini tentang apa yang Anda lakukan dengan artifak tersebut setelah Anda memilikinya</strong>: yang mana penting dalam setiap fasa penyampaian, siapa yang patut membuka yang mana, dan apa yang dijimatkan untuk pasukan.</p>

<div class="my-6 p-4 rounded-xl bg-[#1D63E0]/5 border border-[#1D63E0]/15 flex flex-wrap gap-2 items-center text-sm text-gray-700">
<span class="font-semibold text-gray-900">Laluan penghantaran:</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Hasrat perniagaan</span>
<span class="text-gray-400">atau</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Kod sedia ada</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-[#FF7A1A] text-white font-semibold text-xs shadow-sm">Blueprint Hidup</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Bina dengan mana-mana ejen</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Sahkan &amp; ukuhkan</span>
<span class="text-[#1D63E0] font-bold">&rarr;</span>
<span class="px-2.5 py-1 rounded-md bg-white border border-gray-200 text-xs font-medium text-gray-800">Ubah dengan selamat</span>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="why">
<h2 class="text-2xl font-bold text-gray-900 mb-4">AI menjadikan kod murah. Blueprint memastikannya betul.</h2>

<p>Ejen pengekodan bekerja daripada apa sahaja yang ada dalam sesi mereka. Setiap orang melihat bahagian sistem masing-masing. Artifak reka bentuk Think4Ever ialah rekod bersama yang dibaca oleh kedua-duanya, jadi keputusan yang dibuat dalam semakan keperluan ialah keputusan yang sama yang dibina oleh ejen tiga minggu kemudian.</p>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kejelasan</h3>
<p class="text-sm text-gray-600">Semua orang melihat sistem yang sama, dalam paparan yang sesuai dengan peranan mereka: aliran untuk penganalisis, ERD untuk jurutera, skor kesediaan untuk pemimpin.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Koheren</h3>
<p class="text-sm text-gray-600">Setiap ejen dan setiap pembangun membina daripada spesifikasi yang sama yang telah disemak, ditarik melalui MCP ke dalam Claude Code, Cursor, Codex atau ejen Think4Ever sendiri.</p>
</div>
<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm">
<h3 class="font-bold text-gray-900 text-base mb-2">Kawalan</h3>
<p class="text-sm text-gray-600">Perubahan disemak berbanding peraturan dan aliran yang diluluskan dahulu, supaya konflik muncul dalam semakan dan bukan dalam pengeluaran.</p>
</div>
</div>

<p class="mt-4">Artifak yang sama terhasil sama ada Anda bermula daripada satu ayat hasrat perniagaan (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Design from intent</a>) atau daripada repositori (<a href="/docs/analyze_code/" class="text-blue-600 hover:underline">Analyze existing code</a>). Itulah yang menjadikannya berguna sepanjang keseluruhan kitaran hayat: binaan baharu dan sistem yang diwarisi akhirnya diterangkan dengan cara yang sama.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="catalog">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Apa yang ada dalam blueprint, dan soalan yang dijawab oleh setiap satu</h2>

<p>Tiga belas artifak dalam lima keluarga. Setiap kad menamakan soalan yang diselesaikannya, cara menggunakannya, dan siapa yang paling mendapat manfaat.</p>

<div class="space-y-8 mt-6">

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">1. Intent <span class="text-sm font-normal text-gray-500 ml-2">Apa yang kita bina, dan untuk siapa?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Keperluan</h4>
<span class="text-xs text-gray-500">tab &middot; Requirements</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Adakah kita bersetuju tentang matlamat sebelum sesiapa menulis kod?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Matlamat, peranan pengguna, epik, ciri dan cerita pengguna, dijana oleh ThinkBrain daripada objektif dan jawapan Anda, kemudian diluluskan oleh Anda.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Nyahtanda skop yang tidak Anda mahu, kunci MVP, dan beri setiap artifak seterusnya satu sumber tunggal untuk diterbitkan daripadanya.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Pengurus perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pemimpin</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Peta konsep</h4>
<span class="text-xs text-gray-500">tab &middot; Concept</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apakah bahagian-bahagian besar, dan bagaimana ia berhubung?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Blok konsep bagi setiap skrin dan blok binaan, dikumpulkan mengikut modul, masing-masing dengan ringkasan dalam bahasa mudah, medan, tindakan, sambungan dan fasa pelan hala tuju.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Semak bahawa reka bentuk lengkap dari segi fungsi, petakan kebergantungan, dan masukkan seseorang tanpa membaca kod.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pembangun</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pengurus perniagaan</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Seni bina fungsian</h4>
<span class="text-xs text-gray-500">tab &middot; Functional Architecture</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apakah sebenarnya yang dilakukan aplikasi ini, hujung ke hujung?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Semua skrin dan aliran dipetakan hujung ke hujung sebagai satu konsep aplikasi.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Bawa pihak berkepentingan melalui keseluruhan produk dalam satu paparan, atau fahami aplikasi yang diwarisi tanpa membuka kod.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Pengurus perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rakan kongsi</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">2. Behavior <span class="text-sm font-normal text-gray-500 ml-2">Bagaimana ia patut berfungsi, dan apa yang mesti sentiasa benar?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Aliran perniagaan</h4>
<span class="text-xs text-gray-500">tab &middot; Business Flows</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apa yang berlaku, langkah demi langkah, apabila pengguna melakukan ini?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Setiap proses daripada pencetus hingga hasil: pelakon, langkah bernombor, keputusan, laluan kejayaan dan kegagalan, serta data yang disentuh.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Cari jurang UX sebelum pembinaan, dan terbitkan senario ujian terus daripada laluan kejayaan dan kegagalan.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Pengurus perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pembangun</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Peraturan perniagaan</h4>
<span class="text-xs text-gray-500">tab &middot; Business Rules</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apakah logik yang mengawal perniagaan, tanpa bergantung pada kod?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Bahasa mudah dan ungkapan ringkas, jenis peraturan, keterukan, fasa pelan hala tuju, objek/aliran berkaitan, dan tingkah laku apabila dilanggar.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Semak bersama pemilik perniagaan, kesan logik yang tiada siapa catatkan, dan semak perubahan yang dicadangkan berbanding hasrat yang diluluskan.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Pengurus perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Keselamatan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pembangun</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Peranan &amp; kebenaran</h4>
<span class="text-xs text-gray-500">tab &middot; Roles &amp; Permissions</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Siapa boleh melihat dan melakukan apa?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Jenis pengguna dan tindakan yang dibenarkan, membentuk senarai kawalan akses untuk bahagian hadapan dan API.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Selesaikan akses sebelum kod wujud, kemudian uji dan audit berdasarkannya.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Keselamatan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">QA</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">3. Structure <span class="text-sm font-normal text-gray-500 ml-2">Dibina daripada apa, dan ke mana data pergi?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Objek data</h4>
<span class="text-xs text-gray-500">tab &middot; Data Objects</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apakah kata nama bagi sistem ini?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Entiti dengan medan, jenis dan kunci, serta hubungan (cth. haiwan peliharaan tergolong dalam satu kategori; pesanan bagi setiap haiwan peliharaan).</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Beri setiap ejen skema sebenar supaya tiada seorang pun mereka-reka satu.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Pembangun</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitek</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Peta integrasi &amp; API</h4>
<span class="text-xs text-gray-500">tab &middot; Integrations</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Dengan apa kita berhubung di luar sistem?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Sistem luaran (pembayaran, model AI, identiti), titik pertukaran data, titik akhir API, acara kitaran hayat dan konfigurasi.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Kesan risiko pihak ketiga dan perubahan kontrak lebih awal, dan rancang persekitaran.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Keselamatan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pembangun</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Seni bina teknikal &amp; rajah</h4>
<span class="text-xs text-gray-500">Technical Diagrams</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Bagaimana ia dibina, dan bagaimana data bergerak?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Komponen mengikut lapisan yang dipautkan kepada fail sumber, serta rajah (ERD, DFD, keselamatan, infra, jujukan, tindanan).</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Semak keputusan reka bentuk, bantu juruaudit memahami, dan pastikan rajah sentiasa selaras dengan kod.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Arkitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Keselamatan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pemimpin</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">4. Experience <span class="text-sm font-normal text-gray-500 ml-2">Apa yang akan dilihat orang?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Reka bentuk UI</h4>
<span class="text-xs text-gray-500">tab &middot; UI Designs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Adakah ini produk yang kita luluskan, sebelum kita membayar untuk membinanya?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Satu skrin bagi setiap blok konsep, pratonton interaktif semua skrin, paparan desktop/tablet/mudah alih, suntingan tunjuk-dan-tanya.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Dapatkan kelulusan rupa dan aliran lebih awal; ejen pengekodan membina skrin demi skrin berdasarkan UI yang dirancang.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Pengurus perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pembangun</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pemimpin</span>
</div>
</div>

</div>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 pb-2 border-b border-gray-200">5. Delivery &amp; assurance <span class="text-sm font-normal text-gray-500 ml-2">Apa yang kita keluarkan, dalam susunan apa, dan adakah ia sedia?</span></h3>
<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Dokumen keperluan</h4>
<span class="text-xs text-gray-500">Requirements Docs</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apa yang saya hantar kepada pihak berkepentingan yang tidak akan log masuk?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Concept Summary, Functional Spec, Technical Spec dan Database Design, dijana semula daripada blueprint langsung.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Serahkan spesifikasi formal kepada penaja, klien dan juruaudit yang sepadan dengan apa yang sebenarnya dibina.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Pemimpin</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Rakan kongsi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pengurus perniagaan</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Fasa pelan hala tuju &amp; pelan pembinaan</h4>
<span class="text-xs text-gray-500">Develop the app</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Apa yang kita bina dahulu, dan siapa yang membinanya?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> Fasa yang diterbitkan daripada reka bentuk, dan pelan yang boleh disemak di mana setiap langkah menamakan halaman, API, ejen dan skrin sasaran.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Keluarkan dalam kepingan, luluskan pelan sebelum apa-apa berjalan, dan jejaki kemajuan langkah demi langkah.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Pengurus perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitek</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pemimpin</span>
</div>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="flex justify-between items-baseline mb-2">
<h4 class="font-bold text-gray-900 text-base">Laporan kesediaan pengeluaran</h4>
<span class="text-xs text-gray-500">Production Hardening</span>
</div>
<p class="italic text-sm text-gray-600 mb-3">&ldquo;Adakah ini selamat diletakkan di hadapan pengguna sebenar?&rdquo;</p>
<div class="text-xs space-y-2 text-gray-600">
<div><strong class="text-gray-900 block font-semibold">Mengandungi</strong> 39 semakan merentas 9 tonggak dengan penemuan, skor kesediaan dan gred A&ndash;E, dengan serahan Fix findings melalui MCP.</div>
<div><strong class="text-gray-900 block font-semibold">Gunakan untuk</strong> Pintu keluaran, utamakan pembetulan mengikut keterukan, dan simpan bukti apa yang diaudit.</div>
</div>
</div>
<div class="mt-4 pt-3 border-t border-gray-100 flex flex-wrap gap-1.5 items-center">
<span class="text-xs text-gray-500 font-medium mr-1">Khalayak:</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Keselamatan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pemimpin</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Arkitek</span>
</div>
</div>

</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="map">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Artifak mana yang berbaloi dalam fasa mana</h2>

<p>Blueprint bukan hasil fasa reka bentuk yang disimpan begitu sahaja. Kebanyakan artifak terus berfungsi sepanjang pembinaan, ujian dan perubahan.</p>

<div class="flex flex-wrap items-center gap-6 my-4 p-3.5 bg-gray-50/80 rounded-xl border border-gray-200/80 text-sm">
<span class="text-xs font-bold uppercase tracking-wider text-gray-500">Petunjuk:</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span>
<strong class="text-gray-900 font-semibold">Utama:</strong> artifak memacu keputusan di sini
</span>
<span class="inline-flex items-center gap-2 text-gray-700">
<span class="inline-flex items-center justify-center w-5 h-5 rounded-full"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span>
<strong class="text-gray-900 font-semibold">Sokongan:</strong> dirujuk atau disemak berbanding
</span>
</div>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="bg-gray-50/90 border-b border-gray-200">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 text-left border-r border-gray-200">Artifak</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">1 &middot; Teroka &amp; takrif</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">2 &middot; Reka bentuk</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">3 &middot; Bina</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">4 &middot; Uji &amp; sahkan</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center border-r border-gray-200">5 &middot; Keluar &amp; ukuhkan</th>
<th scope="col" class="py-3.5 px-3 font-semibold text-xs tracking-wider uppercase text-gray-700 text-center">6 &middot; Operasi &amp; ubah</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Keperluan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Peta konsep</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Seni bina fungsian</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Aliran perniagaan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Peraturan perniagaan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Peranan &amp; kebenaran</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="text-gray-300 font-light">&mdash;</span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Objek data</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Peta integrasi &amp; API</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Seni bina teknikal &amp; rajah</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Reka bentuk UI</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Dokumen keperluan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Pelan hala tuju &amp; pelan pembinaan</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.03] transition-colors border-b border-gray-100 last:border-b-0">
<th scope="row" class="py-3 px-4 font-medium text-gray-900 text-left border-r border-gray-200 whitespace-nowrap bg-gray-50/40">Laporan kesediaan pengeluaran</th>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="text-gray-300 font-light">&mdash;</span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full" title="Supporting"><span class="w-2.5 h-2.5 rounded-full border-2 border-[#1D63E0] bg-transparent"></span></span></td>
<td class="py-3 px-3 text-center border-r border-gray-200"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
<td class="py-3 px-3 text-center"><span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#1D63E0]/15" title="Primary"><span class="w-2.5 h-2.5 rounded-full bg-[#1D63E0]"></span></span></td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="phases">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Enam saat di mana blueprint membuahkan hasil</h2>

<p>Bagi setiap fasa: saat yang sedang Anda lalui, artifak untuk dibuka, apa yang perlu dilakukan dengannya, dan apa yang diperoleh semula oleh pasukan. Skrin diambil daripada projek Think4Ever sebenar; klik mana-mana untuk membesarkannya.</p>

<div class="space-y-12 mt-8">

<!-- Phase 1 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fasa 1 &middot; Teroka &amp; Takrif</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ubah objektif perniagaan menjadi skop yang ditandatangani semua orang</h3>
<p class="text-sm italic text-gray-600 mb-4">Anda mempunyai idea, ringkasan atau tunggakan Jira, dan sebilik orang yang masing-masing membayangkan sesuatu yang berbeza.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Tulis objektif sebagai hasil.</strong> &ldquo;Pelanggan boleh meminta bayaran balik, pengurus menyemak pengecualian, setiap keputusan kekal kelihatan kepada pelanggan.&rdquo; Lampirkan spesifikasi atau import daripada Jira jika Anda ada.</li>
<li><strong>Jawab soalan ThinkBrain</strong> dalam Requirements Analysis. Gunakan <em>Let AI decide</em> apabila Anda tidak pasti dan semak pilihannya kemudian.</li>
<li><strong>Semak Requirements yang dijana</strong> bersama-sama: matlamat, peranan, epik, cerita pengguna. Nyahtanda apa yang di luar skop, kemudian Approve &amp; Build.</li>
<li><strong>Bacakan peraturan perniagaan dengan lantang</strong> bersama pemilik perniagaan. Ia ialah keputusan yang paling kerap dibiarkan tersirat.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Apa yang Anda dapat</span>
Takrifan produk yang diluluskan dalam bahasa mudah yang menjadi asas setiap artifak seterusnya dan setiap ejen. Perselisihan muncul dalam semakan, bukan dalam demo sprint.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/intent-objective.jpg" alt="Skrin Design an application yang bertanya apa yang patut dicapai aplikasi, dengan kotak objektif perniagaan dan reka bentuk penyelesaian siap sedia" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Mulakan daripada hasil.</strong> Kotak objektif, serta 299 reka bentuk penyelesaian siap sedia untuk dijadikan titik permulaan.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-review.jpg" alt="Semakan keperluan yang menyenaraikan cerita pengguna yang dijana dengan kotak semak dan butang Approve and Build" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Luluskan sebelum apa-apa dibina.</strong> Peranan, epik dan cerita pengguna, setiap satu boleh ditandakan.</figcaption>
</figure>
</div>

<!-- Phase 2 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fasa 2 &middot; Reka bentuk</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Lihat keseluruhan sistem sebelum anda membayar untuk membinanya</h3>
<p class="text-sm italic text-gray-600 mb-4">Keperluan telah diluluskan. Kini persoalannya ialah sama ada reka bentuk itu lengkap, konsisten dan boleh dibina.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Buka ringkasan Concept Ready.</strong> Ia mengira apa yang dicipta: blok konsep, objek data, aliran, peraturan, integrasi dan peranan.</li>
<li><strong>Lalui aliran perniagaan</strong> untuk perjalanan utama. Semak bahawa setiap keputusan mempunyai laluan kejayaan dan kegagalan, dan setiap langkah menyentuh data yang betul.</li>
<li><strong>Jana skrin UI</strong>, satu bagi setiap blok konsep, dan klik Preview Designs untuk mengklik melalui produk sebagai mockup.</li>
<li><strong>Semak seni bina dan objek data</strong> bersama ketua teknikal. Betulkan apa-apa di sini, melalui sembang atau suntingan terus, selagi ia masih murah.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Apa yang Anda dapat</span>
Pandangan 360 darjah tentang aplikasi sebelum pembangunan: hasrat perniagaan, spesifikasi teknikal, rupa dan rasa serta aliran kerja operasi, berhubung supaya perubahan pada satu muncul pada yang lain.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-ready.jpg" alt="Dialog Concept Ready di atas peta konsep yang menyenaraikan bilangan blok konsep, objek data, aliran, peraturan, integrasi dan peranan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Concept Ready.</strong> Bagi contoh perancangan persaraan, 75 item blueprint daripada satu perenggan hasrat.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-flows.jpg" alt="Kanvas aliran perniagaan yang menunjukkan langkah proses dan cabang" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Aliran perniagaan</strong> dengan keputusan dan data bagi setiap langkah.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/ui-designs.jpg" alt="Tab UI Designs dengan grid skrin yang dijana" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Reka bentuk UI,</strong> satu skrin bagi setiap blok konsep.</figcaption>
</figure>
</div>
</div>

<!-- Phase 3 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fasa 3 &middot; Bina</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Beri setiap ejen pengekodan spesifikasi yang sama yang telah disemak</h3>
<p class="text-sm italic text-gray-600 mb-4">Kod akan ditulis, mungkin oleh beberapa orang dan beberapa ejen serentak.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Pilih siapa yang membina.</strong> Ejen Think4Ever pada platform, atau Claude Code, Cursor, Codex dan alat MCP lain pada langganan Anda sendiri. Blueprint ialah spesifikasi yang boleh dibaca mesin dalam kedua-dua keadaan.</li>
<li><strong>Sambungkan ejen Anda sekali</strong> melalui MCP &amp; Tools. Ia kemudian membaca konsep, aliran, peraturan, objek data dan skrin dan bukannya meneka.</li>
<li><strong>Rancang mengikut fasa pelan hala tuju.</strong> Tandakan hanya fasa untuk dibina sekarang, klik Draft plan, dan semak halaman, API, data, ejen dan skrin sasaran setiap langkah sebelum Confirm and run.</li>
<li><strong>Bina skrin demi skrin</strong> berdasarkan UI yang dirancang. Pasukan yang melangkau reka bentuk UI membiarkan alat pengekodan mereka cipta skrin, dan ia kelihatan.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Apa yang Anda dapat</span>
Ejen melaksanakan sistem yang ditentukan dan bukannya menjana satu. Dalam satu sesi Claude Code, ejen menarik ERD 23 entiti dan peraturan bernama daripada Think4Ever dan mengekod berdasarkannya, tanpa perlu menerangkan semula.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-plan.jpg" alt="Dialog Review plan yang menyenaraikan langkah pembinaan dengan halaman, API dan ejen" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Semak pelan.</strong> Setiap langkah menamakan apa yang dibinanya dan ejen mana yang melakukannya. Tiada apa berjalan sehingga Anda mengesahkan.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/build-choice.jpg" alt="Dialog How do you want to build it dengan Claude Code, Cursor, Codex dan Think4Ever Agents" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Ejen anda, blueprint kami.</strong> Alat luaran tidak menggunakan kredit Think4Ever.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/think-mcp.jpg" alt="Think MCP Server yang menyambung ke Claude Code, Codex, Cursor, VS Code, Gemini CLI dan Devin" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Think MCP</strong> menyajikan blueprint kepada mana-mana klien MCP.</figcaption>
</figure>
</div>
</div>

<!-- Phase 4 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fasa 4 &middot; Uji &amp; Sahkan</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Uji berdasarkan apa yang diluluskan, bukan apa yang dikodkan</h3>
<p class="text-sm italic text-gray-600 mb-4">Aplikasi berjalan. Aplikasi yang berjalan ialah hasil pembinaan, bukan bukti bahawa setiap keperluan dipenuhi.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Ubah aliran menjadi senario ujian.</strong> Pencetus, pelakon, langkah dan laluan kegagalan setiap aliran ialah rangka ujian yang siap sedia.</li>
<li><strong>Uji laluan pelanggaran setiap peraturan.</strong> Peraturan menyatakan dengan tepat apa yang patut berlaku apabila ia dilanggar (tolak dengan 400, sahkan semula, format semula), jadi hasil yang dijangka sudah ditulis.</li>
<li><strong>Semak akses berbanding Peranan &amp; kebenaran,</strong> satu peranan pada satu masa.</li>
<li><strong>Bandingkan skrin yang dibina dengan reka bentuk UI,</strong> dan failkan ketidakpadanan sebagai tugas dengan konteks blueprint dilampirkan.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Apa yang Anda dapat</span>
Garis boleh dijejaki daripada peraturan yang diluluskan kepada keputusan ujian. Contoh laman Think4Ever sendiri: tempoh bayaran balik yang diluluskan 24 jam tetapi dilaksanakan 48 jam ditandakan sebelum keluaran, bukan selepas aduan pelanggan.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/business-rules.jpg" alt="Senarai peraturan perniagaan yang menunjukkan jenis peraturan, keterukan, fasa, ungkapan, objek dan aliran berkaitan, serta tingkah laku apabila dilanggar" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Peraturan perniagaan, Petstore.</strong> &ldquo;Username is the unique business key&rdquo;: ungkapan <code>!exists(user, user.username)</code>, dipautkan kepada pendaftaran dan profil, ditolak dengan 400 apabila dilanggar.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/flow-detail.jpg" alt="Panel butiran aliran perniagaan dengan pencetus, pelakon dan langkah bernombor" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Butiran aliran.</strong> Pet Search &amp; Discovery: sahkan status, kueri, pulangkan senarai atau 400. Itulah satu kes ujian.</figcaption>
</figure>
</div>

<!-- Phase 5 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fasa 5 &middot; Keluar &amp; Ukuhkan</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Putuskan teruskan atau tidak berdasarkan bukti</h3>
<p class="text-sm italic text-gray-600 mb-4">Seseorang mesti meluluskan. Hari ini ia sering menjadi keputusan hati terhadap kod yang tiada siapa semak sepenuhnya.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Jalankan Production Hardening.</strong> Satu ejen penyemak bagi setiap tonggak membaca konsep, pepohon fail dan kod, kemudian menskor 39 semakan.</li>
<li><strong>Baca ringkasan dahulu.</strong> Ia menamakan pembetulan paling mendesak dalam bahasa mudah, sebelum senarai semak.</li>
<li><strong>Klik Fix findings</strong> untuk menyerahkan semakan yang gagal kepada ejen Think4Ever atau ejen Anda sendiri melalui MCP, kemudian jalankan semula.</li>
<li><strong>Bina semula dokumen keperluan</strong> supaya spesifikasi yang Anda serahkan kepada penaja, klien atau juruaudit sepadan dengan keluaran.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Apa yang Anda dapat</span>
Skor kesediaan, gred dan senarai penemuan yang boleh Anda eksport dan simpan, bukannya jaminan dalam mesyuarat.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/readiness-report.jpg" alt="Laporan kesediaan pengeluaran untuk Natter dengan skor 57, Gred D, 2 gagal, 15 amaran, 5 lulus dan senarai semak keselamatan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Laporan kesediaan Natter.</strong> 86 fail disemak dalam masa kurang enam minit: skor 57, Gred D. Penemuan teratas, SEC-03, ialah ketiadaan kebenaran sebelah pelayan: mana-mana pengguna yang bersambung boleh menyamar sebagai sesiapa.</figcaption>
</figure>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/requirements-docs.jpg" alt="Halaman Requirements Documents dengan kad Concept Summary, Functional Specification, Technical Specification dan Database Design" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Dokumen keperluan</strong>, masing-masing dengan Open dan Rebuild, dijana semula daripada blueprint semasa.</figcaption>
</figure>
</div>

<!-- Phase 6 -->
<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm">
<div class="text-xs font-bold text-[#FF7A1A] uppercase tracking-wider mb-1">Fasa 6 &middot; Operasi &amp; Ubah</div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Ubah sistem sedia ada tanpa merosakkannya</h3>
<p class="text-sm italic text-gray-600 mb-4">Aplikasi sudah langsung, atau diwarisi, dan orang yang menulisnya mungkin sudah tiada. Setiap perubahan ialah risiko.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Petakan kod.</strong> Pilih Analyze existing code, halakan ke repositori dan cabang. Repositori sumber tidak diubah.</li>
<li><strong>Masukkan dengan ringkasan.</strong> Ahli pasukan baharu membaca ringkasan skrin dan aliran perniagaan dahulu, kemudian seni bina. Ia jauh lebih pantas daripada membaca kod.</li>
<li><strong>Rancang perubahan dalam blueprint.</strong> Sunting blok, itemnya, sambungan atau fasa, kemudian semak aliran, peraturan dan objek mana yang disentuhnya.</li>
<li><strong>Imbas semula selepas perubahan luar.</strong> Jika kod berubah di luar Think4Ever, imbasan baharu membawa blueprint kembali selaras.</li>
</ol>

<div class="mt-4 p-4 rounded-xl bg-[#FF7A1A]/5 border border-[#FF7A1A]/20 text-sm text-gray-700">
<span class="font-bold text-[#FF7A1A] block mb-1">Apa yang Anda dapat</span>
Dokumentasi dipulihkan untuk sistem yang tiada, orientasi lebih pantas, dan perubahan disemak kesannya sebelum ia mendarat.
</div>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/concept-map.jpg" alt="Seni bina skrin dan blok OpenAPI Petstore dikumpulkan ke dalam modul dengan perjalanan pelanggan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Petstore, dipetakan daripada kod.</strong> Empat modul dan perjalanan pelanggan: beri kebenaran, semak imbas, lihat haiwan peliharaan, buat dan uruskan pesanan.</figcaption>
</figure>

<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/tech-architecture.jpg" alt="Seni bina teknikal aplikasi dengan komponen dikumpulkan mengikut lapisan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Seni bina teknikal</strong> mengikut lapisan, setiap blok dipautkan kepada failnya.</figcaption>
</figure>

<figure class="my-4">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/edit-block.jpg" alt="Dialog Edit Block dengan fasa, item dan sambungan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Sunting blok</strong>: fasa, item dan sambungan.</figcaption>
</figure>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="personas">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Blueprint yang sama, klik pertama yang berbeza</h2>

<p>Persona mengikut draf Value and Differentiation projek. Setiap panel menyatakan apa yang sebenarnya ditanya orang itu, artifak mana yang dibuka dahulu, rutin ringkas, dan apa yang boleh mereka dakwa selepas itu.</p>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Pemimpin perniagaan &middot; CEO, CIO, CTO, CFO</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Adakah kita mendapat kawalan dan pulangan daripada apa yang kita belanjakan untuk pembangunan AI?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka dahulu:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Laporan kesediaan pengeluaran</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dokumen keperluan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Fasa pelan hala tuju</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Semak skor dan gred kesediaan pada setiap calon keluaran.</li>
<li>Baca Concept Summary untuk program yang Anda taja.</li>
<li>Minta fasa pelan hala tuju sebelum bajet, bukan selepas.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Satu rekod terkawal merentas pasukan, vendor dan ejen; pengetahuan yang kekal bersama syarikat; bukti sedia apabila juruaudit atau pelanggan bertanya.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Skalakan pembangunan AI tanpa kehilangan kawalan terhadap apa yang dibina.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Pengurus perniagaan &middot; Pemilik produk, BA, pengurus penyampaian</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Adakah apa yang dikeluarkan akan sepadan dengan apa yang kita luluskan?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka dahulu:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Keperluan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Aliran perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Peraturan perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Reka bentuk UI</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Luluskan keperluan dan nyahtanda apa yang di luar skop.</li>
<li>Lalui aliran utama dan klik melalui pratonton UI bersama pihak berkepentingan.</li>
<li>Semak keterukan dan tingkah laku apabila dilanggar bagi setiap peraturan, kemudian luluskan pelan pembinaan mengikut fasa.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Apa yang dikeluarkan sepadan dengan apa yang diluluskan, dengan kurang kejutan lewat dan garis boleh dijejaki daripada peraturan kepada kod.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Luluskan hasrat. Ketahui ia telah dibina.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Arkitek &middot; Ketua teknikal</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Bagaimana saya mengekalkan reka bentuk apabila sepuluh ejen menulis kod?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka dahulu:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Seni bina teknikal</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Objek data</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Peta integrasi</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Peta konsep</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Semak seni bina mengikut lapisan dan ERD sebelum pembinaan bermula.</li>
<li>Sambungkan ejen pasukan melalui MCP supaya mereka membaca kontrak yang sama.</li>
<li>Semak kesan dalam blueprint sebelum meluluskan perubahan; jalankan hardening sebelum setiap keluaran.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Seni bina yang dikuatkuasakan, bukan sekadar didokumenkan, serta pemfaktoran semula dan pemodenan sistem warisan yang selamat.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Seni bina Anda, dikuatkuasakan merentas setiap ejen.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Developer</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Mengapa saya menerangkan semula produk ini kepada setiap ejen?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka dahulu:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Peta konsep &amp; ringkasan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Objek data</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Peraturan perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Reka bentuk UI</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Sambungkan Claude Code, Cursor atau Codex ke projek sekali sahaja.</li>
<li>Minta ejen menarik konsep, skema dan peraturan sebelum menulis kod.</li>
<li>Pada repo yang diwarisi, baca ringkasan blok dan aliran dahulu.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Kurang gesaan semula dan kerja semula, ejen yang berhenti mereka-reka skema, dan orientasi ke kod yang asing tanpa membacanya baris demi baris.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Berhenti menerangkan semula produk Anda kepada setiap ejen.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">QA &middot; Keselamatan &middot; Risiko &amp; Pematuhan</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Apa yang sepatutnya dilakukan ini, dan bolehkah saya membuktikan ia melakukannya?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka dahulu:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Aliran perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Peraturan perniagaan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Peranan &amp; kebenaran</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Laporan kesediaan</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Terbitkan kes ujian daripada laluan kegagalan aliran dan pelanggaran peraturan.</li>
<li>Uji akses satu peranan pada satu masa berbanding matriks kebenaran.</li>
<li>Gunakan DFD, rajah keselamatan dan laporan hardening sebagai bukti semakan.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Dokumentasi, aliran data dan peraturan berpaut untuk kod yang tidak mereka tulis, dan penemuan disusun mengikut keterukan.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Semak sistem, bukan sekadar diff.&rdquo;</p>
</div>
</div>

<div class="p-6 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<div class="text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Perundingan &amp; Rakan Kongsi Penyampaian</div>
<p class="italic text-sm text-gray-600 mb-4">&ldquo;Bagaimana saya menyampaikan hasil yang terkawal dan menyerahkannya dengan bersih?&rdquo;</p>
<div class="mb-4">
<span class="text-xs font-semibold text-gray-900 block mb-1.5">Buka dahulu:</span>
<div class="flex flex-wrap gap-1.5">
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold border border-[#FF7A1A]/20">Seni bina fungsian</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Dokumen keperluan</span>
<span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-medium border border-[#1D63E0]/20">Pelan pembinaan</span>
</div>
</div>
<ol class="list-decimal pl-5 space-y-1.5 text-xs text-gray-600 mb-4">
<li>Petakan sistem sedia ada klien dalam minggu pertama.</li>
<li>Setujui skop dan fasa pada blueprint, bukan dalam slaid.</li>
<li>Serahkan blueprint dan spesifikasi yang dibina semula bersama kod.</li>
</ol>
</div>
<div class="pt-4 border-t border-gray-100">
<p class="text-xs text-gray-600"><strong>Hasil:</strong> Kaedah penyampaian boleh diulang yang boleh mereka jual sebagai hasil, dengan pengetahuan dipindahkan dengan bersih kepada klien.</p>
<p class="text-xs italic text-gray-500 mt-2">&ldquo;Fahami, kodkan, bina, kawal.&rdquo;</p>
</div>
</div>

</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="examples">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Tiga projek, dari awal hingga akhir</h2>

<div class="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#1D63E0]/10 text-[#1D63E0] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#1D63E0]/20">Daripada hasrat</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Perancang persaraan AI</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Satu perenggan: aplikasi perancangan persaraan peribadi yang menasihati seperti banker pelaburan profesional. Selepas penemuan penuh dan satu kelulusan, ThinkBrain menghasilkan blueprint di bawah.</p>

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
<div class="text-[10px] text-gray-500 uppercase font-medium">aliran</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">9</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">peraturan</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">8</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">integrasi</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">peranan</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">23 skrin, daripada Login hingga Scenario Modeling dan Admin Console merentas tiga fasa pelan hala tuju. Ejen menyiapkan pelan 22 langkah hingga pelancaran.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-[#FF7A1A]/10 text-[#C84E05] text-xs font-semibold uppercase tracking-wider mb-2 border border-[#FF7A1A]/20">Daripada kod sedia ada</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">OpenAPI Petstore</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">API Spring Boot awam untuk haiwan peliharaan, pesanan dan pengguna, diimport daripada GitHub (26 fail). Tiada sesiapa menulis dokumen reka bentuk; Think4Ever memulihkannya.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">skrin</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">10</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">aliran</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">11</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">peraturan</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">6</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">objek</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">peranan</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">4</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">modul</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Peraturan seperti &ldquo;Username is unique&rdquo; dan &ldquo;Session token expires after 1h&rdquo; dipulihkan terus ke dalam bahasa mudah untuk pengesahan.</p>
</div>

<div class="p-5 rounded-xl border border-gray-200 bg-white shadow-sm flex flex-col justify-between">
<div>
<span class="inline-block px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 text-xs font-semibold uppercase tracking-wider mb-2">Production hardening</span>
<h3 class="text-lg font-bold text-gray-900 mb-2">Aplikasi pemesejan Natter</h3>
<p class="text-xs text-gray-600 leading-relaxed mb-4">Bahagian hadapan pemesejan React yang dibina dengan Lovable. Ia kelihatan siap. Semakan kesediaan menyatakan sebaliknya.</p>

<div class="grid grid-cols-3 gap-2 my-4 text-center">
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">57</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">kesediaan</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">D</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">gred</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">86</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">fail</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">2</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">gagal</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">15</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">amaran</div>
</div>
<div class="p-2.5 bg-gray-50 rounded-lg border border-gray-200">
<div class="text-lg font-bold text-gray-900">5</div>
<div class="text-[10px] text-gray-500 uppercase font-medium">lulus</div>
</div>
</div>
</div>
<p class="text-xs text-gray-600 mt-2">Identiti sepenuhnya dibekalkan klien, jadi sesiapa boleh menyamar sebagai sesiapa. Diserahkan terus kepada ejen melalui Fix findings.</p>
</div>

</div>

<div class="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/structure-map.jpg" alt="Project Structure Map terisi mengikut domain semasa analisis kod" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Peta struktur</strong> terisi mengikut domain semasa Petstore dianalisis.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/block-summary.jpg" alt="Ringkasan skrin dalam bahasa mudah: di mana ia terletak dan siapa yang menggunakannya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Ringkasan blok</strong>: apa yang boleh dilakukan di sini, siapa yang menggunakannya, perkara yang perlu diketahui.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/data-objects.jpg" alt="Objek data Pet, User, Order, Category dan Tag dengan hubungan" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Objek data</strong>: Pet, User, Order, Category, Tag.</figcaption>
</figure>

<figure>
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-artifacts-guide/technical-diagrams.jpg" alt="Galeri Technical Diagrams dengan kad rajah tindanan, keselamatan, infrastruktur, ERD, DFD dan lain-lain" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2"><strong>Technical diagrams</strong> galeri (mod Dev).</figcaption>
</figure>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="value">
<h2 class="text-2xl font-bold text-gray-900 mb-4">Apa yang berubah apabila artifak reka bentuk hidup</h2>

<div class="overflow-x-auto my-6 rounded-xl border border-gray-200/90 shadow-sm bg-white">
<table class="w-full text-left text-sm border-collapse">
<thead>
<tr class="border-b border-gray-200 bg-gray-50/90">
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-900 border-r border-gray-200 w-1/5">Detik</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-gray-700 border-r border-gray-200 w-2/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-gray-400"></span>
<span>Tanpa blueprint hidup</span>
</div>
</th>
<th scope="col" class="py-3.5 px-4 font-bold text-xs tracking-wider uppercase text-[#1D63E0] w-2/5 bg-[#1D63E0]/5">
<div class="flex items-center gap-2">
<span class="inline-block w-2 h-2 rounded-full bg-[#1D63E0]"></span>
<span>Dengan artifak Think4Ever</span>
</div>
</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Permulaan</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Keperluan dalam slaid dan tiket, ditafsir secara berbeza oleh setiap pasukan</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Matlamat, peranan, epik dan cerita yang diluluskan yang menjadi asas semua artifak seterusnya</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Semakan reka bentuk</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Gambar rajah yang dilukis sekali, usang menjelang sprint seterusnya</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Konsep, aliran, data dan skrin dijana bersama dan dikekalkan bersambung</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Sesi ejen</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Bahagian pertama setiap sesi dihabiskan untuk menghuraikan semula model data dan peraturan</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Ejen mengambil skema, peraturan dan skrin melalui MCP dan membina berdasarkannya</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Pengujian</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Kes ujian dibina semula secara songsang daripada kod yang telah ditulis</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Kes ujian diambil daripada aliran yang diluluskan dan laluan pelanggaran peraturan</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Keluaran</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Go/no-go berdasarkan keyakinan</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Skor kesediaan, gred dan dapatan yang disusun, dengan pembetulan diserahkan kepada ejen</td>
</tr>
<tr class="hover:bg-[#1D63E0]/[0.02] transition-colors">
<td class="p-4 font-semibold text-gray-900 border-r border-gray-200 bg-gray-50/40 whitespace-nowrap">Perubahan &amp; orientasi</td>
<td class="p-4 border-r border-gray-200 text-gray-600 leading-relaxed text-sm">Baca kod, tanya sesiapa yang tinggal</td>
<td class="p-4 text-gray-900 font-medium bg-[#1D63E0]/[0.02] leading-relaxed text-sm">Baca ringkasan dan aliran, semak impak dalam blueprint, imbas semula untuk kekal seiring</td>
</tr>
</tbody>
</table>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Sumber dan nota</h2>

<ul class="list-disc pl-5 space-y-2 text-sm text-gray-600">
<li><strong>Huraian artifak:</strong> dokumen think4ever.com (<a href="/docs/create_project/" class="text-blue-600 hover:underline">Create a New Project</a>, <a href="/docs/introduction/" class="text-blue-600 hover:underline">Pengenalan Designer</a>), Manual Pengguna Think4Ever v1.1, dan panduan cara <a href="/ms/tutorials/build-an-application-from-intent-in-think4ever/" class="text-blue-600 hover:underline">Bina Aplikasi daripada Hasrat</a>, <a href="/ms/tutorials/turn-existing-code-into-a-living-blueprint/" class="text-blue-600 hover:underline">Ubah Kod Sedia Ada menjadi Blueprint Hidup</a> dan <a href="/ms/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Reka bentuk dalam Think, Kod dalam Claude</a>.</li>
<li><strong>Contoh dan kiraan:</strong> Diambil daripada panduan tersebut, kertas putih Production Hardening (Natter) dan kertas putih <em>One Spec, Every Agent</em> (sesi Claude Code). Contoh bayaran balik 24 lawan 48 jam diambil daripada halaman How it works di think4ever.com.</li>
<li><strong>Persona, hasil dan mesej:</strong> Datang daripada draf Value and Differentiation projek. Rutin persona dan peta fasa ialah cadangan yang ditulis untuk panduan ini, bukan tingkah laku produk automatik.</li>
<li><strong>Tangkapan skrin:</strong> Tangkapan skrin rajah teknikal dan dokumen keperluan datang daripada manual pengguna dan menunjukkan antara muka mod Dev yang lebih awal.</li>
</ul>
</section>

</div>
