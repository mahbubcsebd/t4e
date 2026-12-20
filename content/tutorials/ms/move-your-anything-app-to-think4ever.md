---
title: "Cara: Pindahkan Aplikasi Anything Anda ke Think4Ever"
seoTitle: "Anything Ditutup: Pindahkan Aplikasi Anda ke Think4Ever"
date: "2026-12-10"
description: "Anything (dahulunya Create) akan ditutup. Bawa aplikasi Anything Anda ke Think4Ever: eksportnya, sambungkan pangkalan data Neon Postgres milik Anda, terbitkan dengan HTTPS, kemudian terus ubah dan ujinya di sini."
seoDescription: "Anything (dahulunya Create) akan ditutup. Eksport aplikasi Anda, sambungkan pangkalan data Neon Postgres sendiri, terbitkan dengan HTTPS dan teruskan."
author: 'Sunil'
category: "Migrasi"
readTime: "10 min bacaan"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Gambaran Keseluruhan</h2>

<p class="mt-4">Anda kini boleh membawa aplikasi yang Anda bina dengan Anything (anything.com) ke Think4Ever. Ia ialah aplikasi web dengan halaman, fungsi sendiri dan pangkalan data Postgres. <strong>Anda membawa eksport aplikasi Anda, memberi alamat pangkalan data milik Anda sendiri dan menekan Publish.</strong> Kira-kira seminit kemudian aplikasi itu dalam talian pada alamatnya sendiri, dengan halaman, fungsi dan rekodnya, dan selepas itu Anda mengubahnya di sini.</p>
<p class="mt-4">Panduan ini mengikuti satu contoh, laman web dana komuniti dengan projek, sumbangan dan sukarelawan.</p>
<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Apa yang Anda perlukan:</strong> eksport aplikasi Anda daripada Anything (satu fail ZIP), dan pangkalan data Postgres milik Anda di Neon. Yang percuma sudah mencukupi. Anything mematikan pengehosannya pada 4 Januari 2027 dan membuang apa yang tidak dieksport pada 4 Mac 2027.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Apa yang Think4Ever lakukan sendiri</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mengenali bahawa aplikasi dibuat dengan Anything, di mana pun eksport meletakkan failnya.</li>
<li>Membina halaman dan fungsi aplikasi dan menjalankannya bersama pada satu alamat, seperti cara ia berjalan dalam Anything.</li>
<li>Menyemak alamat pangkalan data Anda sebelum apa-apa dibina.</li>
<li>Meletakkan rekod aplikasi Anda ke dalam pangkalan data Anda, daripada eksport pangkalan data Anything.</li>
<li>Membuat jadual log masuk apabila aplikasi mempunyai akaun, dan rahsia yang digunakan untuk menandatangani log masuk.</li>
<li>Memberi aplikasi alamat dengan HTTPS dan meletakkannya dalam talian.</li>
<li>Bertanya aplikasi yang diterbitkan sama ada ia bermula dan sama ada pangkalan datanya menjawab, dan memberitahu Anda.</li>
<li>Menjalankan perubahan pangkalan data yang ditulis ejen kemudian, setiap kali Anda mengemas kini aplikasi.</li>
</ul>
<p class="mt-4">Daftar untuk Think4Ever di <a href="/ms/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> sebelum Anda bermula.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Apa yang berpindah, dan apa yang kekal</h2>

<p class="mt-4">Sebahagian aplikasi Anda berpindah bersama kod. Yang lain kekal dalam Anything, dan Anda menggantikannya dengan sesuatu milik Anda sendiri.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Bahagian aplikasi Anda</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Selepas perpindahan</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kod aplikasi, halaman dan fungsi</td>
<td class="py-3 px-4 text-gray-800">Dalam projek Think4Ever Anda. Anda mengubahnya di sini mulai sekarang.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Pangkalan data</td>
<td class="py-3 px-4 text-gray-800">Pangkalan data Postgres milik Anda di Neon. Anything menggunakan jenis yang sama, jadi aplikasi berfungsi dengannya seperti sedia ada.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Rekod</td>
<td class="py-3 px-4 text-gray-800">Ia ikut serta: fail <code>production.sql</code> daripada eksport diletakkan ke dalam pangkalan data Anda semasa penerbitan pertama.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Akaun pengguna Anda</td>
<td class="py-3 px-4 text-gray-800">Ia juga rekod dan ikut serta. Orang log masuk dengan e-mel dan kata laluan yang mereka ada.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Perkhidmatan terbina dalam Anything (AI dan integrasi lainnya)</td>
<td class="py-3 px-4 text-gray-800">Ia dijawab oleh pelayan Anything sendiri dan berhenti apabila Anything mematikannya. Tetingkap menamakan yang digunakan aplikasi Anda; ejen di sini boleh menggantikannya dengan perkhidmatan milik Anda sendiri.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Fail yang dimuat naik oleh pengguna Anda</td>
<td class="py-3 px-4 text-gray-800">Fail yang dimuat naik sebelum ini kekal di tempat pautannya menuju. Muat naik baharu memerlukan storan milik Anda sendiri; ejen boleh menambahnya.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Pembayaran</td>
<td class="py-3 px-4 text-gray-800">Masukkan kunci rahsia akaun Stripe Anda sendiri dalam tetapan. Lepaskan akaun Stripe di Anything hanya selepas aplikasi hidup di sini.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Aplikasi mudah alih</td>
<td class="py-3 px-4 text-gray-800">Publish App meletakkan aplikasi web dalam talian. Aplikasi mudah alih tidak dibina olehnya.</td>
</tr>
</tbody>
</table>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 1: Keluarkan aplikasi Anda daripada Anything</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Log masuk di <strong>anything.com/migrate</strong>, pilih <strong>Export</strong> dan tekan <strong>Continue to export</strong>.</li>
<li>Pilih projek Anda dan tekan <strong>Export selected</strong>. Anything menghantar e-mel pautan ke satu fail ZIP dengan kod, pangkalan data, aset dan rahsia aplikasi.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Jika Anda hanya mempunyai kod aplikasi</strong> (<strong>Code → Download Project</strong>), ambil rekod secara berasingan: buka penonton pangkalan data dalam Anything dan tekan <strong>Export database</strong>. ZIP yang Anda dapat mengandungi dua fail; <code>production.sql</code> ialah yang mempunyai rekod aplikasi langsung Anda. Langkah 4 menunjukkan di mana hendak menambahnya.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 2: Dapatkan pangkalan data</h2>

<p class="mt-4">Dalam Anything, pangkalan data aplikasi Anda dijaga oleh Anything. Di sini aplikasi menggunakan pangkalan data Postgres milik Anda. Jika Anda sudah mempunyai satu di Neon, ambil rentetan sambungannya dan teruskan ke langkah 3. Jika belum, yang percuma mengambil masa dua minit:</p>
<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Di <a href="https://neon.com" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">neon.com</a> cipta akaun dan projek. Mana-mana wilayah boleh; yang paling hampir dengan pengguna Anda adalah terbaik.</li>
<li>Pada halaman projek tekan <strong>Connect</strong>, tekan <strong>Show password</strong>, dan salin rentetan sambungan. Ia kelihatan seperti <code>postgresql://user:password@ep-xxxx.aws.neon.tech/neondb</code>.</li>
</ol>

<div class="mt-6 rounded-xl border border-[#1D63E0]/20 bg-[#1D63E0]/5 p-5 text-gray-800">
<p><strong>Gunakan pangkalan data baharu yang kosong.</strong> Rekod eksport diletakkan ke dalam pangkalan data yang belum mempunyai jadual aplikasi.</p>
</div>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 3: Bawa masuk eksport</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dalam Think4Ever tekan <strong>Create New Project</strong>. Pada skrin pertama pilih <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-1.jpg" alt="Skrin permulaan Think4Ever dengan Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Pilih <strong>Upload a ZIP</strong>. Jika Anda menyimpan kod dalam repositori GitHub, pilih <strong>Public GitHub URL</strong> atau <strong>Connect a repository</strong> sebaliknya.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-2.jpg" alt="Pilih Upload a ZIP, Public GitHub URL atau Connect a repository" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Pilih ZIP eksport dan tekan <strong>Import</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-3.jpg" alt="Muat naik projek Anda sebagai ZIP dengan fail eksport dipilih" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 4: Terbitkan</h2>

<p class="mt-4">Apabila eksport masuk, tetingkap <strong>Publish App</strong> terbuka sendiri. Baris pertama menyatakan apa yang ditemuinya: aplikasi React dengan fungsi sendiri, dibuat dengan Anything, dengan pangkalan data PostgreSQL. Di bawahnya tetingkap menyatakan apa yang ikut serta dan apa yang tidak. Ia meminta satu perkara.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-4.jpg" alt="Tetingkap Publish App sebelum rentetan sambungan dimasukkan" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pilih alamat. Satu nama sudah diisi; ubahnya jika mahu. Baris di bawah medan menyatakan serta-merta sama ada alamat itu bebas.</li>
<li>Tampal rentetan sambungan dari langkah 2 ke dalam <strong>Database connection string</strong>. Ia terus ke tempat aplikasi Anda berjalan; Think4Ever tidak menyimpannya.</li>
<li>Tekan <strong>Publish</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-5.jpg" alt="Tetingkap Publish App dengan alamat dan rentetan sambungan diisi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Rentetan sambungan dicuba sebelum apa-apa dibina. Jika kata laluan salah, pemegang tempat masih ada di dalamnya, atau pangkalan data bukan di Neon, tetingkap menyatakannya serta-merta dan tiada apa diterbitkan.</p>
<p class="mt-4">Tetingkap menunjukkan setiap langkah. Ia mengambil masa kira-kira seminit. Anda boleh menutup tetingkap; penerbitan diteruskan.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-6.jpg" alt="Tetingkap Publish App menunjukkan setiap langkah penerbitan" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Jika ZIP Anda hanya mempunyai kod</h3>

<p class="mt-4">Tetingkap kemudian menyatakan bahawa rekod tidak ikut bersama projek. Tekan <strong>Add the database export (.sql)</strong> dan pilih fail <code>production.sql</code> dari langkah 1. Ia diletakkan ke dalam pangkalan data Anda apabila Anda menerbitkan.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-7.jpg" alt="Tetingkap Publish App meminta eksport pangkalan data apabila ZIP hanya mempunyai kod" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 5: Aplikasi Anda dalam talian</h2>

<p class="mt-4">Tetingkap menunjukkan alamat. Di bawahnya Think4Ever menyatakan apa yang ditemuinya apabila bertanya aplikasi yang diterbitkan: aplikasi menjawab, dan begitu juga pangkalan datanya. Baris seterusnya menyatakan berapa banyak jadual dan rekod dibawa masuk.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-8.jpg" alt="Aplikasi dalam talian, dan pangkalan datanya menjawab" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jika pangkalan data tidak menjawab, tempat yang sama menyatakan sebabnya dan apa yang perlu diubah.</p>
<p class="mt-4">Aplikasi pada alamat barunya, dengan rekodnya:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-9.jpg" alt="Laman dana komuniti yang diterbitkan pada alamat barunya, dengan rekodnya" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 6: Ubah aplikasi</h2>

<p class="mt-4">Tekan butang <strong>Dev Mode</strong>. Fail aplikasi Anda berada di kanan, sembang dengan ejen pembangun di kiri, dan bahagian atas halaman menunjukkan di mana aplikasi dalam talian.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-10.jpg" alt="Dev Mode dengan sembang ejen pembangun dan fail aplikasi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Minta perubahan dengan kata-kata Anda sendiri, seperti yang Anda lakukan dalam Anything. Nyatakan perubahan dan bahawa Anda mahu ia dalam talian, dalam satu mesej:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Tambah lokasi pada projek: lajur teks baharu "location" dalam pangkalan data dengan nilai lalai "Riverside district". Pulangkannya daripada fungsi yang membaca projek, dan tunjukkannya pada setiap kad projek di halaman utama, di bawah tajuk, sebagai "Location: ...". Kemudian kemas kini aplikasi langsung.</p>
</blockquote>

<p class="mt-4">Ejen mula-mula menunjukkan apa yang akan dilakukannya. <strong>Tiada apa berubah sehingga Anda menekan Confirm &amp; Apply.</strong></p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-11.jpg" alt="Senarai perubahan yang dirancang, dengan Confirm & Apply" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kemudian ia mengubah kod dan mengemas kini aplikasi langsung. Perubahan ini memerlukan lajur baharu dalam pangkalan data: ejen menulisnya sebagai fail SQL kecil dalam projek, dan Think4Ever menjalankan fail itu dalam pangkalan data Anda sebelum versi baharu dalam talian. Tiada apa ditaip atau ditampal untuknya. Dalam contoh ini ia mengambil sedikit lebih daripada dua minit.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-12.jpg" alt="Ejen pembangun melaporkan perubahan selesai dan langsung" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Aplikasi pada alamatnya, dengan perubahan:</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-13.jpg" alt="Aplikasi langsung menunjukkan lokasi pada setiap kad projek" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Jika Anda meminta perubahan tanpa meminta ia dalam talian, ejen hanya mengubah kod. Letakkan dalam talian kemudian dengan <strong>Update the app</strong>.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 7: Uji aplikasi</h2>

<p class="mt-4">Tanya dalam sembang yang sama:</p>
<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Uji aplikasi langsung: buka halaman utama dan semak bahawa setiap satu daripada tiga kad projek menunjukkan "Location: Riverside district". Kemudian buka halaman /admin dan semak bahawa papan pemuka menunjukkan jumlah terkumpul dan sumbangan terkini.</p>
</blockquote>

<p class="mt-4">Ejen penguji membuka aplikasi terbitan Anda dalam pelayarnya sendiri, mengklik melaluinya seperti yang dilakukan seseorang dan melaporkan apa yang berfungsi dan apa yang tidak. Masalah yang ditemuinya disimpan sebagai isu yang boleh Anda serahkan kepada ejen pembangun.</p>
<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-14.jpg" alt="Ejen penguji mengklik melalui aplikasi langsung dan melaporkan hasilnya" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Penguji bekerja pada aplikasi yang dalam talian, jadi terbitkan perubahan sebelum Anda meminta ujiannya.</p>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 8: Mula, henti dan kemas kini</h2>

<p class="mt-4">Semuanya dalam satu tetingkap, <strong>Publish App</strong>. Dalam Dev Mode ia berada dalam menu <strong>Run</strong>; dalam Design Mode ia di bawah <strong>MCP &amp; Tools</strong>.</p>
<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-2/5"><strong>Anda mahu</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Lakukan ini</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mulakan aplikasi (letakkan dalam talian)</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Publish</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Letakkan perubahan kod dalam talian</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Update the app</strong>, atau minta ejen: "update the live app"</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Hentikan aplikasi</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Take offline</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Mulakannya semula selepas berhenti</td>
<td class="py-3 px-4 text-gray-800">Tampal rentetan sambungan sekali lagi dan tekan <strong>Publish</strong>. Alamat diingati, dan rekod Anda ada dalam pangkalan data Anda</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kembali ke keadaan fail yang terdahulu</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Versions</strong> dan pilih yang Anda mahu</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lihat sebab kemas kini tidak selesai</td>
<td class="py-3 px-4 text-gray-800">Tetingkap menunjukkan sebabnya. <strong>Show the build log</strong> membuka keseluruhan log</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Gunakan domain Anda sendiri</td>
<td class="py-3 px-4 text-gray-800">Taip di bawah <strong>Your own domain</strong> dan tekan <strong>Connect</strong></td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tukar pangkalan data atau kunci perkhidmatan lain</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, kemudian <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> bertanya dahulu. Alamat berhenti menjawab dalam masa kira-kira setengah minit. Projek, kod dan rekod dalam pangkalan data Anda tidak disentuh.</p>
<figure class="my-10">
<div class="w-full md:max-w-[560px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-15.jpg" alt="Dialog Take the app offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Untuk memulakan aplikasi semula, tampal rentetan sambungan dan tekan <strong>Publish</strong>. Think4Ever tidak menyimpan rentetan sambungan, jadi ia memintanya sekali lagi; alamat diingati.</p>
<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/anything/anything-16.jpg" alt="Tetingkap Publish App dengan butang Versions, sedia untuk diterbitkan semula" class="w-full h-auto" />
</div>
</figure>

</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Production Hardening</h2>

<p class="mt-4">Baca cara ia berfungsi dalam <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentasi Production Hardening</a>.</p>

</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Soalan lazim</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bilakah Anything ditutup?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anything (dahulunya Create) mematikan pengehosannya pada 4 Januari 2027, dan membuang apa yang tidak dieksport pada 4 Mac 2027. Eksport aplikasi Anda sebelum itu.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apa yang saya perlukan untuk memindahkan aplikasi Anything saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Eksport aplikasi Anda daripada Anything (satu fail ZIP), pangkalan data Postgres milik Anda di Neon (yang percuma sudah cukup), dan akaun Think4Ever.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah rekod saya ikut bersama aplikasi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ya. Think4Ever meletakkan rekod aplikasi Anda ke dalam pangkalan data Anda sendiri daripada eksport pangkalan data Anything. Apabila aplikasi mempunyai akaun, ia juga membuat jadual log masuk.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Berapa lama masa untuk menerbitkan aplikasi Anything?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Kira-kira seminit selepas Anda menekan Publish. Think4Ever menyemak alamat pangkalan data Anda dahulu, membina halaman dan fungsi, memberi aplikasi alamat dengan HTTPS dan bertanya aplikasi yang diterbitkan sama ada ia bermula dan sama ada pangkalan datanya menjawab.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Bandingkan Think4Ever dengan pembina aplikasi AI lain</a></p>
</section>
