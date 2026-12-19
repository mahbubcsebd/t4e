---
title: "Hanyutan Spesifikasi: Kegagalan Senyap Pengekodan Agentik"
description: "Konteks bukan kepatuhan: mengapa ejen pengekodan memerlukan reka bentuk sebagai harness mereka, dan cara Gap Analysis membawa kod kembali kepada apa yang Anda maksudkan."
seoDescription: "Konteks bukan pematuhan: mengapa ejen pengekodan memerlukan reka bentuk, dan cara Gap Analysis membawa kod kembali kepada maksud asal Anda."
date: "23 November 2026"
readTime: "6 min bacaan"
category: "Produk"
author: "Sunil Kishen"
image: "/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">
<section>
<p>Memberi ejen pengekodan konteks terperinci, malah reka bentuk yang lengkap, tidak bermakna ia akan membina aplikasi yang Anda maksudkan. Ia akan membina sesuatu yang berjalan, sambil diam-diam menyimpang daripada spesifikasi. Kami memanggil ini hanyutan spesifikasi, dan ejen bukanlah yang akan memberitahu Anda mengenainya.</p>
<p class="mt-4">Kami membina think4ever Gap Analysis, ciri terbaharu kami, untuk menangkapnya. Inilah yang ditemuinya pada projek sebenar.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Apa yang kami temui</h2>
<p>Kami menyambungkan projek pelanggan sebenar ke Claude Code melalui pelayan Think MCP. Reka bentuk penuh tersedia untuk dibaca ejen: lebih 100 skrin, 34 aliran perniagaan, 92 peraturan perniagaan, 26 peranan dan 126 objek data. Claude Code membacanya dan membina aplikasi, fasa demi fasa.</p>
<p class="mt-4">Kemudian kami mengukur kod berbanding reka bentuk. Analisis pertama bagi satu fasa mendapati 72% reka bentuk ada dalam kod. Analisis pertama bagi fasa seterusnya mendapati 8%.</p>
<p class="mt-4">Ini bukan prompt yang lemah atau spesifikasi yang tiada. Ejen mempunyai segala-galanya. Jurang itu jenis yang kelihatan siap tetapi tidak:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Skrin dan medan yang tiada, sementara skrin utama berfungsi.</li>
<li>Aliran yang berhenti pada laluan ideal, dengan pengecualian, kelulusan dan langkah seterusnya tidak pernah dibina.</li>
<li>Peraturan perniagaan yang tidak dikuatkuasakan, walaupun ia ada dalam reka bentuk yang dibaca ejen.</li>
<li>Fungsi dengan nama yang betul dan badan kosong, yang kelihatan siap dalam ringkasan.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Mengapa ia berlaku</h2>
<p>Ini bukan kelemahan satu alat. Beginilah cara ejen pengekodan hari ini berfungsi:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Mereka mengoptimumkan untuk “ia berjalan”.</strong> Pengkompil, ujian dan pelayar memberitahu ejen bahawa kod berfungsi. Tiada apa memberitahunya bahawa kod itu lengkap.</li>
<li><strong>Konteks menyimpang, jadi kod menyimpang daripada spesifikasi.</strong> Reka bentuk sebenar adalah besar. Sepanjang sesi yang panjang, sebahagian daripadanya tercicir daripada memori kerja ejen, dan andaian yang munasabah mengisi jurang. Hanyutan konteks ialah puncanya; hanyutan spesifikasi ialah akibatnya.</li>
<li><strong>“Siap” dilaporkan sendiri.</strong> Ejen memutuskan bila hendak berhenti, dan menggred kerjanya sendiri.</li>
</ul>
<p class="mt-4">Kelajuan dan konteks bukan kepatuhan. Hanyutan spesifikasi berlaku secara senyap: tanpa semakan bebas terhadap reka bentuk, jurang antara “ia berjalan” dan “inilah yang kami maksudkan” kekal tidak kelihatan sehingga pengguna menemuinya.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Reka bentuk ialah harness</h2>
<p>Ini hujah terkuat untuk mereka bentuk dahulu. Tanpa reka bentuk, pengekodan agentik bersifat ad hoc: ejen mencipta skrin, data dan aliran semasa berjalan, dan tiada sesiapa dapat mengatakan apa yang tiada, kerana tiada apa yang mentakrifkan apa yang sepatutnya ada.</p>
<p class="mt-4">Dengan reka bentuk dalam think4ever, “siap” mempunyai takrifan. Tetapi menyerahkan reka bentuk kepada ejen hanya memberinya konteks. Harness juga memerlukan gelung maklum balas yang mengukur kod berbanding reka bentuk dan menghantar jurang kembali. Itulah yang ditambah oleh Gap Analysis.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Memperkenalkan think4ever Gap Analysis</h2>
<p>Gap Analysis ialah ciri think4ever terbaharu kami. Ia menunjukkan apa yang telah dibina dan apa yang masih tiada: ia membandingkan reka bentuk think4ever Anda dengan kod dalam projek Anda dan meletakkan peratusan pada setiap bahagiannya.</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Setiap bahagian reka bentuk diberi skor:</strong> skrin hingga ke setiap medan dan butang, aliran perniagaan langkah demi langkah, objek data, peraturan perniagaan, titik akhir API, peranan dan banyak lagi. Merah bermakna kebanyakannya tiada, jingga bermakna sebahagian dibina, hijau bermakna dibina.</li>
<li><strong>Setiap skor ada sebabnya:</strong> apa yang ditemui, apa yang tiada, dan kod itu sendiri, dengan jurang ditandakan.</li>
<li><strong>Dapatan menjadi tugas:</strong> “Create tasks from the findings” meletakkan setiap jurang pada papan tugas, dengan sub-tugas bagi setiap perkara yang tiada.</li>
<li><strong>Ia berfungsi daripada ejen pengekodan Anda:</strong> Claude Code, Cursor atau Codex boleh memulakan analisis, membaca jurang dan membetulkannya melalui MCP, contohnya “Tutup jurang tugas ini dan semak semula.”</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Gelung tertutup</h2>
<p class="rounded-xl bg-[#eaf1ff] px-5 py-4 text-center text-sm font-bold text-[#1b30a7] md:text-base">Reka bentuk &rarr; Bina &rarr; Bawa kod kembali &rarr; Gap Analysis &rarr; Tugas &rarr; Baiki &rarr; Semak semula</p>
<ol class="list-decimal pl-6 mt-6 space-y-3">
<li><strong>Reka bentuk dalam think4ever:</strong> konsep, aliran, data, peraturan dan skrin UI.</li>
<li><strong>Bina</strong> dengan Claude Code melalui MCP, atau Cursor, Codex atau ejen think4ever.</li>
<li><strong>Bawa kod kembali</strong> ke think4ever dan jalankan Gap Analysis berbanding reka bentuk.</li>
<li><strong>Cipta senarai tugas</strong> daripada dapatan.</li>
<li><strong>Serahkan tugas kepada Claude Code</strong> untuk dibaiki, kemudian bawa kod yang telah dibaiki kembali.</li>
<li><strong>Semak semula</strong> dan ulang sehingga bahagian yang penting berwarna hijau.</li>
</ol>
<p class="mt-4">Ejen pengekodan melakukan kerja. Reka bentuk menentukan bila ia selesai.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Dalam amalan: projek sebenar melalui kitaran</h2>
<p>Skrin di bawah datang daripada projek pelanggan sebenar, ERP pembuatan yang direka dalam think4ever dan dikodkan oleh Claude Code melalui MCP, melalui kitaran ini. Butiran pengenalan dikaburkan.</p>
<div class="overflow-x-auto my-8">
<table class="w-full text-sm text-left border border-gray-200 rounded-lg shadow-sm">
<thead class="bg-[#eaf1ff] text-[#1b30a7]"><tr><th class="py-3 px-4 font-bold border-b border-gray-200">Fasa</th><th class="py-3 px-4 font-bold border-b border-gray-200">Analisis pertama</th><th class="py-3 px-4 font-bold border-b border-gray-200">Selepas menutup jurang</th></tr></thead>
<tbody class="text-gray-900 text-[13px] md:text-sm">
<tr class="border-b border-gray-200 bg-white"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fasa 2</td><td class="py-3 px-4">72%</td><td class="py-3 px-4">94% sehari kemudian</td></tr>
<tr class="border-b border-gray-200 bg-gray-50/50"><td class="py-3 px-4 font-bold text-[#1b30a7] whitespace-nowrap md:whitespace-normal">Fasa 3</td><td class="py-3 px-4">8%</td><td class="py-3 px-4">87%, kemudian 95% dua hari kemudian</td></tr>
</tbody>
</table>
</div>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-1.jpg" alt="Gap Analysis dalam think4ever: setiap analisis disimpan mengikut tarikh dan fasa, dengan skor bagi setiap bahagian reka bentuk." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Setiap analisis disimpan mengikut tarikh dan fasa: Fasa 3 meningkat daripada 8% kepada 87% kepada 95%, dan Fasa 2 daripada 72% kepada 94%.</figcaption>
</figure>
<p class="mt-4">Pada 95%, setiap satu daripada 90 item dalam fasa itu telah dibina. Namun analisis masih menemui apa yang paling penting: peraturan perniagaan. Mengesahkan pelan potongan tidak mengunci pelan itu seperti yang direka, dan peraturan “tiada percampuran warna dalam satu lapisan” tidak mempunyai laluan penolakan dalam kod. Inilah jurang yang lulus demo dan gagal dalam pengeluaran, dan rasa “siap” ejen sendiri tidak menandakannya.</p>
<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-2.jpg" alt="Keputusan Gap Analysis 95%: 90 item disemak, dengan jurang peraturan yang tinggal dinyatakan dalam ringkasan." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Analisis 95%: 90 item disemak terhadap lebih 1,100 fail, dengan jurang peraturan yang tinggal dinyatakan dalam ringkasan.</figcaption>
</figure>
<p class="mt-4">65 perkara terbuka yang tinggal menjadi 65 tugas dengan 53 sub-tugas, tanpa menjalankan ejen atau menggunakan kredit. Tugas diserahkan kepada Claude Code untuk dibaiki, kod kembali, dan Gap Analysis menyemaknya semula.</p>
<figure class="my-8">
<div class="w-full md:max-w-md mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/blog/the-silent-failure-of-agentic-coding/the-silent-failure-of-agentic-coding-3.jpg" alt="Dialog Create tasks from the findings, menukar 65 perkara terbuka menjadi 65 tugas dengan 53 sub-tugas." class="w-full h-auto" />
</div>
<figcaption class="mt-4 text-center text-sm italic text-gray-500">Create tasks from the findings: setiap jurang menjadi tugas untuk pasukan atau ejen pengekodan.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Pengajaran</h2>
<p>Jangan minta ejen pengekodan menilai sama ada ia membina apa yang Anda maksudkan. Berikan ia reka bentuk, kemudian ukur kod berbanding reka bentuk itu, setiap kali.</p>
<p class="mt-4">Ejen pengekodan pantas dan berkebolehan, dan reka bentuk melalui MCP menjadikan mereka jauh lebih baik. Tetapi walaupun dengan konteks penuh, mereka tidak menghasilkan aplikasi yang dimaksudkan dengan boleh dipercayai. Reka bentuk menentukan maksud “siap”. Gap Analysis mengukurnya, menukar jurang menjadi tugas, dan menutup gelung sehingga kod mematuhi reka bentuk.</p>
<p class="mt-4">Cuba think4ever Gap Analysis pada projek Anda sendiri: <a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">think4ever.com/docs/gap_analysis/</a></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Ketahui lebih lanjut</h2>
<ul class="list-disc pl-6 space-y-2">
<li><a href="https://think4ever.com/docs/gap_analysis/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Dokumentasi Gap Analysis</a>: cara menjalankan analisis, membaca hasil dan menutup jurang</li>
<li><a href="/ms/tutorials/how-to-design-in-think/" class="text-[#1b30a7] hover:underline font-medium">Tutorial: Reka bentuk dalam Think, Kod dalam Claude</a>: sambungkan Claude Code ke reka bentuk think4ever Anda melalui MCP</li>
<li><a href="https://think4ever.com/docs/mcp_claude_code/" target="_blank" rel="noopener noreferrer" class="text-[#1b30a7] hover:underline font-medium">Think MCP dengan Claude Code</a>: persediaan dan alat</li>
<li><a href="/ms/blog/white-paper-think-design-redefining-the-ai-coding-harness-for-enterprise-software-development/" class="text-[#1b30a7] hover:underline font-medium">Kertas putih: Think Design, Mentakrif Semula Harness Pengekodan AI</a>: mengapa reka bentuk ialah harness</li>
<li><a href="/ms/blog/architecture-first-agentic-development-with-think4ever/" class="text-[#1b30a7] hover:underline font-medium">Pembangunan agentik mengutamakan seni bina dengan think4ever</a></li>
<li><a href="/ms/tutorials/design-artifacts-guide/" class="text-[#1b30a7] hover:underline font-medium">Gunakan Blueprint dalam Kerja Sebenar</a>: menggunakan artifak reka bentuk think4ever sepanjang SDLC</li>
</ul>
</section>
</div>
