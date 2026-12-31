---
title: "Konteks Bukan Hasrat: Living Blueprint sebagai Sistem Rekod untuk Perisian Buatan AI"
seoTitle: "Konteks Bukan Hasrat: Living Blueprint untuk Perisian AI"
description: "Cara living blueprint yang diluluskan melengkapi ejen pengekodan AI, dan mengapa ia berbeza daripada carian kod dan wiki repo yang dijana automatik: dokumentasi hidup untuk perisian buatan AI."
seoDescription: "Cara living blueprint yang diluluskan melengkapi ejen pengekodan AI, dan mengapa ia berbeza daripada carian kod dan wiki repo automatik."
date: "20 Oktober 2026"
readTime: "8 min bacaan"
category: "Seni Bina"
author: "Sunil Kishen"
image: "/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Konteks Bukan Hasrat: Living Blueprint sebagai Sistem Rekod untuk Perisian Buatan AI</h2>
<p class="text-lg font-medium text-gray-700 mb-6">Cara living blueprint yang diluluskan melengkapi ejen pengekodan AI, dan mengapa ia kategori yang berbeza daripada carian kod dan wiki repositori yang dijana automatik. Anggaplah ia sebagai dokumentasi hidup untuk perisian buatan AI</p>

<p>AI menjadikan kod murah. Ia tidak menjadikan kod betul.</p>

<p class="mt-4">Pembangun kini boleh meminta Claude Code atau Cursor menambah ciri diskaun pada skrin pesanan dan mendapat titik akhir yang berfungsi, UI dan ujian dalam satu sesi. Bahagian yang sukar telah berpindah. Soalannya bukan lagi &ldquo;bolehkah kita menulis ini?&rdquo; tetapi &ldquo;adakah ini yang kita persetujui untuk dibina, adakah ia sesuai dengan sistem yang lain, dan bolehkah kita membuktikan ia selamat untuk dihantar?&rdquo; Ejen pengekodan bekerja daripada apa sahaja yang ada dalam sesi mereka. Setiap orang melihat bahagian sistem masing-masing. Kedua-duanya tidak mempunyai rekod bersama yang diluluskan tentang apa yang sepatutnya sistem itu.</p>

<p class="mt-4">Rekod itulah yang dipanggil Think4Ever sebagai <strong>Living Blueprint</strong>. Siaran ini menerangkan apa yang ada di dalamnya, apa yang dilakukan setiap persona dalam pasukan penyampaian dengannya, cara ia disambungkan kepada ejen pengekodan yang sudah digunakan pasukan, dan mengapa ia kategori yang berbeza daripada alat kecerdasan kod seperti Sourcegraph dan DeepWiki, walaupun ketiga-tiganya boleh menjawab soalan tentang pangkalan kod.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Apakah Living Blueprint</h2>
<p>Setiap projek Think4Ever menghasilkan set artifak bersambung dan boleh disemak yang sama, sama ada ia bermula daripada satu ayat hasrat perniagaan (<strong>Design from intent</strong>) atau daripada repositori sedia ada (<strong>Analyze existing code</strong>). Terdapat tiga belas artifak dalam lima keluarga:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Keluarga</th>
<th class="px-6 py-3 border border-gray-200">Artifak</th>
<th class="px-6 py-3 border border-gray-200">Soalan yang diselesaikannya</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Hasrat</td>
<td class="px-6 py-4 border border-gray-200">Keperluan, Peta konsep, Seni bina fungsian</td>
<td class="px-6 py-4 border border-gray-200">Apa yang kita bina, dan untuk siapa?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Tingkah laku</td>
<td class="px-6 py-4 border border-gray-200">Aliran perniagaan, Peraturan perniagaan, Peranan dan kebenaran</td>
<td class="px-6 py-4 border border-gray-200">Bagaimana ia patut berfungsi, dan apa yang mesti sentiasa benar?</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Struktur</td>
<td class="px-6 py-4 border border-gray-200">Objek data, Peta integrasi dan API, Seni bina teknikal dan gambar rajah</td>
<td class="px-6 py-4 border border-gray-200">Terdiri daripada apa, dan ke mana data pergi?</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Pengalaman</td>
<td class="px-6 py-4 border border-gray-200">Reka bentuk UI</td>
<td class="px-6 py-4 border border-gray-200">Apa yang akan dilihat orang?</td>
</tr>
<tr class="bg-white hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Penyampaian dan jaminan</td>
<td class="px-6 py-4 border border-gray-200">Dokumen keperluan, Pelan hala tuju dan pelan pembinaan, Laporan kesediaan pengeluaran</td>
<td class="px-6 py-4 border border-gray-200">Apa yang kita hantar, mengikut susunan apa, dan adakah ia sedia?</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Tiga ciri menjadikannya lebih daripada dokumentasi:</p>

<ul class="list-disc pl-5 space-y-3">
<li><strong>Ia diluluskan, bukan sekadar dijana.</strong> Keperluan dihasilkan oleh ThinkBrain daripada objektif dan jawapan Anda, kemudian disemak, dipangkas dan diluluskan oleh manusia. Peraturan perniagaan dinyatakan dalam bahasa biasa dan sebagai ungkapan ringkas, dengan jenis, keterukan dan tingkah laku apabila dilanggar. Peraturan seperti &ldquo;Username ialah kunci perniagaan yang unik&rdquo; membawa ungkapan <code>!exists(user, user.username)</code>, dipautkan kepada aliran pendaftaran dan profil, dan menetapkan penolakan 400 apabila ia dilanggar. Itulah sesuatu yang boleh ditandatangani pemilik perniagaan dan dilaksanakan oleh penguji.</li>
<li><strong>Ia bersambung.</strong> Blok konsep dipautkan kepada skrin, aliran, objek data dan peraturan. Ubah satu blok dan Anda boleh melihat aliran, peraturan dan objek mana yang disentuhnya sebelum apa-apa dikodkan.</li>
<li><strong>Ia hidup dalam kedua-dua arah.</strong> Bermula daripada kod memulihkan blueprint bagi sistem yang tidak pernah memilikinya. Bermula daripada hasrat menghasilkan blueprint sebelum kod. Kedua-duanya, imbasan semula selepas perubahan kod luar membawa blueprint kembali seiring, dan dokumen keperluan dijana semula daripada keadaan semasa dengan satu Rebuild.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-1.jpg" alt="Ringkasan Concept Ready: satu perenggan hasrat menghasilkan 75 item blueprint untuk perancang persaraan AI" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Ringkasan Concept Ready: satu perenggan hasrat menghasilkan 75 item blueprint untuk perancang persaraan AI.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Satu blueprint, enam persona</h2>
<p>Artifak yang sama melayani orang yang sangat berbeza. Yang berbeza ialah klik pertama.</p>

<div class="space-y-6 mt-6">
<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Pembangun: &ldquo;Berhenti menerangkan semula produk Anda kepada setiap ejen.&rdquo;</h3>
<p>Kesakitan pembangun ialah dua puluh minit pertama setiap sesi ejen: menghuraikan semula model data, peraturan dan skrin, kemudian menangkap ejen apabila ia mereka-reka skema atau merosakkan pemanggil. Dengan blueprint disambungkan melalui MCP, ejen mengambil konsep, objek data, peraturan dan UI yang dirancang dan bukannya meneka. Pada repositori yang diwarisi, pembangun membaca ringkasan blok dan aliran perniagaan sebelum membaca kod.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Dibuka dahulu:</strong> Peta konsep dan ringkasan, Objek data, Peraturan perniagaan, Reka bentuk UI. <strong>Hasil:</strong> kurang prompt berulang dan kerja semula, ejen yang berhenti mereka-reka skema, dan orientasi lebih pantas, dalam editor yang sudah mereka gunakan.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Arkitek dan ketua teknikal: &ldquo;Seni bina Anda, dikuatkuasakan merentas setiap ejen.&rdquo;</h3>
<p>Apabila sepuluh ejen menulis kod secara selari, seni bina menyimpang satu sesi pada satu masa, dan gambar rajah yang dilukis sekali sudah usang menjelang sprint seterusnya. Blueprint menjadikan ERD, kontrak API, peta integrasi dan peraturan bernama sebagai sumber kebenaran yang dibaca setiap ejen. Impak disemak dalam blueprint sebelum perubahan diluluskan, dan production hardening dijalankan sebelum setiap keluaran.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Dibuka dahulu:</strong> Seni bina teknikal, Objek data, Peta integrasi, Peta konsep. <strong>Hasil:</strong> seni bina yang dikuatkuasakan dan bukannya didokumenkan, serta pemfaktoran semula dan pemodenan sistem warisan yang lebih selamat.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Pengurus produk dan perniagaan: &ldquo;Luluskan hasrat. Pastikan ia dibina.&rdquo;</h3>
<p>Keperluan menyimpang antara slaid, tiket dan kod, dan jarang ada cara untuk menyemak bahawa apa yang dihantar sepadan dengan yang diluluskan. Pengurus bekerja dalam bahasa biasa: objektif, aliran dengan laluan kejayaan dan kegagalan, peraturan dengan tahap keterukan, dan pratonton UI yang boleh diklik. Mereka meluluskan pelan pembinaan fasa demi fasa, dan setiap peraturan dijejaki kepada kod yang dikawalnya.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Dibuka dahulu:</strong> Keperluan, Aliran perniagaan, Peraturan perniagaan, Reka bentuk UI. <strong>Hasil:</strong> apa yang dihantar sepadan dengan yang diluluskan, dengan kejutan lewat yang lebih sedikit.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">QA, keselamatan, risiko dan pematuhan: &ldquo;Semak sistem, bukan sekadar diff.&rdquo;</h3>
<p>Penyemak semakin diminta meluluskan kod buatan AI yang tiada sesiapa dokumenkan. Blueprint memberi mereka aliran perniagaan yang laluan kegagalannya ialah rangka ujian siap pakai, peraturan yang tingkah laku pelanggarannya ialah hasil jangkaan, matriks peranan-dan-kebenaran untuk diuji satu peranan pada satu masa, gambar rajah aliran data dan keselamatan, serta laporan kesediaan dengan dapatan disusun mengikut keterukan.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Dibuka dahulu:</strong> Aliran perniagaan, Peraturan perniagaan, Peranan dan kebenaran, Laporan kesediaan. <strong>Hasil:</strong> bukti untuk semakan dan audit, serta keterlihatan ke dalam kod yang bukan mereka tulis.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Pemimpin perniagaan: &ldquo;Skalakan pembangunan AI tanpa kehilangan kawalan.&rdquo;</h3>
<p>CIO, CTO dan CFO membiayai alat AI dan penyampaian luar tanpa pandangan jelas sama ada outputnya koheren atau selamat, dan dengan pengetahuan sistem terkunci dalam orang, vendor dan sejarah sembang. Blueprint ialah satu rekod terkawal merentas pasukan, vendor dan ejen. Pemimpin menyemak skor dan gred kesediaan pada setiap calon keluaran, membaca Concept Summary, dan meminta fasa pelan hala tuju sebelum bajet dan bukannya selepas.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Dibuka dahulu:</strong> Laporan kesediaan pengeluaran, Dokumen keperluan, Fasa pelan hala tuju. <strong>Hasil:</strong> pulangan atas pelaburan AI dengan kawalan, dan pengetahuan yang kekal bersama syarikat.</p>
</div>

<div>
<h3 class="text-xl font-bold text-gray-900 mb-2">Rakan perundingan dan penyampaian: &ldquo;Fahami, kodkan, bina, kawal.&rdquo;</h3>
<p>Rakan kongsi mengulang penemuan pada setiap penglibatan dan kehilangan konteks antara pasukan penasihat dan penyampaian. Dengan blueprint, mereka memetakan sistem sedia ada pelanggan pada minggu pertama, bersetuju tentang skop pada blueprint dan bukannya dalam slaid, dan menyerahkan blueprint serta spesifikasi yang dibina semula bersama kod.</p>
<p class="mt-2 text-sm text-gray-500"><strong>Dibuka dahulu:</strong> Seni bina fungsian, Dokumen keperluan, Pelan pembinaan. <strong>Hasil:</strong> kaedah berulang yang dijual sebagai hasil, dengan pengetahuan dipindahkan kepada pelanggan.</p>
</div>
</div>

<div class="mt-8 p-6 rounded-xl bg-blue-50/50 border border-blue-100">
<h3 class="text-lg font-bold text-gray-900 mb-2">Satu perubahan, setiap persona dalam gelung</h3>
<p class="text-sm leading-relaxed text-gray-700">Persona bertemu pada satu perubahan. Seorang pengurus operasi jualan meluluskan peraturan: mana-mana pesanan yang didiskaunkan lebih daripada 15% memerlukan kelulusan pengurus jualan, dan kelulusan itu direkodkan pada pesanan. Beberapa minggu kemudian, seorang pembangun meminta Claude Code menambah diskaun pukal untuk pesanan rakan kongsi yang dibuat melalui API; ejen membaca peraturan itu melalui Think MCP. Cadangannya menggunakan diskaun sehingga 25% secara automatik pada laluan API, jadi Think4Ever menandakan konflik dan menunjukkan impaknya pada API harga, skrin pesanan, pemberitahuan kelulusan dan ujian. Arkitek menyemak impak, membetulkannya dan meluluskannya. Pemimpin dan keselamatan melihat keputusan itu dalam rekod, dan hardening dijalankan semula sebelum keluaran. Tiada apa diterangkan semula, dan tiada apa dihantar tanpa kelulusan.</p>
</div>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Cara blueprint melengkapi Claude Code dan Cursor</h2>
<p>Think4Ever tidak cuba menggantikan ejen pengekodan. Claude Code menjawab &ldquo;bagaimana saya menulis kod ini?&rdquo; Think4Ever menjawab &ldquo;apakah sistem ini sepatutnya?&rdquo; Kedua-duanya bersambung melalui Model Context Protocol, piawaian terbuka yang digunakan oleh <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a> dan <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> untuk menyambung ke alat dan sumber data luaran [<a href="#source-1" aria-label="1 – Anthropic: Connect Claude Code to tools via MCP" class="text-blue-600 hover:underline">1</a>, <a href="#source-2" aria-label="2 – Grok Build (Cursor): Model Context Protocol (MCP)" class="text-blue-600 hover:underline">2</a>].</p>

<p class="mt-4"><strong>Mekanismenya.</strong> Anda menyambungkan ejen ke projek sekali melalui <em>MCP &amp; Tools</em>. Think MCP kemudian menyediakan blueprint kepada mana-mana klien MCP: Claude Code, Cursor, Codex, Windsurf dan lain-lain. Ejen membaca konsep, aliran, peraturan, objek data dan skrin sebagai data berstruktur. Ejen luaran berjalan pada langganan Anda sendiri dan tidak menggunakan kredit Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm bg-white p-4">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-2.jpg" alt="Think MCP menyediakan blueprint kepada mana-mana klien MCP" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Think MCP menyediakan blueprint kepada mana-mana klien MCP.</figcaption>
</figure>

<p><strong>Apa yang berubah dalam amalan.</strong> Dalam satu sesi Claude Code yang didokumenkan, pembangun meminta ejen membina UI secara setempat. Ejen tidak mereka bentuk apa-apa: ia mengambil 21 skrin siap sebagai data berstruktur, dengan markup halaman, helaian gaya global dan kontrak reka bentuk bertulis, dan memperoleh aplikasi yang boleh dilayari pada localhost. Apabila diminta seterusnya untuk kaedah pelayan, ia mengambil ERD 23 entiti dan peraturan perniagaan bernama dan mengekod berdasarkannya, tanpa menerangkan semula. Versi ringkas dan simulasi sesi ini terdapat dalam <a href="/blog/one-spec-every-agent-unifying-the-agentic-developer-ecosystem-via-think4ever-and-mcp/" class="text-[#1b30a7] hover:underline font-bold">One Spec, Every Agent: Menyatukan Ekosistem Pembangun Agentik melalui Think4Ever dan MCP</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mt-8 mb-4">Di mana setiap alat paling kuat</h3>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Perkara</th>
<th class="px-6 py-3 border border-gray-200">Claude Code / Cursor</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Living Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Menulis, memfaktorkan semula dan menguji kod</td>
<td class="px-6 py-4 border border-gray-200">Utama</td>
<td class="px-6 py-4 border border-gray-200">Menyediakan spesifikasi untuk dibina</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Ingatan produk</td>
<td class="px-6 py-4 border border-gray-200">Konteks baharu setiap sesi, ditambah fail arahan yang ditulis pembangun: <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">CLAUDE.md</a> untuk Claude Code, <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">.cursor/rules</a> untuk Cursor [<a href="#source-3" aria-label="3 – Anthropic: How Claude remembers your project (CLAUDE.md and auto memory)" class="text-blue-600 hover:underline">3</a>, <a href="#source-4" aria-label="4 – Grok Build (Cursor): Rules" class="text-blue-600 hover:underline">4</a>]</td>
<td class="px-6 py-4 border border-gray-200">Model berterusan yang telah disemak dan dikongsi oleh setiap ejen dan orang</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Siapa boleh membaca dan mengubahnya</td>
<td class="px-6 py-4 border border-gray-200">Pembangun</td>
<td class="px-6 py-4 border border-gray-200">Pembangun, arkitek, pengurus, QA, keselamatan, pemimpin, rakan kongsi</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Peraturan perniagaan dan kriteria penerimaan</td>
<td class="px-6 py-4 border border-gray-200">Apa sahaja yang ada dalam prompt atau kod</td>
<td class="px-6 py-4 border border-gray-200">Peraturan bernama yang diluluskan dengan keterukan dan tingkah laku pelanggaran</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Merancang kerja</td>
<td class="px-6 py-4 border border-gray-200">Pelan ejen bagi setiap tugasan</td>
<td class="px-6 py-4 border border-gray-200">Pelan pembinaan mengikut fasa pelan hala tuju, setiap langkah menamakan halaman, API, data, ejen dan skrin sasaran; tiada apa dijalankan sehingga disahkan</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kesediaan keluaran</td>
<td class="px-6 py-4 border border-gray-200">Ujian yang ditulis ejen</td>
<td class="px-6 py-4 border border-gray-200">39 semakan merentas 9 tonggak, dinilai A hingga E, dengan Fix findings diserahkan semula kepada ejen Anda melalui MCP</td>
</tr>
</tbody>
</table>
</div>

<p>Gelung berjalan dalam kedua-dua arah. Dapatan hardening pergi ke Claude Code atau Cursor melalui <em>Fix findings</em>. Kod yang diubah di luar Think4Ever diimbas semula supaya blueprint kekal terkini. Pasukan mengekalkan editor, ejen dan model pilihan mereka; blueprint ialah apa yang kekal tetap apabila semua itu berubah.</p>

<p class="mt-4"><strong>Petua praktikal daripada panduan:</strong> bina skrin demi skrin berdasarkan UI yang dirancang. Pasukan yang melangkau reka bentuk UI membiarkan alat pengekodan mereka-reka skrin, dan ia kelihatan.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bagaimana ia berbeza daripada carian kod dan wiki repositori</h2>
<p>Sourcegraph dan DeepWiki ialah produk yang baik, dan mereka menjawab soalan sebenar. Perlu tepat tentang soalan yang mana.</p>

<p class="mt-4"><strong>Sourcegraph</strong> ialah platform carian kod dan kecerdasan kod perusahaan. <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pelan Enterprise</a>-nya merangkumi &ldquo;carian dan navigasi merentas keseluruhan pangkalan kod Anda,&rdquo; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a> (&ldquo;alat carian kod agentik yang memahami soalan bahasa semula jadi tentang pangkalan kod Anda&rdquo;), <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a> untuk &ldquo;perubahan kod berskala besar merentas banyak repositori dan hos kod,&rdquo; dan <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">pelayan MCP</a> yang menyambungkan ejen seperti <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Claude Code</a>, Codex dan <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Grok Build (Cursor)</a> kepada carian kod instans itu, dengan penempatan awan penyewa tunggal atau dihoskan sendiri, bermula $16K setahun [<a href="#source-5" aria-label="5 – Sourcegraph: Pricing (Enterprise plan)" class="text-blue-600 hover:underline">5</a>&ndash;<a href="#source-8" aria-label="8 – Sourcegraph: Sourcegraph MCP Server" class="text-blue-600 hover:underline">8</a>]. Jika soalannya ialah &ldquo;di mana fungsi ini dipanggil merentas 4,000 repositori?&rdquo; atau &ldquo;ubah panggilan API ini di mana-mana,&rdquo; Sourcegraph dibina untuknya.</p>

<p class="mt-4"><strong>DeepWiki</strong>, daripada Cognition (pasukan di sebalik Devin), <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dilancarkan pada Mei 2025</a> untuk &ldquo;menukar mana-mana repo GitHub awam menjadi dokumentasi terkini yang boleh Anda ajak berbual, secara percuma&rdquo; [<a href="#source-9" aria-label="9 – Cognition: DeepWiki (announcement, May 2025)" class="text-blue-600 hover:underline">9</a>]. Menurut <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentasi Devin</a>, ia &ldquo;menjana gambar rajah seni bina, dokumentasi dan pautan ke kod sumber secara automatik&rdquo; [<a href="#source-10" aria-label="10 – Devin Docs: DeepWiki" class="text-blue-600 hover:underline">10</a>]. <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pelayan MCP</a>-nya memberi ejen tiga alat (<code>read_wiki_structure</code>, <code>read_wiki_contents</code> dan <code>ask_question</code>) dan percuma untuk repositori awam; repositori persendirian melalui akaun Devin [<a href="#source-11" aria-label="11 – Devin Docs: DeepWiki MCP" class="text-blue-600 hover:underline">11</a>]. Jika soalannya ialah &ldquo;bantu saya memahami repositori ini dengan cepat,&rdquo; DeepWiki sukar dikalahkan.</p>

<p class="mt-6">Kedua-duanya ialah <strong>enjin konteks</strong>. Mereka membaca kod yang wujud dan mendapatkan atau meringkaskannya. Living Blueprint ialah <strong>sistem rekod untuk hasrat</strong>. Perbezaannya muncul dalam lima tempat.</p>

<ol class="list-decimal pl-5 space-y-4 mt-6">
<li><strong>Deskriptif berbanding normatif.</strong> Enjin konteks memberitahu Anda apa yang dilakukan kod. Blueprint juga menyatakan apa yang sepatutnya dilakukan sistem, seperti yang diluluskan oleh pihak yang bertanggungjawab. Apabila kod meluluskan diskaun rakan kongsi sehingga 25% secara automatik dan peraturan yang diluluskan menghadkannya pada 15% tanpa kelulusan pengurus, enjin konteks melaporkan 25% dengan setia. Blueprint menandakan konflik itu.</li>
<li><strong>Diperoleh berbanding dimiliki.</strong> Wiki yang dijana daripada kod dijana semula daripada kod; ia tidak boleh menyimpan keputusan yang belum dicerminkan oleh kod. Artifak blueprint disemak, diedit dan diluluskan oleh pemilik perniagaan, arkitek dan keselamatan, dan ia kekal apabila kod berubah.</li>
<li><strong>Brownfield sahaja berbanding kedua-dua arah.</strong> Kecerdasan kod memerlukan kod. Blueprint boleh bermula daripada satu perenggan hasrat, sebelum satu baris wujud (dalam contoh perancang persaraan: 23 blok konsep, 20 objek data, 11 aliran perniagaan, 9 peraturan perniagaan, 8 integrasi dan 4 peranan), atau daripada repositori sedia ada. Kedua-duanya berakhir dalam model yang sama.</li>
<li><strong>Khalayak pembangun berbanding setiap peranan.</strong> Hasil carian dan wiki berpaut kod ditulis untuk jurutera. Blueprint mempersembahkan sistem yang sama sebagai aliran untuk penganalisis, peraturan untuk pemilik perniagaan, matriks kebenaran untuk keselamatan, ERD untuk jurutera dan gred kesediaan untuk pemimpin.</li>
<li><strong>Jawapan berbanding tadbir urus.</strong> Enjin konteks membantu Anda menjawab soalan atau membuat perubahan. Blueprint menambah langkah di sekeliling perubahan: impak ditunjukkan sebelum pelaksanaan, pelan pembinaan diluluskan sebelum ejen berjalan, dan pintu kesediaan pengeluaran dengan bukti yang boleh dieksport sebelum keluaran.</li>
</ol>

<p class="text-xs italic text-gray-500 mt-6">Lajur Sourcegraph dan DeepWiki meringkaskan halaman vendor yang dipetik di atas [<a href="#sources" class="text-blue-600 hover:underline">5&ndash;11</a>], disemak pada 19 Oktober 2026. &ldquo;Tidak&rdquo; bermakna halaman tersebut tidak menerangkan keupayaan itu.</p>

<div class="overflow-x-auto mt-4 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Dimensi</th>
<th class="px-6 py-3 border border-gray-200">Sourcegraph</th>
<th class="px-6 py-3 border border-gray-200">DeepWiki</th>
<th class="px-6 py-3 border border-gray-200">Think4Ever Living Blueprint</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Titik permulaan</td>
<td class="px-6 py-4 border border-gray-200">Kod sedia ada, pada skala perusahaan</td>
<td class="px-6 py-4 border border-gray-200">Repositori sedia ada</td>
<td class="px-6 py-4 border border-gray-200">Hasrat perniagaan atau kod sedia ada</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Output teras</td>
<td class="px-6 py-4 border border-gray-200">Hasil carian, graf kod, suntingan berskala besar</td>
<td class="px-6 py-4 border border-gray-200">Wiki yang dijana, gambar rajah, S&amp;J berpaut sumber</td>
<td class="px-6 py-4 border border-gray-200">13 artifak bersambung: keperluan, aliran, peraturan, peranan, data, seni bina, UI, pelan, kesediaan</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Sumber kebenaran</td>
<td class="px-6 py-4 border border-gray-200">Kod</td>
<td class="px-6 py-4 border border-gray-200">Kod</td>
<td class="px-6 py-4 border border-gray-200">Hasrat yang diluluskan, disegerakkan dengan kod</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Peraturan perniagaan</td>
<td class="px-6 py-4 border border-gray-200">Ditemui dalam kod jika Anda mencarinya</td>
<td class="px-6 py-4 border border-gray-200">Diterangkan jika ada dalam kod</td>
<td class="px-6 py-4 border border-gray-200">Kelas pertama, diluluskan, dengan keterukan dan tingkah laku pelanggaran</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Pengguna utama</td>
<td class="px-6 py-4 border border-gray-200">Pembangun, pasukan platform</td>
<td class="px-6 py-4 border border-gray-200">Pembangun</td>
<td class="px-6 py-4 border border-gray-200">Setiap peranan penyampaian</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Menyediakan konteks kepada ejen melalui MCP</td>
<td class="px-6 py-4 border border-gray-200">Ya</td>
<td class="px-6 py-4 border border-gray-200">Ya</td>
<td class="px-6 py-4 border border-gray-200">Ya</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Kelulusan dan impak sebelum perubahan</td>
<td class="px-6 py-4 border border-gray-200">Tidak</td>
<td class="px-6 py-4 border border-gray-200">Tidak</td>
<td class="px-6 py-4 border border-gray-200">Ya</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Pintu kesediaan keluaran</td>
<td class="px-6 py-4 border border-gray-200">Tidak</td>
<td class="px-6 py-4 border border-gray-200">Tidak</td>
<td class="px-6 py-4 border border-gray-200">39 semakan, 9 tonggak, gred A hingga E</td>
</tr>
</tbody>
</table>
</div>

<p>Menyediakan konteks kepada ejen melalui MCP kini lazim, dan blueprint tidak mendakwanya unik. Apa yang ditambahnya ialah konteks yang diterima ejen ialah konteks yang diluluskan oleh perniagaan.</p>

<p class="mt-4">Alat-alat ini juga boleh saling melengkapi. Perusahaan boleh menggunakan Sourcegraph untuk mencari dalam harta kod yang besar, DeepWiki untuk berorientasi dalam kebergantungan sumber terbuka, dan Living Blueprint sebagai spesifikasi terkawal untuk produk yang dibina dan diubahnya. Carian memberitahu apa yang ada. Blueprint memberitahu apa yang sepatutnya ada, dan menyemak perbezaannya sebelum dihantar.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Rupanya merentas kitaran hayat</h2>
<p>Blueprint bukan hasil fasa reka bentuk yang disimpan begitu sahaja. Kebanyakan artifak terus berfungsi sepanjang pembinaan, ujian dan perubahan.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Detik</th>
<th class="px-6 py-3 border border-gray-200">Tanpa living blueprint</th>
<th class="px-6 py-3 border border-gray-200">Dengan artifak Think4Ever</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Permulaan</td>
<td class="px-6 py-4 border border-gray-200">Keperluan dalam slaid dan tiket, ditafsir secara berbeza oleh setiap pasukan</td>
<td class="px-6 py-4 border border-gray-200">Matlamat, peranan, epik dan cerita yang diluluskan yang menjadi asas semua artifak seterusnya</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Semakan reka bentuk</td>
<td class="px-6 py-4 border border-gray-200">Gambar rajah yang dilukis sekali, usang menjelang sprint seterusnya</td>
<td class="px-6 py-4 border border-gray-200">Konsep, aliran, data dan skrin dijana bersama dan dikekalkan bersambung</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Sesi ejen</td>
<td class="px-6 py-4 border border-gray-200">Bahagian pertama setiap sesi dihabiskan untuk menghuraikan semula model data dan peraturan</td>
<td class="px-6 py-4 border border-gray-200">Ejen mengambil skema, peraturan dan skrin melalui MCP dan membina berdasarkannya</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Pengujian</td>
<td class="px-6 py-4 border border-gray-200">Kes ujian dibina semula secara songsang daripada kod yang telah ditulis</td>
<td class="px-6 py-4 border border-gray-200">Kes ujian diambil daripada aliran yang diluluskan dan laluan pelanggaran peraturan</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Keluaran</td>
<td class="px-6 py-4 border border-gray-200">Go/no-go berdasarkan keyakinan</td>
<td class="px-6 py-4 border border-gray-200">Skor kesediaan, gred dan dapatan yang disusun, dengan pembetulan diserahkan kepada ejen</td>
</tr>
<tr class="bg-gray-50 hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-semibold text-gray-900">Perubahan dan orientasi</td>
<td class="px-6 py-4 border border-gray-200">Baca kod, tanya sesiapa yang tinggal</td>
<td class="px-6 py-4 border border-gray-200">Baca ringkasan dan aliran, semak impak dalam blueprint, imbas semula untuk kekal seiring</td>
</tr>
</tbody>
</table>
</div>

<p class="font-medium text-gray-800 mb-4">Dua contoh daripada panduan artifak reka bentuk menjadikan ini konkrit:</p>

<div class="space-y-4">
<p><strong>Memulihkan blueprint daripada kod.</strong> OpenAPI Petstore awam, API Spring Boot tanpa dokumen reka bentuk, diimport daripada GitHub (26 fail). Think4Ever memulihkan 10 skrin, 10 aliran perniagaan, 11 peraturan perniagaan, 6 objek data, 4 peranan dan 4 modul. Peraturan seperti &ldquo;Token sesi tamat tempoh satu jam selepas dikeluarkan&rdquo; keluar dalam bahasa biasa, sedia untuk disahkan atau dibetulkan oleh pemilik perniagaan. Repositori sumber tidak diubah.</p>

<p><strong>Menjadikan bukti sebagai syarat keluaran.</strong> Natter, aplikasi pemesejan React yang dibina dengan Lovable, kelihatan siap. Semakan kesediaan membaca 86 fail dalam kurang enam minit dan menilainya 57, Gred D. Dapatan teratas ialah kebenaran sebelah pelayan yang tiada: identiti dibekalkan klien, jadi mana-mana pengguna boleh menyamar sebagai sesiapa sahaja. Dapatan itu pergi kepada ejen melalui Fix findings dan bukannya ke pengeluaran.</p>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-living-blueprint-as-a-system-of-record-for-ai-built-software/the-living-blueprint-as-a-system-of-record-for-ai-built-software-3.jpg" alt="Laporan kesediaan pengeluaran untuk Natter: 86 fail, skor 57, Gred D" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Laporan kesediaan pengeluaran untuk Natter: 86 fail, skor 57, Gred D.</figcaption>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Bermula</h2>
<ol class="list-decimal pl-5 space-y-3 mt-4">
<li><strong>Pilih titik masuk Anda.</strong> Mulakan daripada hasrat untuk produk baharu, atau halakan <em>Analyze existing code</em> ke repositori dan cabang untuk yang sedia ada.</li>
<li><strong>Semak dan luluskan.</strong> Telusuri keperluan, aliran dan peraturan bersama orang yang bertanggungjawab ke atasnya. Bacakan peraturan dengan lantang bersama pemilik perniagaan; ia ialah keputusan yang paling kerap dibiarkan tersirat.</li>
<li><strong>Sambungkan ejen Anda.</strong> Tambah Think MCP ke Claude Code, Cursor atau Codex sekali sahaja, dan minta ejen mengambil konsep, skema dan peraturan sebelum menulis kod.</li>
<li><strong>Jadikan keluaran bersyarat.</strong> Jalankan Production Hardening, hantar semakan yang gagal kembali kepada ejen Anda, dan bina semula dokumen keperluan supaya spesifikasi sepadan dengan apa yang dihantar.</li>
</ol>

<p class="mt-6">Panduan lengkap, dengan tangkapan skrin bagi setiap fasa dan persona, terdapat dalam <a href="/ms/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">panduan artifak reka bentuk</a>.</p>

<p class="mt-4 font-semibold text-gray-800">Ejen AI menulis kod. Living Blueprint memastikannya koheren dan terkawal.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section id="sources">
<h2 class="text-xl font-bold text-gray-900 mb-4">Sumber</h2>
<p class="text-xs text-gray-400 mb-4">Halaman vendor disemak pada 19 Oktober 2026.</p>

<ol class="list-decimal pl-5 space-y-2 text-sm text-gray-500">
<li id="source-1">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Connect Claude Code to tools via MCP</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/mcp</a></li>
<li id="source-2">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Model Context Protocol (MCP)</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/mcp</a></li>
<li id="source-3">Anthropic, &ldquo;<a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">How Claude remembers your project (CLAUDE.md and auto memory)</a>&rdquo; &mdash; <a href="https://code.claude.com/docs/en/memory" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://code.claude.com/docs/en/memory</a></li>
<li id="source-4">Grok Build (Cursor), &ldquo;<a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Rules</a>&rdquo; &mdash; <a href="https://docs.grok.com/build/agents-window/rules" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.grok.com/build/agents-window/rules</a></li>
<li id="source-5">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Pricing (Enterprise plan)</a>&rdquo; &mdash; <a href="https://sourcegraph.com/pricing" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/pricing</a></li>
<li id="source-6">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Deep Search</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/deep-search" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/deep-search</a></li>
<li id="source-7">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Batch Changes</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/batch-changes" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/batch-changes</a></li>
<li id="source-8">Sourcegraph, &ldquo;<a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Sourcegraph MCP Server</a>&rdquo; &mdash; <a href="https://sourcegraph.com/docs/api/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://sourcegraph.com/docs/api/mcp</a></li>
<li id="source-9">Cognition, &ldquo;<a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki (announcement, May 2025)</a>&rdquo; &mdash; <a href="https://cognition.com/blog/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://cognition.com/blog/deepwiki</a></li>
<li id="source-10">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki</a></li>
<li id="source-11">Devin Docs, &ldquo;<a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">DeepWiki MCP</a>&rdquo; &mdash; <a href="https://docs.devin.ai/work-with-devin/deepwiki-mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">https://docs.devin.ai/work-with-devin/deepwiki-mcp</a></li>
<li id="source-12">Think4Ever, &ldquo;<a href="/ms/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">Menggunakan blueprint dalam kerja sebenar (panduan artifak reka bentuk)</a>&rdquo; &mdash; <a href="/ms/tutorials/design-artifacts-guide/" class="text-blue-600 hover:underline">https://think4ever.com/tutorials/design-artifacts-guide/</a></li>
</ol>
</section>

</div>
