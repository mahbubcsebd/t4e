---
title: "Cara: Reka bentuk dalam Think, Kod dalam Claude"
date: "2026-10-07"
description: "Ketahui cara menyambungkan Claude Code ke Think4Ever dan membina projek Anda."
author: 'Sunil'
category: "Pembangunan"
readTime: "5 min bacaan"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Gambaran Keseluruhan</h2>
<p>Think4Ever menyimpan reka bentuk projek Anda: konsep, keperluan, aliran, skrin UI dan tugasan. Claude Code menulis kod. Pelayan Think MCP menghubungkan keduanya, supaya Claude Code membaca reka bentuk Think Anda dan membina berdasarkannya.</p>

<p class="mt-4">Panduan ini menunjukkan cara untuk:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Menyambungkan projek Claude Code ke Think4Ever dalam kira-kira dua minit</li>
<li>Memilih cara dan tempat kod dibina</li>
<li>Membina, menguji dan menjalankan aplikasi pada URL awam Think4Ever</li>
<li>Memastikan Think4Ever dan kod Anda sentiasa selaras</li>
</ul>

<p class="mt-4">Langkah yang sama berfungsi dengan mana-mana ejen pengekodan yang menyokong MCP, seperti Cursor atau OpenAI Codex.</p>

<p class="mt-4"><strong>Untuk siapa.</strong> Jika Anda bekerja bersendirian pada projek kecil, Claude Code sahaja mungkin mencukupi. Gunakan Think4Ever dengan Claude Code apabila beberapa pembangun berkongsi projek, atau apabila Anda perlu melihat dan mengawal aliran perniagaan di sebaliknya. Think4Ever menyimpan "otak" projek yang dikongsi, supaya ahli pasukan boleh bekerja secara selari daripada sesi Claude Code masing-masing.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-1.jpg" alt="Cara bahagian-bahagian ini bersambung" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-400 mt-3 italic">Cara bahagian-bahagian ini bersambung</figcaption>
</figure>

<p>Claude Code membaca reka bentuk daripada projek Think4Ever Anda dan menulis kod ke dalam ruang kerja Think4Ever, tempat aplikasi berjalan.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sebelum Anda bermula</h2>
<p>Anda memerlukan:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Akaun Think4Ever dan projek dengan konsepnya sudah disediakan (keperluan, aliran dan, sebaik-baiknya, skrin UI)</li>
<li>Claude Code dipasang pada Windows atau macOS</li>
<li>Folder kosong pada komputer Anda untuk projek ini</li>
<li>Pilihan: Git atau sistem kawalan versi lain, jika Anda mahu kod dalam repositori sendiri</li>
</ul>

<p class="mt-4"><strong>Petua:</strong> reka bentuk skrin UI dalam Think4Ever sebelum Anda mula mengekod. Aplikasi demo melangkau langkah ini, jadi Claude Code mereka bentuk skrin sendiri. Apabila skrin dirancang dahulu dalam Think4Ever, aplikasi dibina skrin demi skrin berdasarkannya dan hasilnya kelihatan jauh lebih baik.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 1: Sambungkan Claude Code ke Think4Ever</h2>
<p>Anda menyambung sekali bagi setiap projek. Ia mengambil masa kira-kira dua minit.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Cipta folder untuk projek pada komputer Anda, buka terminal, <code>cd</code> ke dalamnya dan mulakan Claude Code.</li>
<li>Dalam Think4Ever, buka projek Anda dan pilih <strong>MCP & Tools → Claude Code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-2.jpg" alt="Menu MCP dan Tools" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Klik <strong>Create token</strong> dan salin token itu dengan segera. Ia hanya dipaparkan sekali. Anda boleh mengurus atau membatalkan token kemudian di bawah <strong>API → Access Tokens</strong>.</li>
<li>Salin arahan <strong>Add the server</strong> daripada halaman yang sama. Ia kelihatan seperti ini:</li>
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
<li>Tampal arahan itu ke dalam terminal Anda, atau ke dalam Claude Code dan biarkan ia menjalankannya. Claude Code mengesahkan bahawa pelayan MCP Think4Ever telah ditambah dan disambungkan.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-4.jpg" alt="Persediaan terminal Claude Code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li>Mulakan semula Claude Code dalam folder yang sama. Alat daripada pelayan MCP baharu hanya dimuatkan dalam sesi baharu. Anda juga boleh menjalankan <code>/mcp</code> untuk mengesahkan ia telah dimuatkan.</li>
<li>Semak sambungan. Tanya Claude Code sesuatu seperti <em>"Adakah Anda nampak projek Think4Ever saya?"</em> Ia sepatutnya menyebut nama projek Anda.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-5.jpg" alt="Menyemak sambungan dengan Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Untuk berkongsi persediaan dengan pasukan Anda, halaman yang sama juga menawarkan <code>--scope user</code> (tersedia dalam setiap projek) dan fail <code>.mcp.json</code> yang boleh Anda komit ke repo. Jangan sekali-kali letakkan token anda dalam fail yang anda commit. Pastikan fail kongsi membaca token daripada pemboleh ubah persekitaran dan setiap orang mencipta token mereka sendiri.</p>

<p class="mt-4">Setelah disambungkan, Claude Code boleh menggunakan alat Think MCP untuk membaca dan mengubah projek Anda:</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr><th class="px-6 py-3 border border-gray-200">Bidang</th><th class="px-6 py-3 border border-gray-200">Apa yang boleh dilakukan ejen</th></tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Projects</td><td class="px-6 py-4 border border-gray-200">Senarai, dapatkan, cipta dan kemas kini projek</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Concept</td><td class="px-6 py-4 border border-gray-200">Dapatkan konsep aktif, senaraikan pilihan teknologi</td></tr>
<tr class="bg-white border-b hover:bg-gray-50"><td class="px-6 py-4 border border-gray-200 font-medium">Tasks</td><td class="px-6 py-4 border border-gray-200">Senaraikan tugasan, dapatkan satu tugasan</td></tr>
<tr class="bg-gray-50 border-b hover:bg-white"><td class="px-6 py-4 border border-gray-200 font-medium">Files</td><td class="px-6 py-4 border border-gray-200">Dapatkan pepohon fail, cari fail, cari dalam fail, cari dan ganti, padam fail</td></tr>
</tbody>
</table>
</div>

<p>Untuk melihat setiap alat, buka <strong>MCP & Tools → Tools & Test</strong> dalam projek Think4Ever Anda dan klik <strong>List MCP tools</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-6.jpg" alt="Senarai alat MCP" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 2: Pilih cara membina</h2>
<p>Tanya Claude Code bagaimana Anda boleh membangunkan projek ini, contohnya: <em>"Apakah pilihan pembangunan yang kita ada?"</em> Anda tidak perlu menyebut tempatan atau awan. Pelayan Think MCP sudah memberitahu Claude Code tentang pilihan itu, dan ia menyenaraikannya untuk Anda.</p>

<p class="mt-4">Dalam setiap senario, Anda mereka bentuk dalam Think4Ever. Yang berubah ialah siapa yang membina kod dan di mana ia berjalan.</p>

<div class="overflow-x-auto mt-6 mb-6">
<table class="w-full text-sm text-left text-gray-600 border-collapse border border-gray-200">
<thead class="text-xs text-white uppercase bg-[#314865]">
<tr>
<th class="px-6 py-3 border border-gray-200">Senario</th>
<th class="px-6 py-3 border border-gray-200">Siapa yang membina</th>
<th class="px-6 py-3 border border-gray-200">Di mana ia berjalan</th>
<th class="px-6 py-3 border border-gray-200">Penggunaan AI</th>
</tr>
</thead>
<tbody>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">1. Reka bentuk dalam Think4Ever, bina dalam Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Ejen Think4Ever (Developer, Database, Security, Test Cases dan lain-lain) menulis kod daripada reka bentuk Anda</td>
<td class="px-6 py-4 border border-gray-200">Awan Think4Ever</td>
<td class="px-6 py-4 border border-gray-200">Kredit AI Think4Ever</td>
</tr>
<tr class="bg-gray-50 border-b hover:bg-white">
<td class="px-6 py-4 border border-gray-200 font-medium">2. Reka bentuk dalam Think4Ever, bina secara tempatan dengan Claude Code</td>
<td class="px-6 py-4 border border-gray-200">Claude Code membaca reka bentuk melalui MCP dan membina aplikasi dalam folder tempatan Anda</td>
<td class="px-6 py-4 border border-gray-200">Mesin Anda. Anda menjalankan pelayan aplikasi, pangkalan data dan perkhidmatan secara tempatan (contohnya Node dan MySQL)</td>
<td class="px-6 py-4 border border-gray-200">Pelan Claude Code Anda</td>
</tr>
<tr class="bg-white border-b hover:bg-gray-50">
<td class="px-6 py-4 border border-gray-200 font-medium">3. Reka bentuk dalam Think4Ever, bina dalam awan Think4Ever melalui Claude Code (disyorkan)</td>
<td class="px-6 py-4 border border-gray-200">Claude Code membaca reka bentuk dan menulis kod terus ke dalam ruang kerja Think4Ever Anda</td>
<td class="px-6 py-4 border border-gray-200">Alat awan Think4Ever: pelayan aplikasi, pangkalan data, perkhidmatan dan URL awam</td>
<td class="px-6 py-4 border border-gray-200">Pelan Claude Code Anda</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Claude Code mungkin menggunakan nama sendiri untuk ini. Dalam demo, ia menamakannya "Develop inside Think4Ever" (senario 1), "Develop locally with me" (senario 2) dan "Hybrid" (senario 3).</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-7.jpg" alt="Pilihan pembangunan Claude Code" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Disyorkan: senario 3.</strong> Claude Code melakukan pengekodan menggunakan pelan Anda sendiri, dan Think4Ever menyimpan reka bentuk, aplikasi yang dihoskan dan pangkalan datanya di satu tempat yang dikongsi pasukan Anda.</p>

<p class="mt-4">Untuk senario 3, Claude Code kemudian bertanya <strong>bagaimana kod patut dibina di dalam Think4Ever</strong>. Pilih <strong>I write it into Think4Ever</strong>. Claude Code kemudian menulis setiap fail terus ke dalam ruang kerja Think4Ever Anda. Pilihan lain menyerahkan pengekodan kepada ejen Think4Ever, iaitu senario 1 dan menggunakan kredit AI Think4Ever.</p>

<p class="mt-4">Jika Claude Code tetap mula menulis fail secara tempatan, beritahu ia <em>"jangan secara tempatan"</em>. Ia bertanya sama ada hendak memadam perancah tempatan dan beralih kepada menulis ke dalam Think4Ever.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-8.jpg" alt="Memilih cara kod dibina" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 3: Bina, uji dan jalankan aplikasi</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Mulakan pembangunan.</strong> Beritahu Claude Code supaya mula membina. Ia menulis fail ke dalam projek Think4Ever Anda, dan Anda boleh melihatnya muncul dalam penjelajah fail projek semasa ia ditulis.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-9.jpg" alt="Melihat fail muncul dalam Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Mulakan perkhidmatan.</strong> Beritahu Claude Code supaya memulakan perkhidmatan. Think4Ever menghoskan aplikasi dan memberi Anda URL awam yang boleh dibuka sesiapa sahaja. Kongsikan URL itu dengan Claude Code.</li>
<li><strong>Biarkan Claude Code mengujinya.</strong> Claude Code membuka URL awam dalam pelayar, menyemak halaman dan membetulkan pepijat yang ditemuinya. Semua penyahpepijatan berlaku dalam Claude Code.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-10.jpg" alt="Claude Code menguji aplikasi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Tambah data demo.</strong> Aplikasi baharu kosong. Minta Claude Code <em>"tambah juga data demo"</em>. Dalam demo, ia menambah skrip benih dengan artis dan lagu demo berserta seni kulit.</li>
<li><strong>Biarkan Think4Ever membetulkan isu juga.</strong> Ejen Think4Ever boleh mengesan isu dalam kod yang dihantar Claude Code. Hantarkannya untuk dibetulkan daripada Think4Ever. Di sini, dua ejen mengusahakan projek yang sama.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/how-to-design-in-think/how-to-design-in-think-11.jpg" alt="Think4Ever dan Claude Code bekerja bersama" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Semak dan ulangi.</strong> Buka URL awam, semak aplikasi, dan minta Claude Code untuk sebarang perubahan reka bentuk atau ciri.</li>
</ol>

<p class="mt-4"><strong>Kawal sedalam mana Claude Code berfikir.</strong> Dalam Claude Code, Anda boleh menetapkan tahap usaha (contohnya high, medium atau max). Usaha lebih tinggi bermakna penaakulan lebih lama pada setiap langkah dan penggunaan token lebih banyak.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Petua dan penyelesaian masalah</h2>

<p class="mt-4"><strong>Claude Code membina secara tempatan walaupun saya suruh bina dalam Think4Ever.</strong> Claude Code tidak selalu mengikut arahan. Ia mungkin membina dan menguji pada mesin Anda dahulu, kemudian menolak ke Think4Ever. Jika Anda tidak mahu begitu, nyatakan dengan jelas pada awalnya: <em>"Jangan jalankan apa-apa secara tempatan. Bina dan jalankan hanya di dalam Think4Ever."</em> Ingatkan ia jika ia terpesong.</p>

<p class="mt-4"><strong>Dua ejen menimpa kod satu sama lain.</strong> Jangan biarkan Claude Code dan ejen Think4Ever mengubah fail yang sama pada masa yang sama. Tunggu salah satu selesai, atau hentikan satu, sebelum yang lain bermula.</p>

<p class="mt-4"><strong>Aplikasi dalam Think4Ever tidak menunjukkan perubahan terkini saya.</strong> Claude Code mungkin masih menempatkan, atau ia mungkin membina secara tempatan dan belum menolak lagi. Tunggu penempatan selesai, kemudian jalankan semula aplikasi dalam Think4Ever.</p>

<p class="mt-4"><strong>Pautan menuju ke pangkalan data tempatan selepas memindahkan kod.</strong> Kod yang mula-mula ditulis untuk mesin Anda (pautan pangkalan data, rentetan sambungan) mesti dikemas kini sebelum ia berjalan dalam Think4Ever. Minta Claude Code membetulkannya untuk persekitaran Think4Ever.</p>

<p class="mt-4"><strong>Konsep Think4Ever sudah lapuk selepas pengekodan.</strong> Minta Think4Ever memulakan imbasan baharu pada kod. Ia mengemas kini struktur projek dan konsep supaya sepadan.</p>

<p class="mt-4"><strong>Kawalan versi.</strong> Anda ada dua pilihan: simpan kod secara tempatan dan sambungkan Git atau SVN daripada mesin Anda, atau gunakan kawalan versi Think4Ever. Pilih yang sesuai dengan pasukan Anda.</p>

<p class="mt-4"><strong>Bekerja sebagai pasukan.</strong> Beri rakan sepasukan akses kepada projek Think4Ever. Setiap orang menyambungkan sesi Claude Code mereka sendiri (Langkah 1) dan bekerja secara selari tanpa merosakkan kerja satu sama lain.</p>

<p class="mt-4"><strong>Ejen pengekodan lain.</strong> Cursor, OpenAI Codex dan ejen lain yang menyokong MCP menyambung dengan cara yang sama dan mendapat alat Think MCP yang sama.</p>
</section>

</div>