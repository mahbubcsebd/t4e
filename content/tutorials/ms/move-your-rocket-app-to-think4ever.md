---
title: "Cara: Pindahkan Aplikasi Rocket.new Anda ke Think4Ever"
seoTitle: "Rocket.new Ditutup: Pindahkan Aplikasi Anda ke Think4Ever"
date: "2026-12-03"
description: "Rocket.new ditutup pada 31 Dis 2026. Eksport kod Rocket.new Anda, terbitkan di Think4Ever dengan HTTPS, kekalkan data Supabase Anda, kemudian ubah, uji dan jalankan aplikasi Anda."
seoDescription: "Rocket.new ditutup pada 31 Dis 2026. Eksport kod Anda, terbitkan di Think4Ever dengan HTTPS, kekalkan data Supabase Anda dan teruskan pembangunan."
author: 'Sunil'
category: "Migrasi"
readTime: "10 min bacaan"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Gambaran Keseluruhan</h2>

<p class="mt-4">Rocket.new akan ditutup pada 31 Dis 2026. Rocket telah meminta penggunanya memuat turun kod dan data mereka sebelum tarikh itu dan tidak lagi menjual pelan baharu (<a href="https://techcrunch.com/2026/11/29/rocket-an-indian-rival-to-lovable-and-replit-is-shutting-down/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">TechCrunch</a>). Jangan harap aplikasi Anda kekal dalam talian di Rocket selepas 31 Dis. Jika Anda membina aplikasi di Rocket, ia memerlukan rumah baharu sebelum itu.</p>

<p class="mt-4">Think4Ever mengambil kod yang sudah Anda miliki dan meletakkannya kembali dalam talian, biasanya dalam satu hingga dua minit. Tiada apa dijana semula dari awal: <strong>Anda membawa kod, menekan Publish, dan aplikasi Anda berjalan pada alamat barunya dengan HTTPS</strong>. Jika aplikasi Anda menyimpan datanya dalam Supabase, ia kekal dalam projek Supabase milik Anda sendiri dan terus berfungsi dengan data yang sama.</p>

<p class="mt-4">Setelah aplikasi Anda dalam talian, Anda terus membinanya dengan meminta dalam bahasa mudah. Ejen pembangun mengubah kod dan mengemas kini aplikasi langsung, ejen penguji menyemaknya seperti pelawat, dan Think4Ever boleh menukar kod Anda menjadi <strong>Blueprint Hidup</strong>: peta setiap skrin, aliran perniagaan, peraturan dan objek data dalam aplikasi Anda.</p>

<p class="mt-4">Panduan ini merangkumi tiga laluan. Pilih yang sesuai dengan aplikasi Anda:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Laluan 1: Aplikasi Rocket Anda tiada pangkalan data.</strong> Laman, kedai atau halaman pendaratan. Anda membawa kod dan menekan Publish. Tiada akaun untuk disambungkan dan tiada apa untuk dimasukkan.</li>
<li><strong>Laluan 2: Aplikasi Rocket Anda menggunakan pangkalan data Supabase.</strong> Anda membawa kod, menyambungkan akaun Supabase Anda dengan satu klik dan menekan Publish. Data Anda tidak berpindah.</li>
<li><strong>Laluan 3: Anda tiada kod untuk dibawa, atau mahu bermula semula.</strong> Huraikan aplikasi dengan kata-kata Anda sendiri. Think4Ever mereka bentuknya, membinanya pada Next.js dan Supabase, dan meletakkannya dalam talian.</li>
</ul>

<p class="mt-4">Ketiga-tiga laluan berakhir di tempat yang sama: aplikasi yang dalam talian dan yang boleh Anda ubah, uji, hentikan dan mulakan daripada satu tetingkap. Bahagian itu diterangkan sekali, selepas tiga laluan.</p>

<p class="mt-4"><strong>Jangan tunggu minggu terakhir.</strong> Eksport kod Anda daripada Rocket sekarang, walaupun Anda memindahkannya kemudian. Think4Ever tidak bergabung dengan Rocket; kami menulis panduan ini untuk membantu pembina Rocket mengekalkan aplikasi mereka berjalan.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Sebelum anda bermula: keluarkan kod anda daripada Rocket</h2>

<p class="mt-4">Think4Ever mengimport kod aplikasi Anda dalam salah satu daripada dua bentuk:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>ZIP</strong> yang dimuat turun daripada projek Rocket Anda.</li>
<li><strong>Repositori GitHub</strong>, jika Anda menghidupkan penyegerakan GitHub dalam Rocket. Repositori awam atau peribadi kedua-duanya berfungsi.</li>
</ul>

<p class="mt-4">Gunakan salah satunya sebelum 31 Dis. Jika boleh, gunakan penyegerakan GitHub: ZIP daripada Rocket boleh terlepas sebahagian persediaan pangkalan data, dan fail yang Anda muat naik mesti .zip. Jika ada yang tiada, Think4Ever memberitahu apa dan, apabila boleh dibetulkan, mencadangkan caranya. Di Rocket, muat turun kod dan penyegerakan GitHub ialah ciri pelan berbayar. Jika Anda menggunakan pelan percuma Rocket dan tidak boleh mengeksport, ikut <strong>Laluan 3</strong> dan huraikan aplikasi Anda sebaliknya.</p>

<p class="mt-4">Jika aplikasi Anda menggunakan Supabase, Anda tidak mengeksport apa-apa daripada pangkalan data. Pangkalan data, pengguna dan fail Anda sudah berada dalam projek Supabase milik Anda sendiri, dan aplikasi menyambung kepadanya semula daripada Think4Ever.</p>

<p class="mt-4">Kemudian daftar untuk Think4Ever di <a href="/ms/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>. Pelan percuma, Think Free, tiada yuran platform dan termasuk 500 kredit. Setiap projek yang anda simpan menggunakan 90 kredit sebulan. Think Free termasuk satu projek tanpa bayaran.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Laluan 1: Aplikasi Rocket tanpa pangkalan data</h2>

<p class="mt-4">Untuk aplikasi yang tidak menyimpan data pada pelayan: laman, kedai, halaman pendaratan. Contoh ini memindahkan laman kedai kek. Daripada import hingga dalam talian ia mengambil masa beberapa minit, dan tiada akaun untuk disambungkan.</p>

<p class="mt-4"><strong>Apa yang Think4Ever lakukan sendiri:</strong> mengenali eksport daripada Rocket, mencadangkan alamat dan menyemak bahawa ia bebas, membina aplikasi, memberinya alamat dengan HTTPS dan meletakkannya dalam talian.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 1: Bawa masuk kod</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pilih Analyze existing code.</strong> Tekan <strong>Create New Project</strong>. Pada skrin pertama pilih <strong>Analyze existing code</strong>.</li>
<li><strong>Pilih dari mana kod datang:</strong> <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, atau <strong>Connect a repository</strong> untuk yang peribadi.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-1.jpg" alt="Pilih dari mana kod datang" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Tampal alamat repositori, atau pilih ZIP, dan tekan Import.</strong> Import mengambil masa beberapa saat.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-2.jpg" alt="Import repositori atau ZIP" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 2: Terbitkan</h3>

<p class="mt-4">Apabila kod masuk, tetingkap <strong>Publish App</strong> terbuka sendiri. Ia sudah tahu apa yang ditemuinya: aplikasi Next.js, daripada Rocket. Satu nama untuk alamat diisi; ubahnya jika mahu. Baris di bawah medan menyatakan serta-merta sama ada alamat itu bebas.</p>

<p class="mt-4"><strong>Other settings</strong> adalah untuk kunci perkhidmatan yang mungkin digunakan aplikasi Anda, contohnya analitik. Biarkan medan kosong jika aplikasi Anda tidak menggunakannya. Tekan <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-3.jpg" alt="Tetingkap Publish App dengan nama untuk alamat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tetingkap menunjukkan setiap langkah. Ia mengambil masa satu hingga dua minit. Anda boleh menutup tetingkap; penerbitan diteruskan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-4.jpg" alt="Kemajuan penerbitan, langkah demi langkah" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 3: Aplikasi Anda dalam talian</h3>

<p class="mt-4">Tetingkap menunjukkan alamat. <strong>Open</strong> membuka aplikasi, <strong>Copy</strong> menyalin alamat.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-5.jpg" alt="Aplikasi dalam talian" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-6.jpg" alt="Kedai kek pada alamat barunya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Kedai kek, dipindahkan daripada Rocket, pada alamat barunya.</figcaption>
</figure>

<p class="mt-4">Aplikasi Anda telah dipindahkan. Untuk mengubahnya, mengujinya, atau menghentikan dan memulakannya, pergi ke <strong>Selepas perpindahan</strong> di bawah. Jika aplikasi Anda perlu menyimpan data kemudian, contohnya borang hubungan, minta ejen pembangun untuknya: ia akan menawarkan Supabase, dan selepas itu aplikasi berfungsi seperti dalam Laluan 2.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Laluan 2: Aplikasi Rocket dengan pangkalan data Supabase</h2>

<p class="mt-4">Untuk aplikasi yang dibina dengan Rocket yang menyimpan datanya dalam Supabase. Ia terus berfungsi dengan data yang sama daripada alamat baharu. Contoh ini memindahkan pengurus tugas.</p>

<p class="mt-4"><strong>Data Anda tidak berpindah.</strong> Pangkalan data, pengguna dan fail Anda kekal dalam projek Supabase milik Anda sendiri. Tiada apa di dalamnya diubah oleh perpindahan.</p>

<p class="mt-4"><strong>Apa yang Think4Ever lakukan sendiri:</strong></p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mengenali eksport daripada Rocket dan apa yang diperlukan aplikasi.</li>
<li>Mengisi alamat dan kunci projek Supabase Anda. Tiada apa untuk disalin dan tiada SQL untuk dijalankan.</li>
<li>Membiarkan jadual dan data yang ada seperti sedia ada.</li>
<li>Membina aplikasi, memberinya alamat dengan HTTPS dan meletakkannya dalam talian.</li>
<li>Kemudian, apabila perubahan memerlukan jadual atau lajur baharu, menambahnya dalam projek Supabase Anda semasa kemas kini.</li>
</ul>

<p class="mt-4"><strong>Apa yang Anda perlukan:</strong> kod aplikasi Anda (ZIP daripada Rocket, atau repositori GitHubnya) dan akaun Supabase yang sudah digunakan aplikasi Anda. Anda log masuk ke Supabase sekali.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 1: Bawa masuk kod</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tekan <strong>Create New Project</strong>. Pada skrin pertama pilih <strong>Analyze existing code</strong>.</li>
<li>Pilih dari mana kod datang: <strong>Upload a ZIP</strong>, <strong>Public GitHub URL</strong>, atau <strong>Connect a repository</strong> untuk yang peribadi.</li>
<li>Pilih fail dan tekan <strong>Import</strong>. Import mengambil masa beberapa saat.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-7.jpg" alt="Import kod aplikasi" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 2: Sambungkan Supabase dan terbitkan</h3>

<p class="mt-4">Apabila kod masuk, tetingkap <strong>Publish App</strong> terbuka sendiri. Baris pertama menyatakan apa yang ditemuinya: aplikasi Next.js, daripada Rocket, dengan Supabase.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pilih alamat.</strong> Satu nama sudah diisi; ubahnya jika mahu. Baris di bawah medan menyatakan serta-merta sama ada alamat itu bebas.</li>
<li><strong>Tekan Connect Supabase.</strong> Tetingkap Supabase terbuka. Log masuk jika diminta, pilih organisasi Anda dan tekan <strong>Authorize</strong>. Tetingkap tertutup sendiri.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-8.jpg" alt="Sambungkan Supabase daripada tetingkap Publish App" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pilih organisasi yang mempunyai projek aplikasi Anda. Supabase memberi akses bagi satu organisasi pada satu masa. Jika Anda memilih yang lain, tetingkap menyatakannya dan menawarkan <strong>Connect again</strong>.</p>

<p class="mt-4">Tetingkap kini menunjukkan projek Supabase Anda. Alamat dan kuncinya diisi untuk Anda, dan jadual aplikasi ditemui di tempatnya. Jika organisasi mempunyai beberapa projek Supabase, pilih yang digunakan aplikasi ini.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-9.jpg" alt="Projek Supabase disambungkan, jadual ditemui" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li><strong>Other settings</strong> adalah untuk kunci perkhidmatan lain yang mungkin digunakan aplikasi Anda. Biarkan medan kosong jika aplikasi Anda tidak menggunakannya.</li>
<li><strong>Tekan Publish.</strong> Tetingkap menunjukkan setiap langkah. Ia mengambil masa satu hingga dua minit. Anda boleh menutup tetingkap; penerbitan diteruskan.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-10.jpg" alt="Menerbitkan aplikasi dengan Supabase" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 3: Aplikasi Anda dalam talian</h3>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-11.jpg" alt="Pengurus tugas dalam talian" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-12.jpg" alt="Pengurus tugas pada alamat barunya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Pengurus tugas pada alamat barunya, dengan data yang dimilikinya sebelum ini.</figcaption>
</figure>

<p class="mt-4">Anda menyambung Supabase sekali. Aplikasi seterusnya yang Anda bawa hanya bertanya projek Supabase mana yang digunakannya.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Laluan 3: Mulakan semula daripada huraian</h2>

<p class="mt-4">Untuk pembina Rocket yang tiada kod untuk dieksport, atau yang lebih suka membina semula aplikasi mereka dengan bersih. Anda menghuraikan aplikasi; Think4Ever mereka bentuknya, menulisnya pada Next.js dan Supabase, menyediakan pangkalan datanya dan meletakkannya dalam talian. Contoh ini ialah halaman pendaftaran untuk hari bengkel syarikat.</p>

<p class="mt-4"><strong>Apa yang Anda perlukan:</strong> akaun Supabase dengan projek di dalamnya. Yang percuma sudah mencukupi. Anda log masuk kepadanya sekali; tiada apa untuk disalin daripadanya dan tiada SQL untuk dijalankan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 1: Huraikan aplikasi</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tekan <strong>Create New Project</strong>. Pada skrin pertama pilih <strong>Design from intent</strong>.</li>
<li>Tulis apa yang patut dilakukan aplikasi, dengan kata-kata Anda sendiri. Jika Anda membina semula aplikasi Rocket Anda, huraikan apa yang dilakukannya: halamannya, apa yang boleh dilakukan pelawat, dan apa yang disimpannya.</li>
<li>Di bawah <strong>Where the app will run</strong> pilih <strong>Next.js + Supabase</strong>, dan tekan <strong>Continue</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-13.jpg" alt="Huraikan aplikasi dan pilih tempat ia akan berjalan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Huraian yang digunakan dalam contoh ini:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Aplikasi pendaftaran untuk hari bengkel syarikat. Pelawat membuka halaman, melihat acara (nama, tarikh dan tempatnya) dan mendaftar dengan borang: nama, e-mel, sesi mana yang disertai (pagi, petang atau kedua-duanya) dan nota ringkas. Di bawah borang semua orang melihat senarai pendaftaran, yang terbaharu dahulu. Halaman kedua, Summary, menunjukkan berapa orang menyertai setiap sesi dan jumlah pendaftaran. Tiada sesiapa perlu log masuk.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 2: Jawab beberapa soalan</h3>

<p class="mt-4">Pembantu membaca huraian dan bertanya tentang apa yang dibiarkannya terbuka. Pilih jawapan, tambah jawapan sendiri, atau tandakan <strong>Let AI decide</strong>. Tekan <strong>Submit Answers</strong>.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-14.jpg" alt="Soalan daripada pembantu" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kemudian ia menunjukkan keperluan yang akan dijadikan asas pembinaan. Nyahtanda apa-apa yang tidak Anda mahu dan tekan <strong>Approve &amp; Build</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 3: Blueprint dan reka bentuk skrin</h3>

<p class="mt-4">Think4Ever membina blueprint aplikasi: skrin, aliran perniagaan, data, peranan dan peraturannya. Anda boleh menyaksikannya dibina; dalam contoh ini ia mengambil masa kurang tiga minit. Setiap skrin ialah kad dengan teks, medan dan butangnya.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-15.jpg" alt="Blueprint aplikasi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Buka tab <strong>UI Designs</strong> dan tekan <strong>Build UI screens</strong>.</li>
<li>Pilih tema dan tekan <strong>Create Design</strong>. Skrin muncul dalam tab apabila siap.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-16.jpg" alt="Reka bentuk skrin dalam tab UI Designs" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Preview Designs</strong> membukanya sebagai satu aplikasi yang boleh Anda klik, pada desktop, tablet atau telefon.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 4: Bina aplikasi</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Tekan butang <strong>Dev Mode</strong>.</li>
<li>Dalam tetingkap <strong>What's next?</strong> tekan <strong>Develop the app</strong> dan pilih <strong>Think4Ever Agents</strong>. Anda juga boleh menyerahkan reka bentuk kepada Claude Code, Cursor atau Codex melalui Think MCP Server.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-17.jpg" alt="Pilih cara membina aplikasi" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tekan <strong>Draft plan</strong>. Semak pelan dan tekan <strong>Confirm and run</strong>.</li>
</ol>

<p class="mt-4">Ejen menulis keseluruhan aplikasi daripada blueprint dan reka bentuk, langkah demi langkah. Dalam contoh ini ia mengambil masa lapan minit.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Langkah 5: Terbitkan</h3>

<p class="mt-4">Apabila aplikasi siap dibina, tetingkap <strong>Publish App</strong> terbuka sendiri. Ia memerlukan dua perkara daripada Anda: alamat aplikasi Anda, dan projek Supabase Anda. Tekan <strong>Connect Supabase</strong>, log masuk, pilih organisasi Anda dan tekan <strong>Authorize</strong>, seperti dalam Laluan 2.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-18.jpg" alt="Tetingkap Publish App dengan Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tekan <strong>Publish</strong>. Think4Ever mencipta jadual aplikasi dalam projek Supabase Anda, membina aplikasi dan meletakkannya dalam talian. Ia mengambil masa satu hingga dua minit.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-19.jpg" alt="Aplikasi pendaftaran bengkel pada alamatnya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikasi pendaftaran bengkel pada alamatnya. Apa yang dihantar pelawat dengan borang disimpan dalam projek Supabase Anda.</figcaption>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Selepas perpindahan: ubah, uji dan jalankan aplikasi Anda</h2>

<p class="mt-4">Mulai sini, setiap aplikasi berfungsi dengan cara yang sama, laluan mana pun yang membawanya masuk.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ubah aplikasi</h3>

<p class="mt-4">Tekan butang <strong>Dev Mode</strong>. Fail aplikasi Anda berada di kanan, sembang dengan ejen pembangun di kiri, dan bahagian atas halaman menunjukkan di mana aplikasi dalam talian.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-20.jpg" alt="Dev Mode dengan sembang ejen pembangun" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Minta perubahan dengan kata-kata Anda sendiri. Nyatakan perubahan dan bahawa Anda mahu ia dalam talian, dalam satu mesej:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Tambah tarikh akhir pilihan pada tugas: medan tarikh berlabel "Due date" dalam borang untuk tugas baharu, disimpan bersama tugas, dan ditunjukkan di sebelah tugas dalam senarai. Kemudian kemas kini aplikasi langsung.</p>
</blockquote>

<p class="mt-4">Ejen mula-mula menunjukkan apa yang akan dilakukannya. <strong>Tiada apa berubah sehingga Anda menekan Confirm &amp; Apply.</strong> Kemudian ia mengubah kod dan mengemas kini aplikasi langsung. Perubahan kecil biasanya dalam talian dalam kira-kira dua minit.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-21.jpg" alt="Ejen pembangun menunjukkan perubahan sebelum menggunakannya" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Apabila perubahan memerlukan lajur baharu dalam pangkalan data, Think4Ever menambahnya dalam projek Supabase Anda semasa kemas kini. Anda tidak menjalankan apa-apa secara manual. Jadual dan data yang sudah dimiliki aplikasi Anda tidak pernah disentuh oleh kemas kini, dan perubahan yang akan membuang data ditunjukkan kepada Anda dahulu dan hanya berjalan selepas Anda berkata ya.</p>

<p class="mt-4">Jika Anda meminta perubahan tanpa meminta ia dalam talian, ejen hanya mengubah kod. Letakkan dalam talian kemudian dengan <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uji aplikasi</h3>

<p class="mt-4">Tanya dalam sembang yang sama:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Uji aplikasi langsung: tambah tugas dengan tarikh akhir, semak bahawa ia ditunjukkan dalam senarai dengan tarikh akhirnya, dan semak dalam pangkalan data bahawa ia disimpan.</p>
</blockquote>

<p class="mt-4">Ejen penguji membuka aplikasi terbitan Anda dalam pelayarnya sendiri, menggunakannya seperti seseorang, melihat ke dalam pangkalan data dan melaporkan apa yang berfungsi dan apa yang tidak. Masalah yang ditemuinya disimpan sebagai isu yang boleh Anda serahkan kepada ejen pembangun.</p>

<figure class="my-10">
<div class="w-full md:max-w-[500px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-22.jpg" alt="Laporan daripada ejen penguji" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Penguji bekerja pada aplikasi yang dalam talian, jadi terbitkan perubahan sebelum Anda meminta ujiannya. Ia hanya membuka aplikasi Anda, dan ia boleh membaca pangkalan data tetapi tidak mengubahnya.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mula, henti dan kemas kini</h3>

<p class="mt-4">Semuanya dalam satu tetingkap, <strong>Publish App</strong>. Dalam Dev Mode ia berada dalam menu <strong>Run</strong>; dalam Design Mode ia di bawah <strong>MCP &amp; Tools</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[680px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-23.jpg" alt="Publish App dalam menu Run" class="w-full h-auto" />
</div>
</figure>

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
<td class="py-3 px-4 text-gray-800">Tekan <strong>Publish</strong>. Alamat sama, dan Supabase masih disambungkan; tiada apa untuk dimasukkan semula</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Hentikan penerbitan yang sedang berjalan</td>
<td class="py-3 px-4 text-gray-800">Tekan <strong>Stop</strong> dalam paparan kemajuan</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Lihat sama ada aplikasi dalam talian</td>
<td class="py-3 px-4 text-gray-800">Lihat bahagian atas Dev Mode, atau tanya ejen: "is my app online?"</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tukar kunci perkhidmatan lain</td>
<td class="py-3 px-4 text-gray-800"><strong>Settings</strong>, kemudian <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> bertanya dahulu. Alamat berhenti menjawab dalam masa kira-kira setengah minit. Projek, kod dan data Anda dalam Supabase tidak disentuh. Untuk memulakan aplikasi semula tekan <strong>Publish</strong>; alamat dan projek Supabase diingati.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/move-your-rocket-app-to-think4ever/move-your-rocket-app-to-think4ever-24.jpg" alt="Pengesahan Take offline" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Fahami aplikasi Anda</h3>

<p class="mt-4">Think4Ever boleh membaca kod yang Anda bawa dan membina <strong>Blueprint Hidup</strong> aplikasi daripadanya: skrin, aliran perniagaan, data, peranan dan peraturannya. Buka projek dan tekan <strong>Analyze my codebase</strong>. Daripada blueprint Anda juga boleh mendapat reka bentuk setiap skrin: buka <strong>UI Designs</strong> dan tekan <strong>Build UI screens</strong>. Lihat <a href="/ms/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cara: Ubah Kod Sedia Ada menjadi Blueprint Hidup</a> untuk panduan penuh.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Petua dan Soalan Lazim</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Eksport sekarang.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket telah meminta penggunanya memuat turun kod dan data mereka sebelum 31 Dis. Keluarkan kod Anda sekarang, walaupun Anda memindahkannya kemudian.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Katakan "update the live app".</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Letakkan perubahan dan permintaan untuk menerbitkannya dalam satu mesej, dan ejen melakukan kedua-duanya.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Terbitkan sebelum anda menguji.</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ejen penguji sentiasa bekerja pada aplikasi yang dalam talian.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah Think4Ever bergabung dengan Rocket?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Rocket mengumumkan ia akan ditutup pada 31 Dis 2026, dan kami menulis panduan ini untuk membantu pembinanya memindahkan aplikasi mereka.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah data saya berpindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Jika aplikasi Anda menggunakan Supabase, pangkalan data, pengguna dan fail Anda kekal dalam projek Supabase milik Anda sendiri. Think4Ever menyambungkan aplikasi kepadanya dan membiarkan jadual dan data sedia ada seperti sedia ada.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bolehkah saya mengimport repositori peribadi?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ya. Pilih <strong>Connect a repository</strong>, atau muat naik ZIP yang Anda muat turun daripada Rocket.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Apakah alamat yang diperoleh aplikasi saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Nama pilihan Anda di thinkapp.ai dengan HTTPS, contohnya <a href="https://cakestore.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">cakestore.thinkapp.ai</a>. Anda juga boleh menyambungkan domain sendiri di bawah <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bagaimana jika aplikasi Rocket saya tiada pangkalan data, dan saya mahu menambahnya kemudian?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Minta ejen pembangun apa yang Anda perlukan, contohnya borang hubungan yang menyimpan mesej. Ia akan menawarkan Supabase, dan selepas itu aplikasi berfungsi seperti dalam Laluan 2.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Saya menggunakan pelan percuma Rocket dan tidak boleh mengeksport kod saya. Bolehkah saya masih berpindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ya. Ikut Laluan 3: huraikan apa yang dilakukan aplikasi Anda, dan Think4Ever mereka bentuk dan membinanya semula pada Next.js dan Supabase.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Berapakah kosnya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tiada yuran platform. Think Free ialah $0 dan termasuk 500 kredit, satu projek, dan Anda membawa kunci AI sendiri. Jika Anda memindahkan lebih daripada satu aplikasi, pakej kredit Think New bermula pada $25 untuk 500 kredit, dengan sehingga 10 projek, dan Anda hanya membayar untuk apa yang digunakan. Setiap projek yang anda simpan menggunakan 90 kredit sebulan.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bolehkah saya terus membina dengan Claude Code atau Cursor?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Ya. Sambungkannya ke projek Anda melalui Think MCP Server. Alat luaran berjalan pada langganan Anda sendiri dan tidak menggunakan kredit Think4Ever.</p>
</div>
</details>

</div>

<p class="mt-8 text-gray-600"><strong>Bersedia memindahkan aplikasi Anda?</strong> Mulakan secara percuma di <a href="/ms/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, pilih <strong>Analyze existing code</strong>, dan bawa aplikasi Rocket Anda sebelum 31 Dis.</p>
</section>

<section data-faq>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Soalan lazim</h2>
<div class="space-y-4">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bilakah Rocket.new ditutup, dan apa yang masih boleh saya lakukan?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Rocket.new ditutup pada 31 Dis 2026. Rocket telah meminta penggunanya memuat turun kod dan data mereka sebelum tarikh itu dan tidak lagi menjual pelan baharu. Sehingga 31 Dis Anda masih boleh mengeksport kod, tetapi jangan harap aplikasi Anda kekal dalam talian di Rocket selepas tarikh itu.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Bagaimana saya mengeluarkan kod saya daripada Rocket.new?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Muat turun ZIP daripada projek Rocket Anda, atau gunakan penyegerakan GitHub dan import repositori, awam atau peribadi. Penyegerakan GitHub ialah pilihan yang lebih selamat, kerana ZIP daripada Rocket boleh terlepas sebahagian persediaan pangkalan data. Di Rocket, muat turun kod dan penyegerakan GitHub ialah ciri pelan berbayar; pada pelan percuma, huraikan aplikasi Anda sebaliknya (Laluan 3).</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah saya kehilangan data Supabase apabila berpindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Pangkalan data, pengguna dan fail Anda sudah berada dalam projek Supabase milik Anda sendiri. Aplikasi menyambung kepadanya semula daripada Think4Ever, jadi data Anda tidak berpindah dan terus berfungsi dengan data yang sama.</p>
</div>
</details>
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Berapa lama perpindahan mengambil masa, dan adakah aplikasi saya dibina semula?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Biasanya satu hingga dua minit. Tiada apa dijana semula dari awal: Anda membawa kod, menekan Publish, dan aplikasi Anda berjalan pada alamat barunya dengan HTTPS.</p>
</div>
</details>
</div>
<p class="mt-6"><a href="/resources/compare-ai-app-builders/" class="text-blue-600 hover:underline">Bandingkan Think4Ever dengan pembina aplikasi AI lain</a></p>
</section>
