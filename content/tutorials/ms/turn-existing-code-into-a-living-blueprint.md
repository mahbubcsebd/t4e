---
title: "Cara: Ubah Kod Sedia Ada menjadi Blueprint Hidup"
date: '2026-10-10'
description: "Ketahui cara Think4Ever menganalisis repositori sedia ada Anda dan mencipta set lengkap artifak reka bentuk yang sentiasa dikemas kini bersama kod."
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Gambaran Keseluruhan</h2>
<p>Pembangun menulis kod lebih pantas berbanding sebelum ini dengan pembantu AI, sering kali dengan mengorbankan konteks seni bina dan peraturan perniagaan. Semakan kod dan pengujian manual mengesan beberapa isu, tetapi ia bergantung pada dokumen reka bentuk yang dikemas kini secara manual oleh seseorang. Think4Ever menganalisis repositori sedia ada Anda dan mencipta <strong>Blueprint Hidup</strong>: set lengkap artifak reka bentuk yang sentiasa dikemas kini bersama kod.</p>

<p class="mt-4">Daripada kod Anda, Think4Ever membina:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Spesifikasi keperluan</strong></li>
<li><strong>Seni bina fungsian:</strong> setiap skrin dan aliran, hujung ke hujung</li>
<li><strong>Seni bina teknikal aplikasi:</strong> UI bahagian hadapan, API bahagian belakang dan model data, setiap blok dipetakan ke failnya</li>
<li><strong>Peta konsep:</strong> peta sistem bagi skrin dan blok binaan, dengan ringkasan dalam bahasa mudah</li>
<li><strong>Aliran perniagaan</strong> dan <strong>peraturan perniagaan</strong></li>
<li><strong>Reka bentuk UI</strong> dan <strong>objek data</strong></li>
<li><strong>Peranan &amp; kebenaran</strong>, serta peta integrasi, titik akhir API, acara keadaan dan kitaran hayat, tugas, persekitaran dan konfigurasi</li>
</ul>

<p class="mt-4">Gunakannya untuk memasukkan pembangun baharu, menyemak sistem sebelum mengubahnya, atau membawa aplikasi sedia ada ke dalam Think4Ever supaya kerja baharu kekal setia kepada reka bentuk.</p>

<p class="mt-4">Panduan ini mengikuti sampel awam <a href="https://github.com/OpenAPITools/openapi-petstore" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">OpenAPI Petstore</a>, API Spring Boot untuk haiwan peliharaan, pesanan dan pengguna. Menganalisis kod sedia ada ialah salah satu daripada dua titik permulaan. Satu lagi ialah mereka bentuk daripada hasrat, yang dibincangkan dalam <a href="/ms/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cara: Bina Aplikasi daripada Hasrat</a>. Kedua-duanya membawa kepada Blueprint Hidup yang sama.</p>

<p class="mt-4"><strong>Tonton dahulu:</strong> lihat keseluruhan aliran dalam <a href="https://www.youtube.com/watch?v=FY68DuwOf4Q" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">video Kod &rarr; Reka bentuk</a> dua minit, juga terdapat di halaman utama <a href="/ms/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 1: Bawa masuk kod Anda</h2>
<ol class="list-decimal pl-6 space-y-4">
<li><strong>Pilih Analyze existing code.</strong> Apabila Anda memulakan projek, Think4Ever bertanya <em>"What do you need to understand or change?"</em> Pilih <strong>Analyze existing code &rarr; Analyze a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-1.jpg" alt="What do you need to understand or change?" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 space-y-4 mt-4" start="2">
<li><strong>Halakan Think4Ever ke repositori.</strong> Panduan ini mengimport daripada URL GitHub awam. Masukkan <strong>Repository URL</strong>, contohnya <code>https://github.com/OpenAPITools/openapi-petstore.git</code>, dan <strong>Branch</strong>, contohnya <code>main</code>.</li>
<li><strong>Klik Import.</strong> Think4Ever memuat turun gambar syot repositori ke dalam folder projek Anda dan mula memetakan sistem.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-2.jpg" alt="Import daripada URL GitHub awam" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 2: Biarkan Think4Ever menganalisis kod</h2>
<p>Think4Ever membaca pangkalan kod fail demi fail dan membina konsep, aliran perniagaan, objek data dan kebenaran sambil berjalan. Bar di bahagian atas menunjukkan kemajuan, contohnya <strong>0/26 files</strong>. Biarkan halaman terbuka: konsep disegerakkan secara automatik apabila analisis selesai.</p>

<p class="mt-4">Semasa ia bekerja, <strong>Project Structure Map</strong> terisi. Kod berkaitan dikumpulkan ke dalam domain, seperti Pet Inventory Management, Order Management dan User Account Management. Setiap penemuan ditulis dalam bahasa mudah, ditag mengikut domain, peranan dan teknologi, serta dipautkan kepada fail sumber asalnya.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-3.jpg" alt="Project Structure Map" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Apabila analisis selesai, Anda mempunyai Application Blueprint penuh untuk pangkalan kod. Langkah seterusnya menunjukkan cara meneroka.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 3: Terokai blueprint</h2>
<p>Blueprint disusun dalam tab di bahagian atas projek: <strong>Requirements</strong>, <strong>Functional Architecture</strong>, <strong>Concept</strong>, <strong>Business Flows</strong>, <strong>Roles &amp; Permissions</strong>, <strong>Business Rules</strong>, <strong>UI Designs</strong> dan banyak lagi. Bagi Petstore, Think4Ever menemui 10 skrin, 10 aliran perniagaan, 11 peraturan perniagaan, 6 objek data dan 4 peranan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Skrin dan blok binaan</h3>
<p>Tab <strong>Concept</strong> ialah peta sistem bagi setiap modul kod dan cara blok berkaitan. Mulakan dengan paparan penuh untuk gambaran sekilas, kemudian zum ke mana-mana nod untuk meneliti lebih lanjut. Gunakannya untuk memahami reka bentuk secara keseluruhan, menyemak bahawa ia lengkap dari segi fungsi, dan memetakan kebergantungan.</p>

<p class="mt-4">Setiap skrin dan blok menunjukkan medan, butang dan pautan yang dikandunginya. Petstore menghasilkan empat modul: API Portal &amp; Auth, Pet Management, Store &amp; Orders, dan User Management. Perjalanan pelanggan turut ditunjukkan: beri kebenaran, semak imbas, lihat haiwan peliharaan, buat pesanan, dan uruskannya.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-4.jpg" alt="Peta sistem tab Concept" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Buka mana-mana blok untuk membaca <strong>Summary</strong>-nya: apa yang boleh Anda lakukan pada skrin, di mana ia terletak dalam aplikasi, siapa yang menggunakannya, dan perkara yang perlu diketahui. Anda boleh menyalin ringkasan atau membinanya semula.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-5.jpg" alt="Modal Summary" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Seni bina fungsian dan teknikal</h3>
<p>Tab <strong>Functional Architecture</strong> memetakan konsep aplikasi yang lengkap: semua skrin dan aliran, hujung ke hujung. Anda tidak lagi perlu membaca kod untuk memahami apa yang dilakukan aplikasi.</p>

<p class="mt-4"><strong>Seni bina teknikal aplikasi</strong> merangkumi keseluruhan tindanan: UI bahagian hadapan, API bahagian belakang dan model data. Komponen dikumpulkan mengikut lapisan, contohnya klien, pelayan web/API, perkhidmatan aplikasi, stor data, keselamatan &amp; kebenaran, dan CI/CD &amp; penempatan. Setiap blok menyenaraikan teknologinya dan memaut kepada fail, skrip dan modul konfigurasi tertentu di sebaliknya. Klik satu kumpulan untuk melihat runtime, komponen, fail sumber dan hubungannya.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-6.jpg" alt="Seni bina teknikal" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Aliran perniagaan</h3>
<p>Tab <strong>Business Flows</strong> memetakan setiap proses daripada pencetus hingga hasil, termasuk laluan kejayaan dan kegagalan serta data yang disentuh setiap langkah. Klik satu aliran untuk melihat huraian, pencetus, pelakon dan langkah bernombor. Contohnya, Pet Search &amp; Discovery: sahkan nilai status, kueri repositori, kemudian pulangkan senarai haiwan peliharaan atau ralat 400.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-7.jpg" alt="Business Flows" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Gunakan aliran untuk menyemak dan melengkapkan interaksi UX, perubahan keadaan dan logik perniagaan, supaya reka bentuk lengkap.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Peraturan perniagaan</h3>
<p>Tab <strong>Business Rules</strong> menyenaraikan peraturan yang tersembunyi dalam kod, dalam bahasa mudah dan sebagai ungkapan ringkas. Setiap peraturan menunjukkan jenisnya (kekangan, pengesahan atau automasi), tahap keterukannya, fasa pelan hala tuju yang dimilikinya, objek dan aliran yang disentuhnya, dan apa yang berlaku <strong>on violation</strong>. Contohnya: "Username is the unique business key", yang ditolak dengan ralat 400 jika nama pengguna sudah wujud.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-8.jpg" alt="Business Rules" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Apabila aplikasi, keperluan perniagaan atau pematuhan berubah, tambahkan peraturan baharu di sini, supaya blueprint terus merekodkan sebab kod berkelakuan sedemikian.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Objek data</h3>
<p>Paparan <strong>Data Objects</strong> menunjukkan medan, jenis dan kunci setiap entiti, serta cara entiti berkaitan, seperti haiwan peliharaan yang tergolong dalam satu kategori, atau banyak pesanan bagi setiap haiwan peliharaan.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-9.jpg" alt="Data Objects" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 4: Ubah sistem dengan yakin</h2>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Perhalusi reka bentuk</h3>
<p>Blueprint boleh disunting. Dalam tab <strong>Concept</strong>, buka satu blok dan klik edit untuk menukar:</p>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li>nama dan huraiannya</li>
<li><strong>fasa pelan hala tuju</strong> yang dimilikinya, contohnya Phase 2: Security &amp; Authorization</li>
<li><strong>item</strong>nya: medan, butang dan kotak semak pada skrin. Gunakan <strong>Add New Item</strong> atau <strong>Remove</strong>.</li>
<li><strong>sambungan</strong>nya ke skrin lain, dengan tindakan yang memautkannya. Gunakan <strong>Add New Connection</strong> atau <strong>Remove</strong>.</li>
</ul>

<p class="mt-4">Kemudian klik <strong>Save</strong>. Anda juga boleh meminta ThinkBrain dalam sembang untuk membuat perubahan bagi pihak Anda.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-10.jpg" alt="Modal Edit Block" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pastikan setiap perubahan setia kepada hasrat</h3>
<p>Rancang perubahan berdasarkan blueprint sebelum Anda menyentuh kod. Bandingkan pelaksanaan yang dicadangkan dengan peraturan perniagaan yang diluluskan, dan gunakan aliran, objek data dan seni bina untuk melihat apa lagi yang terjejas oleh sesuatu perubahan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Bina dengan alat yang sudah Anda gunakan</h3>
<p><strong>Think MCP Server</strong> menyediakan blueprint yang telah disemak kepada alat pengekodan Anda melalui Model Context Protocol, termasuk Claude Code, Codex, Cursor, VS Code, Gemini CLI, Devin dan Windsurf. Alat atau model mana pun yang menulis kod, ia bekerja daripada reka bentuk yang sama. Untuk persediaan penuh dengan Claude Code, lihat <a href="/ms/tutorials/how-to-design-in-think/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cara: Reka bentuk dalam Think, Kod dalam Claude</a>. Untuk meminta ejen Think4Ever membina atau memperluas aplikasi sebaliknya, ikuti Langkah 4 dalam <a href="/ms/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cara: Bina Aplikasi daripada Hasrat</a>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/turn-existing-code-into-a-living-blueprint/turn-existing-code-into-a-living-blueprint-11.jpg" alt="Think MCP Server" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Kejelasan, koheren dan kawalan</h3>
<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Kejelasan</strong> tentang cara keseluruhan sistem berfungsi, untuk setiap peranan</li>
<li><strong>Koheren</strong> terhadap kesan setiap perubahan, disemak berdasarkan peraturan perniagaan yang diluluskan</li>
<li><strong>Kawalan</strong> kerja merentas alat pengekodan, model dan persekitaran Anda</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Petua dan Soalan Lazim</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Biarkan halaman terbuka semasa analisis.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Konsep disegerakkan secara automatik apabila analisis selesai.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mulakan dengan ringkasan.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Untuk memasukkan seseorang, minta mereka membaca ringkasan skrin dan aliran perniagaan dahulu, kemudian seni bina. Ia jauh lebih pantas daripada membaca kod.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Semak peraturan perniagaan.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Peraturan yang ditemui Think4Ever sering kali logik yang tiada siapa catatkan. Semaknya bersama pemilik perniagaan dan betulkan apa-apa yang tidak sepadan dengan hasrat.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah Think4Ever mengubah repositori saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Import mengambil gambar syot repositori ke dalam folder projek Think4Ever Anda. Repositori sumber itu sendiri tidak diubah.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bagaimana jika kod berubah kemudian?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Minta Think4Ever untuk imbasan baharu pada kod. Ia mengemas kini struktur dan konsep supaya blueprint sepadan semula dengan kod.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bolehkah saya bermula daripada idea sebaliknya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ya. Pilih <strong>Design from intent</strong>. Lihat <a href="/ms/tutorials/build-an-application-from-intent-in-think4ever/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cara: Bina Aplikasi daripada Hasrat</a>.</p>
</div>
</details>
</div>

<p class="mt-8 text-gray-600">Bersedia untuk mencuba? Cipta Blueprint Hidup pertama Anda secara percuma di <a href="/ms/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-medium">think4ever.com</a> dan pilih <strong>Analyze existing code</strong>.</p>
</section>
