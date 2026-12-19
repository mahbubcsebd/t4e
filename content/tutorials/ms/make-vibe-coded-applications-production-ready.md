---
title: "Cara: Menjadikan Aplikasi Vibe-Coded Sedia untuk Pengeluaran"
date: '2026-10-15'
seoTitle: "Aplikasi Vibe-Coded Sedia untuk Pengeluaran: Senarai Semak"
description: "Audit aplikasi buatan AI untuk keselamatan, konfigurasi, kebolehpercayaan, data dan penempatan, dan betulkan apa yang tiada sebelum pelancaran."
category: "Pembangunan"
readTime: "6 min bacaan"
hideThumbnail: true
---

<div class="space-y-8 text-gray-600">

<section>
<p class="mb-6"><a href="#step-by-step" class="text-blue-600 hover:underline font-medium">Sudah tahu sebabnya? Langkau ke arahan langkah demi langkah &rarr;</a></p>

<h2 class="text-2xl font-bold text-gray-900 mb-4">Mengapa aplikasi vibe-coded belum sedia untuk perusahaan</h2>

<p>Pembina aplikasi AI seperti Lovable dan Emergent boleh menukar idea menjadi aplikasi yang berfungsi dalam beberapa jam. Kelajuan itu datang daripada membina <strong>laluan gembira</strong>: aliran di mana setiap pengguna berkelakuan baik, setiap perkhidmatan menjawab dan trafik kekal rendah. Aplikasi perusahaan mesti bertahan daripada penyalahgunaan, kebergantungan yang gagal dan lonjakan trafik, serta kekal boleh diselenggara oleh jurutera yang mewarisinya.</p>

<p class="mt-4">Untuk mendapatkan demo berfungsi dengan pantas, aplikasi vibe-coded sering mengambil jalan pintas yang tidak sesuai dalam sistem perusahaan:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Bahagian hadapan berhubung terus dengan pangkalan data.</strong> Pelayar membaca dan menulis data secara terus, dilindungi hanya oleh peraturan peringkat baris pangkalan data. Tiada lapisan pelayan untuk menguatkuasakan logik perniagaan, menyemak kebenaran atau mengesahkan input.</li>
<li><strong>Kepercayaan terletak dalam pelayar.</strong> Identiti, peranan atau harga dibekalkan oleh klien, jadi pengguna boleh mengubahnya.</li>
<li><strong>Rahsia dan tetapan dikodkan keras.</strong> Kunci API terletak dalam kod, dan konfigurasi tidak diasingkan mengikut persekitaran.</li>
<li><strong>Kegagalan tidak dikendalikan.</strong> Tiada percubaan semula, sandaran atau ralat mesra, dan jejak tindanan bocor kepada pengguna.</li>
<li><strong>Tiada sesiapa dapat melihat apa yang berlaku.</strong> Tiada log berstruktur, penjejakan ralat atau metrik.</li>
<li><strong>Ia dibina untuk seorang pengguna.</strong> Keadaan dalam memori rosak apabila aplikasi berjalan pada lebih daripada satu pelayan, dan senarai tidak dipaginasi.</li>
<li><strong>Tiada laluan ke pengeluaran.</strong> Tiada migrasi pangkalan data berversi, saluran paip CI, sandaran, ujian atau buku panduan operasi.</li>
</ul>

<p class="mt-4">Imbasan pra-terbit pembina sendiri membantu, tetapi ia hanya menyemak tetapan keselamatan satu platform. Ia tidak merangkumi keperluan perusahaan yang lebih luas: konfigurasi, kebolehpercayaan, data, kebolehperhatian, prestasi, penempatan, pengujian dan privasi.</p>

<p class="mt-4"><strong>Think4Ever Production Hardening</strong> menutup jurang itu. Ia mengaudit mana-mana pangkalan kod, sama ada daripada Lovable, Emergent, ejen pengekodan atau pasukan tradisional, berdasarkan senarai semak kesediaan pengeluaran. Anda mendapat skor, bukti yang dipetik bagi setiap penemuan, dan pembetulan yang Anda luluskan sebelum apa-apa berubah.</p>

<p class="mt-4">Bacaan lanjut: <a href="/ms/blog/from-prototype-to-production-think4ever-hardening/" class="text-blue-600 hover:underline">Daripada prototaip ke pengeluaran</a> dan <a href="/docs/production_hardening/" class="text-blue-600 hover:underline">dokumentasi Production Hardening</a>.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Apa yang disemak oleh Production Hardening</h2>

<p>Semakan merangkumi sembilan tonggak. Setiap satu mempunyai ejen penyemaknya sendiri dan satu set semakan.</p>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Tonggak</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Semakan</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Jurang lazim dalam aplikasi vibe-coded</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Keselamatan</td>
<td class="p-3 border border-gray-200">11</td>
<td class="p-3 border border-gray-200">Keselamatan peringkat baris yang longgar, tiada kebenaran sebelah pelayan, sesi yang lemah, rahsia terdedah, tiada pengehadan kadar atau pengepala keselamatan</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Data &amp; Pangkalan Data</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Tiada migrasi berversi, sambungan tanpa had, kekangan dan indeks yang tiada, tiada sandaran</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kebolehperhatian</td>
<td class="p-3 border border-gray-200">5</td>
<td class="p-3 border border-gray-200">Tiada pengelogan berstruktur, ID korelasi, penjejakan ralat atau metrik</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kebolehpercayaan &amp; Pengendalian Ralat</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Pengecualian tidak dikendalikan, jejak tindanan bocor, tiada sandaran apabila kebergantungan gagal</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Prestasi &amp; Kebolehskalaan</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Keadaan dalam memori yang rosak merentas instans, senarai tidak dipaginasi, kueri N+1, kerja perlahan dalam permintaan</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Binaan, Penempatan &amp; Operasi</td>
<td class="p-3 border border-gray-200">4</td>
<td class="p-3 border border-gray-200">Runtime tidak disematkan, tiada saluran paip CI, kontena berjalan sebagai root dengan rahsia tertanam, tiada buku panduan operasi</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Konfigurasi &amp; Persekitaran</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Parameter yang dikodkan keras, pemboleh ubah persekitaran yang tidak disahkan, hanyutan konfigurasi</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Ujian &amp; Kualiti</td>
<td class="p-3 border border-gray-200">3</td>
<td class="p-3 border border-gray-200">Liputan ujian automatik yang sedikit atau tiada</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Privasi &amp; Pematuhan</td>
<td class="p-3 border border-gray-200">2</td>
<td class="p-3 border border-gray-200">Data peribadi tidak diminimumkan atau disulitkan, tiada laluan pemadaman, tiada jejak audit untuk tindakan sensitif</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Setiap tonggak mempunyai senarai semaknya sendiri dengan ID, apa yang dikehendaki semakan dan keterukan lalai. Tonggak Keselamatan ialah yang terbesar:</p>

<figure class="my-8">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-1.jpg" alt="Senarai semak tonggak Keselamatan (SEC-01 hingga SEC-11)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Senarai semak bagi kesemua sembilan tonggak terdapat pada tab <strong>Full checklist</strong>.</p>

<p class="mt-4">Setiap semakan mendapat satu daripada empat keputusan, dengan alasannya serta fail dan julat baris yang menjadi asasnya:</p>

<ul class="list-disc pl-5 space-y-2 mt-4">
<li><strong>Passed:</strong> semakan dipenuhi.</li>
<li><strong>Warning:</strong> jurang separa, dengan keterukan.</li>
<li><strong>Failed:</strong> jurang yang jelas, dengan keterukan.</li>
<li><strong>Not applicable:</strong> semakan tidak terpakai pada tindanan Anda, contohnya keselamatan peringkat baris apabila tiada pangkalan data yang didedahkan kepada klien.</li>
</ul>

<p class="mt-6"><strong>Production Readiness Score</strong> ialah bahagian semakan terpakai yang lulus, dengan amaran dikira separuh, digredkan A hingga E:</p>

<div class="my-6 p-4 bg-gray-50 rounded-xl border border-gray-200 font-mono text-sm text-gray-800 overflow-x-auto whitespace-pre-wrap">
\text{score} = 100 \times \frac{\text{passed} + 0.5 \times
\text{warnings}}{\text{passed} + \text{warnings} + \text{failed}}
</div>

<p class="mt-4">Keterukan tidak mengubah skor. Ia menetapkan susunan pembetulan.</p>

<figure class="my-8 max-w-md mx-auto">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-2.jpg" alt="Skala penggredan kesediaan pengeluaran (A hingga E)" class="w-full h-auto" />
</div>
</figure>

<p class="mt-6"><strong>Contoh daripada blog:</strong> aplikasi pemesejan React yang dibina dengan Lovable, <strong>Natter</strong> (86 fail), disemak dalam masa kurang enam minit dan mendapat skor <strong>57, gred D</strong>. Penemuan paling mendesak ialah identiti pengguna dibekalkan sepenuhnya oleh pelayar, jadi mana-mana pengguna boleh menyamar sebagai pengguna lain. Oleh kerana aplikasi itu tiada pangkalan data, imbasan yang tertumpu pada keselamatan peringkat baris tidak akan menemui apa-apa.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-3.jpg" alt="Semakan Production Hardening bagi Natter" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8" id="step-by-step"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-6">Langkah demi langkah</h2>

<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 1: Mulakan projek pengukuhan</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pada skrin orientasi Think4Ever (<em>"What do you need to understand or change?"</em>), pilih <strong>Production hardening &rarr; Harden a project</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-4.jpg" alt="Pilih Production hardening pada skrin orientasi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>
<strong>Bawa masuk pangkalan kod dengan salah satu daripada tiga cara:</strong>
<ul class="list-disc pl-5 space-y-2 mt-2">
<li><strong>Upload a ZIP:</strong> gunakan projek tempatan tanpa menyambungkan akaun kawalan sumber</li>
<li><strong>Public GitHub URL:</strong> tampal pautan repositori awam dan pilih cabang</li>
<li><strong>Connect a repository:</strong> benarkan repositori GitHub, GitLab, Bitbucket, Git atau SVN dengan bukti kelayakan</li>
</ul>
<p class="mt-2">Untuk aplikasi Lovable atau Emergent, sambungkan repositori GitHub yang disegerakkannya, atau eksport kod sebagai ZIP.</p>
</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-5.jpg" alt="Bawa masuk pangkalan kod untuk diukuhkan" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 2: Biarkan Think4Ever memetakan sistem</h3>

<p>Think4Ever mengesan tindanan teknologi dan membina konsep projek: aliran perniagaan (dengan peranan, skrin dan data bagi setiap langkah), peranan dan kebenaran, serta objek data. Semakan digredkan berdasarkan peta ini, jadi semakan memahami apa yang sepatutnya dilakukan aplikasi, bukan sekadar rupa kod. Semakan menunggu sehingga peta siap.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-6.jpg" alt="Membina konsep daripada pangkalan kod Anda" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 3: Jalankan semakan</h3>

<p>Satu ejen penyemak bagi setiap tonggak menjalankan semakannya. Setiap ejen membaca ringkasan konsep, pepohon fail dan fail utama seperti manifes kebergantungan, Dockerfile, konfigurasi CI, README dan titik masuk, dan boleh meminta lebih banyak fail sumber. Kemajuan dikemas kini secara langsung, dan Anda boleh menutup tetingkap semasa ia berjalan.</p>

<p class="mt-4">Semakan ini ialah <strong>pembacaan statik kod sumber</strong>. Ia tidak membina, menjalankan atau menguji aplikasi Anda. Nilai dalam fail <code>.env</code> disembunyikan daripada penyemak, yang hanya melihat nama pemboleh ubah.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-7.jpg" alt="Menyemak pangkalan kod Anda untuk pengeluaran" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 4: Baca laporan</h3>

<p>Pengepala laporan menunjukkan skor dan gred, bilangan semakan dalam setiap status, ringkasan dalam bahasa mudah tentang isu paling mendesak, tindanan yang dikesan, bilangan fail yang diimbas dan model yang digunakan. Gunakan <strong>Report Filters</strong> untuk menunjukkan semakan yang gagal, amaran, lulus atau tidak terpakai. Setiap keputusan memetik fail dan baris yang menjadi asasnya.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-8.jpg" alt="Skor kesediaan pengeluaran dan ringkasan penemuan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Gunakan <strong>PDF</strong> untuk mengeksport laporan untuk pasukan atau juruaudit Anda. Larian lepas kekal dalam sejarah semakan.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-9.jpg" alt="Laporan semakan penuh dan Run again" class="w-full h-auto" />
</div>
</figure>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 5: Betulkan penemuan</h3>

<p>Klik <strong>Fix findings</strong> untuk membetulkan setiap semakan yang gagal serta amaran keterukan kritikal dan tinggi, sehingga 12 pada satu masa, atau <strong>Fix this check</strong> untuk satu penemuan. Kemudian pilih siapa yang melakukan kerja:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-10.jpg" alt="Klik Fix findings" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-11.jpg" alt="Pilih cara Anda mahu membetulkan penemuan" class="w-full h-auto" />
</div>
</figure>

<div class="overflow-x-auto my-6">
<table class="w-full text-left text-sm border-collapse border border-gray-200">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="p-3 font-semibold text-gray-900 border border-gray-200"></th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Ejen pembangun Think4Ever</th>
<th class="p-3 font-semibold text-gray-900 border border-gray-200">Ejen pengekodan Anda sendiri</th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Bagaimana</td>
<td class="p-3 border border-gray-200">Berjalan dalam mod DEV di dalam Think4Ever</td>
<td class="p-3 border border-gray-200">Salin permintaan pembetulan ke dalam Claude Code, Cursor atau Codex</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kawalan</td>
<td class="p-3 border border-gray-200">Menunjukkan pelan yang menyenaraikan setiap fail yang akan dicipta, diubah atau dipadam dan semakan mana yang dibetulkan oleh setiap perubahan. Tiada apa-apa berubah sehingga Anda mengklik <strong>Confirm &amp; Apply</strong></td>
<td class="p-3 border border-gray-200">Alat Anda menyunting salinan tempatan Anda di bawah peraturan kelulusannya sendiri</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Kos</td>
<td class="p-3 border border-gray-200">Menggunakan kredit Think4Ever</td>
<td class="p-3 border border-gray-200">Menggunakan langganan Anda sendiri, tiada kredit Think4Ever</td>
</tr>
<tr>
<td class="p-3 font-medium text-gray-900 border border-gray-200">Menyimpan hasil</td>
<td class="p-3 border border-gray-200">Menulis ke fail ruang kerja. Komit dan tolak daripada <strong>Version Control</strong></td>
<td class="p-3 border border-gray-200">Import semula kod yang telah dibetulkan ke dalam Think4Ever sebelum menjalankan semula semakan</td>
</tr>
</tbody>
</table>
</div>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/make-vibe-coded-applications-production-ready/make-vibe-coded-applications-production-ready-12.jpg" alt="Semak perubahan yang dirancang dan Confirm &amp; Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Permintaan pembetulan untuk alat luaran merangkumi penemuan, bukti, cadangan dan panggilan Think MCP yang mengambil keputusan penuh dan peraturan penggredan.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h3 class="text-xl font-bold text-gray-900 mb-4">Langkah 6: Jalankan semula sebelum setiap keluaran</h3>

<p>Klik <strong>Run again</strong> selepas setiap pusingan pembetulan dan sebelum setiap keluaran. Larian baharu menyemak pembetulan Anda dan mengesan regresi, seperti rahsia yang menyelinap kembali atau semakan kebenaran yang telah dibuang. Anda juga boleh memulakan larian daripada REST API (<code>POST /v1/projects/{id}/hardening/run</code>) atau melalui MCP, contohnya daripada saluran paip CI.</p>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Laluan disyorkan ke pengeluaran</h2>

<ol class="list-decimal pl-6 space-y-2 mt-4">
<li>Jalankan imbasan keselamatan pembina anda sendiri, contohnya semakan pra-terbit Lovable.</li>
<li>Ukuhkan aplikasi dengan Think4Ever merentas kesemua sembilan tonggak.</li>
<li>Jalankan semula semakan Think4Ever sebelum setiap keluaran.</li>
<li>Jalankan ujian penembusan sebelum keluaran utama.</li>
</ol>
</section>

<div class="h-px bg-gray-100 my-8"></div>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Soalan Lazim</h2>

<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah ini menggantikan imbasan terbina dalam pembina saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Teruskan menggunakannya. Production Hardening merangkumi kesemua sembilan tonggak, bukan sekadar keselamatan, dan berfungsi pada kod daripada mana-mana sumber.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah laporan ini pensijilan SOC 2?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Ia ialah bukti tentang apa yang disemak dan ditemui, yang membantu dalam semakan SOC 2 dan GDPR, tetapi ia bukan perakuan juruaudit bebas.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah ia menggantikan ujian penembusan?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Ia membaca kod sumber tanpa menjalankan aplikasi. Jalankan ujian penembusan sebelum keluaran utama.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apa yang berlaku kepada kod saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Semakan hanya membaca salinan yang diimport ke dalam ruang kerja Think4Ever Anda. Ia tidak pernah menyambung ke komputer atau repositori asal Anda. Penyemak melihat ringkasan, pepohon fail dan set fail yang terhad, dengan nilai <code>.env</code> disembunyikan. Fail melebihi 400 KB tidak pernah dibaca.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah saya perlu membetulkan segalanya di dalam Think4Ever?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Anda boleh menghantar penemuan ke Claude Code, Cursor atau Codex dan membetulkannya dalam persekitaran Anda sendiri tanpa menggunakan kredit Think4Ever. Lihat <a href="/ms/tutorials/how-to-design-in-think/" class="text-blue-600 hover:underline">Cara: Reka bentuk dalam Think, Kod dalam Claude</a> untuk menyambungkan alat Anda.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah skor akan meningkat selepas saya membetulkan perkara?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Jalankan semula semakan. Setiap larian disimpan dengan skor dan keputusannya sendiri, supaya Anda boleh menjejaki kemajuan dan mengesan regresi.</p>
</div>
</details>
</div>
</section>

</div>
