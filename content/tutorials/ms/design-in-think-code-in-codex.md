---
title: "Cara: Reka bentuk dalam Think, Kod dalam Codex"
date: '2026-10-15'
description: "Ketahui cara menyambungkan OpenAI Codex ke Think4Ever melalui MCP dan membina projek Anda."
category: "Pembangunan"
readTime: "5 min bacaan"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Gambaran Keseluruhan</h2>
<p>Anda mereka bentuk aplikasi dalam Think4Ever, daripada hasrat perniagaan hingga blueprint yang diluluskan dan skrin UI. Kemudian OpenAI Codex membinanya pada komputer Anda, membaca reka bentuk daripada Think4Ever melalui MCP. Think4Ever kekal sebagai sumber kebenaran reka bentuk manakala Codex menulis dan menguji kod, menggunakan langganan OpenAI Anda sendiri.</p>

<p class="mt-4">Panduan ini mengikuti contoh sebenar, <strong>AppointFlow</strong>: sistem tempahan temu janji yang menghubungkan pelanggan dengan penyedia perkhidmatan, dengan papan pemuka berasingan untuk pelanggan, penyedia dan pentadbir. Ia merangkumi:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Mereka bentuk aplikasi daripada hasrat dan meluluskan blueprint</li>
<li>Memilih tema dan menjana skrin UI</li>
<li>Menyambungkan Codex ke Think4Ever</li>
<li>Menyerahkan ringkasan pembinaan kepada Codex dan mengesahkan apa yang dibinanya</li>
</ul>

<p class="mt-4">Pendekatan yang sama berfungsi dengan Claude Code. Lihat <a href="/ms/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Cara: Reka bentuk dalam Think, Kod dalam Claude</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Sebelum Anda bermula</h2>
<p>Anda memerlukan:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Akaun Think4Ever</li>
<li>Codex dipasang dan dilog masuk dengan akaun OpenAI Anda</li>
<li>Node.js, supaya Codex boleh menjalankan jambatan npx yang menyambungkannya ke Think4Ever</li>
<li>Folder kosong pada komputer Anda untuk aplikasi</li>
</ul>

<p class="mt-4">Jauhkan token akses daripada tangkapan skrin dan kawalan sumber.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 1: Reka bentuk aplikasi dalam Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pilih Design from intent.</strong> Cipta projek dan pilih <strong>Design from intent &rarr; Design a system</strong>. Laluan ini menukar hasil perniagaan menjadi reka bentuk sistem yang boleh disemak sebelum sebarang kod ditulis.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-1.jpg" alt="Pilih Design from intent dalam Think4Ever" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Huraikan objektif perniagaan.</strong> Nyatakan apa yang patut dicapai aplikasi: pengguna, aliran kerja utama, kekangan perniagaan, tindanan teknologi pilihan, integrasi dan rupa kejayaan. Lampirkan spesifikasi atau mockup jika penting. Kemudian klik <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-2.jpg" alt="Huraikan objektif perniagaan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Selesaikan keputusan pertama.</strong> Think4Ever menandakan konflik dan pilihan terbuka dalam huraian Anda, seperti ketidakpadanan tindanan, ORM, model pembayaran dan saluran pemberitahuan. Pilih pilihan yang dimaksudkan bagi setiap satu supaya reka bentuk tidak bergantung pada andaian tersembunyi, kemudian klik <strong>Submit</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-3.jpg" alt="Selesaikan keputusan pertama" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Lalui pusingan Requirements Analysis.</strong> Setiap pusingan bertanya soalan yang lebih khusus, contohnya cara slot tempahan dijana, cara deposit berfungsi, atau sama ada pelanggan boleh menempah sebagai tetamu. Pilih pilihan yang sepadan, tambah jawapan sendiri dengan <strong>Add new item</strong>, atau tandakan <strong>Let AI decide</strong> hanya apabila pilihan itu benar-benar tidak penting. Klik <strong>Submit Answers</strong> selepas setiap pusingan.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-4.jpg" alt="Requirements Analysis Pusingan 1" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-5.jpg" alt="Requirements Analysis Pusingan 2" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="5">
<li><strong>Luluskan blueprint.</strong> Semak matlamat, peranan, peraturan, aliran kerja dan keputusan teknikal yang telah dihimpunkan. Betulkan apa-apa yang tidak lengkap atau bercanggah, kemudian klik <strong>Approve &amp; Build</strong>. Ini ialah serah terima daripada definisi produk kepada reka bentuk yang dijana.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-6.jpg" alt="Luluskan blueprint" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="6">
<li><strong>Pilih tema.</strong> Pilih tema visual yang sesuai dengan produk. Klik <strong>Full Demo</strong> untuk meneroka tema, kemudian <strong>Select Theme</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-7.jpg" alt="Pilih tema" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="7">
<li><strong>Jana UI.</strong> Mulakan pembinaan UI dan tunggu sehingga selesai. Skrin muncul apabila siap. AppointFlow mendapat 21 skrin yang merangkumi aliran pelanggan, penyedia dan pentadbir.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-8.jpg" alt="Jana skrin UI" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="8">
<li><strong>Semak skrin.</strong> Buka <strong>UI Designs</strong> dan semak galeri serta mockup interaktif <strong>Preview Designs</strong> merentas semua aliran utama. Betulkan skrin atau keputusan produk yang tertinggal dalam Think4Ever sebelum Anda mula mengekod.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-9.jpg" alt="Semak skrin UI" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 2: Sambungkan Codex ke Think4Ever</h2>

<p>Anda menyambung sekali sahaja. Selepas itu, setiap sesi Codex pada komputer Anda boleh membaca reka bentuk Think4Ever Anda.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dalam projek Think4Ever Anda, buka <strong>MCP &amp; Tools &rarr; Codex</strong>.</li>
<li>Klik <strong>Create token</strong> dan salin dengan segera. Ia hanya dipaparkan sekali. Urus atau batalkan token kemudian di bawah <strong>API &rarr; Access Tokens</strong>.</li>
<li>Salin blok konfigurasi yang dijana ke dalam fail konfigurasi Codex Anda, <code>~/.codex/config.toml</code>. Codex mencapai pelayan HTTP Think4Ever melalui jambatan mcp-remote. Blok itu kelihatan seperti ini, dengan alamat pelayan dan token Anda sendiri:</li>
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
<li>Simpan fail dan mulakan semula Codex. Alat Think4Ever dimuatkan dalam sesi baharu.</li>
<li>Semak sambungan: minta Codex menyenaraikan alat think4ever-nya, atau menyebut projek aktif Anda.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-10.jpg" alt="MCP and Tools — panel Codex dalam Think4Ever" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jangan sekali-kali komit token ke repositori Anda.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 3: Berikan ringkasan pembinaan kepada Codex</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pilih Build with Codex.</strong> Dalam UI Designs, klik <strong>Build UI</strong>. Dalam <strong>How do you want to build it?</strong>, pilih <strong>Codex</strong>. Codex membina pada komputer Anda dengan langganan OpenAI Anda, jadi tiada kredit Think4Ever digunakan.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-11.jpg" alt="Pilih Build with Codex dalam UI Designs" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li><strong>Salin ringkasan.</strong> Panel Codex merumuskan sambungan sekali sahaja (dengan pautan ke <strong>Open the connection guide</strong>) dan menunjukkan ringkasan pembinaan khusus projek. Klik <strong>Copy the brief</strong>. Ringkasan itu menamakan projek dan konsep Anda, dan memberitahu Codex supaya memuatkan konsep aktif, keperluan teknikal, setiap blok konsep dan setiap reka bentuk UI sebelum menulis kod. Salin semula setiap kali Anda menukar projek atau membina semula konsep.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-12.jpg" alt="Salin ringkasan pembinaan daripada panel Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Buka folder projek kosong.</strong> Dalam Codex, cipta atau pilih folder kosong dan bukanya sebagai akar projek. Codex menulis aplikasi dan arahan projeknya di sana.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-13.jpg" alt="Buka folder projek kosong dalam Codex" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="4">
<li><strong>Tampal ringkasan dan hantar.</strong> Mulakan tugasan baharu, tampal keseluruhan ringkasan dan hantar. Biarkan Codex memuatkan reka bentuk daripada Think4Ever sebelum ia mencipta sebarang fail. Ringkasan itu juga memberitahu Codex supaya bertanya dan bukannya meneka apabila spesifikasi tidak jelas, dan menyemak kodnya berdasarkan senarai semak pengukuhan Think4Ever sebelum menyatakan pembinaan selesai.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/design-in-think-code-in-codex/design-in-think-code-in-codex-14.jpg" alt="Tampal ringkasan dan hantar kepada Codex" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Langkah 4: Bina dan sahkan aplikasi</h2>

<p>Codex membina perancah aplikasi, memasang kebergantungan, menjalankan semakannya dan membandingkan hasil dengan reka bentuk Think4Ever. Luluskan setiap arahan hanya apabila ia sesuai dengan projek dan persekitaran Anda.</p>

<p class="mt-4">Apabila selesai, semak bahawa:</p>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li>Tindanan teknologi sepadan dengan keperluan teknikal Think4Ever</li>
<li>Setiap skrin penting dalam Think4Ever mempunyai laluan atau keadaan aplikasi</li>
<li>Peranan, kebenaran, pengesahan, keadaan ralat dan peraturan perniagaan dikuatkuasakan dalam kod</li>
<li>Reka letak, borang, navigasi dan tingkah laku responsif sepadan dengan reka bentuk UI</li>
<li>Ujian dan binaan pengeluaran lulus, dan aplikasi bermula daripada checkout yang bersih</li>
</ul>

<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3">Gesaan susulan yang berguna</h3>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><em>"Bandingkan aplikasi semasa dengan setiap reka bentuk UI Think dan senaraikan perbezaan yang tinggal sebelum mengubah kod."</em></li>
<li><em>"Jalankan ujian dan binaan pengeluaran, betulkan kegagalan, kemudian rumuskan arahan dan hasilnya."</em></li>
<li><em>"Muat semula takrifan peranan Think dan semak setiap laluan untuk kuat kuasa kebenaran yang tertinggal."</em></li>
</ul>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Penyelesaian masalah</h2>

<p class="mt-4"><strong>Codex tidak melihat alat Think4Ever.</strong> Mulakan semula Codex selepas menukar <code>config.toml</code>. Jika jambatan tidak bermula, semak bahawa Node.js dan npx dipasang.</p>

<p class="mt-4"><strong>Ralat pengesahan.</strong> Cipta token baharu dalam Think4Ever, gantikan yang lama dalam <code>config.toml</code>, dan mulakan semula Codex. Batalkan mana-mana token yang terdedah.</p>

<p class="mt-4"><strong>Codex membuka reka bentuk yang salah.</strong> Salin ringkasan pembinaan yang baharu dan semak ID projek dan konsepnya.</p>

<p class="mt-4"><strong>Aplikasi menyimpang daripada reka bentuk.</strong> Minta Codex memuatkan semula skrin Think4Ever dan peraturan perniagaan yang berkaitan sebelum ia menyunting kod lagi.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Rujukan</h2>
<ul class="list-disc pl-5 space-y-2 mt-4">
<li><a href="/ms/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Cara: Reka bentuk dalam Think, Kod dalam Claude</a>, aliran kerja yang sama dengan Claude Code</li>
<li><a href="https://learn.chatgpt.com/docs/extend/mcp" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Dokumentasi MCP OpenAI Codex</a></li>
</ul>
</section>

</div>
