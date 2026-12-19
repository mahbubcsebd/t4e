---
title: "NSA Menasihati Peralihan Segera kepada Kriptografi Pasca-Kuantum untuk Melindungi Sistem Keselamatan Negara"
seoTitle: "Migrasi Pasca-Kuantum: Bertindak atas Nasihat NSA"
date: "2026-12-07"
description: "Cari kriptografi dalam kod Anda yang dipecahkan oleh komputer kuantum, lihat apa yang perlu berubah dan menjelang bila, dan dapatkan kod yang diubah bersebelahan dengan yang asal."
seoDescription: "Cari kriptografi dalam kod Anda yang dipecahkan komputer kuantum, lihat apa yang perlu berubah dan bila, dan dapatkan kod baharu di sebelah yang asal."
author: 'Sunil'
category: "Keselamatan"
readTime: "8 min bacaan"
hideThumbnail: true
---

<section>
<p class="text-sm text-gray-600">Sumber: <a href="https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Siaran akhbar NSA: NSA Advises Immediate Transition to Post-Quantum Cryptography</a></p>

<blockquote class="mt-4 border-l-4 border-[#1D63E0] bg-[#1D63E0]/5 rounded-r-xl p-5 text-gray-800">
<p>FORT MEADE, Md. — NSA menasihati pemilik, pengendali dan vendor Sistem Keselamatan Negara (NSS) supaya segera mempercepat peralihan kepada kriptografi pasca-kuantum (PQC). Menangguhkan pemodenan mendedahkan maklumat sensitif, meningkatkan kos dan mengganggu sistem misi kritikal.</p>
<p class="mt-4">Syarikat Frontier SI telah berhubung dengan kerajaan A.S. untuk mendedahkan secara bertanggungjawab penemuan terkini yang menjejaskan keselamatan sesetengah sistem kriptografi yang digunakan sekarang. Ancaman ini, bersama kebimbangan sedia ada tentang pengkomputeran kuantum, menimbulkan ancaman ketara kepada sistem kriptografi yang melindungi maklumat sensitif. NSS, infrastruktur kritikal dan hampir setiap aspek teknologi moden bergantung pada kriptografi untuk komunikasi selamat dan sistem yang dipercayai. Musuh sudah pun mengumpul maklumat yang disulitkan untuk dinyahsulit apabila keupayaan itu tersedia.</p>
</blockquote>

<p class="mt-3 text-xs text-gray-500">Teks di atas dipetik daripada siaran akhbar NSA. Think4Ever tidak bergabung dengan atau disokong oleh NSA.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Penghijrahan Keselamatan Pasca-Kuantum dalam Think4Ever</h2>

<p class="mt-4">Cari kriptografi dalam kod Anda yang dipecahkan oleh komputer kuantum, lihat apa yang perlu berubah dan menjelang bila, dan dapatkan kod yang diubah bersebelahan dengan yang asal, beserta sebab bagi setiap perubahan.</p>

<p class="mt-4">RSA, Diffie-Hellman dan setiap algoritma lengkung eliptik boleh dipecahkan oleh komputer kuantum yang besar, pada sebarang saiz kunci. Trafik dan fail yang dirakam hari ini boleh dinyahsulit kemudian, dan tandatangan boleh dipalsukan kemudian. Piawaian yang menggantikannya telah diterbitkan (ML-KEM untuk pertukaran kunci, ML-DSA dan SLH-DSA untuk tandatangan), dan NIST telah menetapkan tarikhnya: algoritma klasik dinyahgalakkan selepas 2030 dan tidak dibenarkan selepas 2035.</p>

<p class="mt-4">Penghijrahan ini membaca pangkalan kod dan tetapannya serta menjawab empat soalan:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Di mana kriptografi digunakan, dengan fail dan baris?</li>
<li>Yang mana satu dipecahkan oleh komputer kuantum, dan yang mana sudah lemah hari ini?</li>
<li>Apa yang menggantikan setiap penggunaan dalam bahasa dan pustaka yang Anda miliki?</li>
<li>Bagaimana rupa kod selepas perubahan?</li>
</ul>

<p class="mt-4">Ia berfungsi dalam tiga langkah. Imbasan menyenaraikan setiap rujukan; kod yang sama sentiasa memberi senarai yang sama. Ejen penyemak kemudian membaca kod di sekitar penemuan dan mencatat apa yang tidak dapat ditunjukkan oleh senarai: apa yang dilindungi setiap kunci, siapa di sebelah sana, apa yang tidak lagi muat. Akhirnya, atas permintaan Anda, ejen penukaran mengubah kod. <strong>Ruang kerja Anda tidak disentuh sehingga Anda memberi kebenaran.</strong></p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 1: Hidupkannya</h2>

<p class="mt-4">Penghijrahan ialah keupayaan pilihan dan dimatikan sehingga Anda menghidupkannya. Buka senarai projek, pergi ke <strong>API Keys &amp; Usage</strong> dan cari kad <strong>Additional capabilities</strong>. Hidupkan <strong>Post-Quantum Security Migration</strong>. Tetapan disimpan serta-merta dan dimiliki oleh akaun Anda.</p>

<p class="mt-4">Mulai saat ini, penghijrahan muncul di dua tempat: sebagai laluan apabila Anda mencipta projek, dan di dalam setiap projek di bawah <strong>MCP &amp; Tools → Quality → Migration Assessment</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-1.jpg" alt="Kad Additional capabilities dengan Post-Quantum Security Migration dihidupkan" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 2: Mulakan dengan projek baharu</h2>

<p class="mt-4">Cipta projek. Skrin permulaan bertanya apa yang Anda mahu lakukan; pilih <strong>Migration assessment</strong>. Kad itu menamakan penghijrahan yang telah Anda hidupkan.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-2.jpg" alt="Skrin permulaan projek baharu dengan laluan Migration assessment" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Seterusnya, nyatakan dari mana kod datang: repositori GitHub, fail ZIP, atau kawalan versi Anda sendiri. Untuk GitHub, tampal alamat dan cabang kemudian tekan butang.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-3.jpg" alt="Langkah sumber kod dengan alamat GitHub dan cabang" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tiada apa-apa lagi yang diperlukan daripada Anda. Kod diimport, projek membacanya dan membina blueprintnya, kemudian penilaian penghijrahan bermula sendiri dengan pilihan lalai. Tetingkap dibuka apabila imbasan selesai dan terisi semasa penyemak bekerja.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-4.jpg" alt="Penilaian penghijrahan yang bermula sendiri selepas import" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 3: Atau mulakan dalam projek yang sudah Anda miliki</h2>

<p class="mt-4">Dalam projek yang sudah mempunyai kod, buka <strong>MCP &amp; Tools</strong> dan pilih <strong>Migration Assessment</strong> dalam kumpulan <strong>Quality</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[360px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-5.jpg" alt="Migration Assessment dalam kumpulan Quality di MCP and Tools" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Sebelum larian pertama, tetingkap bertanya dua perkara. <strong>Policy</strong> ialah set peraturan yang digunakan untuk menyemak kod. Pihak berkuasa tidak bersetuju sesama sendiri, jadi Anda memilih satu:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>NIST</strong> (lalai): ML-KEM-768 dan ML-DSA-65, pertukaran kunci hibrid, AES-128 dan SHA-256 kekal boleh diterima.</li>
<li><strong>CNSA 2.0</strong>, untuk sistem keselamatan negara Amerika Syarikat: hanya ML-KEM-1024 dan ML-DSA-87, AES-256, SHA-384.</li>
<li><strong>Profil Eropah</strong>: algoritma pasca-kuantum sentiasa digunakan bersama algoritma klasik.</li>
</ul>

<p class="mt-4">Yang kedua ialah <strong>berapa lama data mesti kekal rahsia</strong>, yang tidak dapat dibaca daripada kod. Jika data masih sensitif dalam sepuluh tahun, trafik yang dirakam hari ini ialah risiko utama dan pertukaran kunci didahulukan. Jika Anda tidak tahu, biarkan lalai.</p>

<p class="mt-4">Tekan <strong>Start the assessment</strong>. Ia mengambil masa beberapa minit dan tidak mengubah apa-apa dalam kod Anda.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-6.jpg" alt="Tetingkap sebelum larian pertama dengan dua pilihan dan butang mula" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 4: Baca keputusan</h2>

<p class="mt-4">Bahagian kiri ialah keputusan. Nombor ialah kesediaan dari 0 hingga 100 dan huruf ialah gred; di sebelahnya ialah anggaran usaha dan pilihan yang digunakan untuk larian itu. Jubin berwarna menyusun semua yang ditemui mengikut cara ia bergerak, daripada ringan kepada berat:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Post-quantum:</strong> algoritma pasca-kuantum piawai atau hibrid, dan runtime yang sudah memilikinya.</li>
<li><strong>Not affected:</strong> sifer simetri dan cincangan. Ia disenaraikan supaya inventori lengkap dan tidak dikira dalam kesediaan.</li>
<li><strong>Tests &amp; docs:</strong> ujian, contoh dan dokumentasi. Diasingkan daripada kod produk.</li>
<li><strong>Waits:</strong> sijil web awam, protokol tanpa piawaian siap, perkakasan, kod pihak ketiga. Ditemui dan disenaraikan, tidak diubah.</li>
<li><strong>Settings:</strong> senarai lengkung tetap, had versi TLS. Satu baris berubah atau dibuang.</li>
<li><strong>Upgrade:</strong> keluaran runtime atau pustaka yang lebih baharu sudah menyokong pasca-kuantum.</li>
<li><strong>Replace:</strong> tandatangan dan persetujuan kunci dengan padanan piawai.</li>
<li><strong>Weak today:</strong> versi protokol lama, cincangan rosak, kunci pendek, kunci yang disimpan bersama kod. Ini didahulukan walau apa pun yang berlaku dengan komputer kuantum.</li>
<li><strong>Redesign:</strong> penyulitan kunci awam dan pembungkusan kunci. Tiada pengganti terus; reka bentuk berubah.</li>
</ul>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-7.jpg" alt="Penilaian selesai dengan keputusan di kiri dan modul di kanan" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 5: Tiga paparan bagi penemuan yang sama</h2>

<p class="mt-4"><strong>Quantum status</strong> menunjukkan berapa banyak yang ditemui dipecahkan oleh komputer kuantum, berapa banyak yang lemah hari ini dan berapa banyak yang sudah selamat.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-9.jpg" alt="Kad Quantum status" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What it protects</strong> menyusun penemuan yang sama mengikut tujuan: sambungan, data tersimpan, tandatangan, token, kunci dan sijil, pustaka.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-10.jpg" alt="Kad What it protects" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>What comes when</strong> meletakkannya pada kalendar dasar yang dipilih. Pertukaran kunci dan penyulitan didahulukan, kerana apa yang dirakam hari ini boleh dinyahsulit kemudian; tandatangan menyusul; apa yang belum mempunyai piawaian berada di penghujung. Klik mana-mana baris dalam kad ini dan senarai di kanan hanya menunjukkan penemuan yang sepadan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-8.jpg" alt="What comes when: penemuan berbanding tarikh dasar yang dipilih" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 6: Pustaka, pelan dan saiz</h2>

<p class="mt-4"><strong>Libraries and tools</strong> menamakan setiap pustaka kripto, runtime dan pelayan yang ditemui dan menyatakan apa yang memberinya sokongan pasca-kuantum: selalunya nombor versi.</p>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-11.jpg" alt="Libraries and tools, setiap satu dengan apa yang ia menjadi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4"><strong>Migration plan</strong> menyusun kerja mengikut tertib: buang apa yang lemah hari ini, naik taraf dan bebaskan tetapan, ganti pertukaran kunci dan tandatangan, reka bentuk semula penyulitan kunci awam, bawa ujian dan dokumentasi bersama. Langkah terakhir, sijil, perkakasan dan pembekal, diputuskan di luar kod.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-17.jpg" alt="Kad What it protects dan What comes when" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kunci dan tandatangan pasca-kuantum jauh lebih besar daripada yang digantikannya. Jadual <strong>How much larger keys and signatures become</strong> memberikan angkanya, supaya lajur pangkalan data, token dan penimbal boleh disemak berdasarkannya.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-18.jpg" alt="Kad What comes when dengan tarikh dasar" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 7: Modul dan penemuan</h2>

<p class="mt-4">Bahagian kanan menyenaraikan modul pangkalan kod, yang paling sukar dahulu. Buka satu untuk membaca nota penyemak: apa yang dilakukan modul dengan kriptografi, risiko yang ditemui dalam kod dengan fail dan baris, dan tertib kerja.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-12.jpg" alt="Modul yang dibuka: risiko dengan fail dan baris, serta apa yang perlu dilakukan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tab <strong>What was found</strong> ialah inventori penuh. Setiap entri menunjukkan apa ia, apa ia menjadi, berapa kerap ia berlaku dan di mana. Cari mengikut nama, tapis mengikut kumpulan atau modul, atau datang ke sini daripada salah satu daripada tiga paparan.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-13.jpg" alt="What was found, ditapis kepada satu baris kalendar" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 8: Ubah kod</h2>

<p class="mt-4">Di bawah keputusan ialah butang <strong>Convert the code</strong>. Penukaran mula-mula menyelesaikan apa yang bergantung pada lebih daripada satu fail, contohnya format kunci baharu dan fail mana yang mentakrifkannya. Kemudian satu ejen bagi setiap fail membuat perubahan, dan lintasan terakhir menyemak bahawa fail yang diubah masih sepadan antara satu sama lain.</p>

<p class="mt-4">Tab <strong>Converted code</strong> menunjukkan hasilnya. Di bahagian atas ialah keputusan yang dibuat untuk keseluruhan projek. Di kiri ialah fail; di kanan ialah versi asal dan versi yang diubah bersebelahan.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-14.jpg" alt="Converted code: keputusan untuk keseluruhan projek, fail dan perbandingan" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-15.jpg" alt="Kod asal dan kod yang ditukar bersebelahan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Di atas perbandingan, setiap perubahan disenaraikan dengan sebabnya, dan nota semakan menyatakan apa yang ditinggalkan untuk seseorang dan mengapa.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-16.jpg" alt="Setiap perubahan dengan sebabnya, dan nota semakan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Ruang kerja Anda belum berubah setakat ini. Muat turun mana-mana versi sebagai ZIP, atau tekan <strong>Use the converted code</strong> untuk meletakkan fail yang diubah ke dalam ruang kerja. <strong>Put the original back</strong> membatalkannya.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 9: Bawa bersama</h2>

<p class="mt-4">Butang <strong>PDF</strong> di pengepala memberikan keseluruhan penilaian sebagai laporan. Di bawah pelan, <strong>Take the inventory with you</strong> menawarkan dua fail: senarai bahan kriptografi dalam format CycloneDX, dengan fail dan baris bagi setiap entri, dan inventori yang sama sebagai hamparan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-19.jpg" alt="Jadual Libraries and tools, baris token dan runtime" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Untuk menyemak kod berdasarkan dasar lain, pilihnya di bawah <strong>Assess again with other choices</strong> dan tekan <strong>Run again</strong>. Penilaian terdahulu kekal dalam senarai di bahagian bawah.</p>

<figure class="my-10">
<div class="w-full md:max-w-[700px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/post-quantum/pq-20.jpg" alt="Jadual Libraries and tools, baris pertama" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Apa yang dirangkumi dan apa yang ditinggalkan kepada Anda</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ia membaca kod sumber dan tetapan dalam projek. Ia tidak melihat ke dalam produk pihak ketiga yang tertutup, modul perkakasan atau trafik rangkaian langsung.</li>
<li>Sijil web awam kekal klasik buat masa ini: tiada pihak berkuasa sijil awam yang mengeluarkan sijil pasca-kuantum untuk pelayan web. Sijil pihak berkuasa Anda sendiri boleh berpindah.</li>
<li>SAML, WebAuthn, DNSSEC dan Kerberos tidak mempunyai piawaian pasca-kuantum yang siap. Ia ditemui dan disenaraikan, tidak diubah.</li>
<li>Jika sesuatu bahasa atau pustaka tidak mempunyai sokongan pasca-kuantum yang dikeluarkan, hasilnya ialah nota, bukan perubahan.</li>
<li>Apabila pihak lain dalam pertukaran tidak berada dalam projek (rakan kongsi, pasukan lain, peranti), kod kekal dan nota menyatakan siapa yang mesti bergerak dahulu.</li>
<li>Semak kod yang diubah seperti Anda menyemak sebarang perubahan sebelum ia beroperasi, bermula dengan nota semakan.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Apa yang disemak</h2>

<p class="mt-4">Enam puluh empat semakan dalam sepuluh kumpulan:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Algoritma kunci awam dalam kod:</strong> RSA, Diffie-Hellman, lengkung eliptik; lengkung dan saiz kunci; untuk apa setiap penggunaan.</li>
<li><strong>Sifer simetri, cincangan, keracakan:</strong> sifer dan cincangan lemah, mod, sumber rawak untuk kunci.</li>
<li><strong>Kod pasca-kuantum yang sudah ada:</strong> Kyber dan Dilithium pra-piawai, set parameter, cara hibrid dibina.</li>
<li><strong>Protokol dan token:</strong> versi dan kumpulan TLS, SSH, VPN, JWT, SAML, penyulitan e-mel dan fail.</li>
<li><strong>Tetapan, infrastruktur, kebergantungan:</strong> pelayan web, pangkalan data, pelayan mel, kunci awan, kontena, versi pustaka.</li>
<li><strong>Kunci dan sijil dalam repositori:</strong> fail kunci, arahan kunci, kunci yang ditulis dalam kod, pembungkusan kunci.</li>
<li><strong>Pendedahan dan keutamaan:</strong> dirakam-sekarang-dinyahsulit-kemudian, dipalsukan-kemudian, tarikh dasar yang dipilih.</li>
<li><strong>Apa yang akan dirosakkan oleh perubahan:</strong> saiz medan dan penimbal, token dalam kuki, data tersimpan, pihak lain, perkakasan.</li>
<li><strong>Keupayaan untuk berubah lagi:</strong> nama algoritma di satu tempat, penanda algoritma disimpan bersama data.</li>
<li><strong>Kelemahan lama yang ditemui sepanjang jalan:</strong> kunci pendek, TLS lama, SHA-1, token tanpa tandatangan.</li>
</ul>

<p class="mt-8 text-gray-600"><strong>Bersedia untuk menyemak kod Anda?</strong> Mulakan secara percuma di <a href="/ms/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, hidupkan <strong>Post-Quantum Security Migration</strong>, dan jalankan penilaian pertama Anda.</p>
</section>
