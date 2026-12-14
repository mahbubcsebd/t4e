---
unlisted: true
title: "Cara: Pindahkan Aplikasi Lovable Anda ke Think4Ever dan jana laporan Production Hardening"
seoTitle: "Pindahkan Aplikasi Lovable Anda ke Think4Ever: Production Hardening"
date: "2026-12-04"
description: "Bawa aplikasi Lovable Anda ke Think4Ever. Terbitkan dengan HTTPS, dengan atau tanpa pangkalan data, fungsi pelayan dan AI, kemudian terus ubahnya di sini."
author: 'Sunil'
category: "Migrasi"
readTime: "13 min bacaan"
hideThumbnail: true
---

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4">Gambaran Keseluruhan</h2>

<p class="mt-4">Anda kini boleh membawa projek yang Anda bina dengan Lovable ke Think4Ever, dan Think4Ever menghoskannya. <strong>Anda membawa kod dan menekan Publish. Think4Ever menyediakan segalanya dan menjalankan aplikasi Anda di pihak kami</strong>, pada alamatnya sendiri dengan HTTPS. Selepas itu Anda terus mengusahakannya di dalam Think4Ever: minta perubahan dengan kata-kata Anda sendiri, seperti dalam Lovable, dan ejen mengubah kod serta mengemas kini aplikasi langsung.</p>

<p class="mt-4">Terdapat dua cara memindahkan aplikasi Lovable. Yang mana satu milik Anda bergantung pada apa yang dilakukan aplikasi:</p>

<div class="grid md:grid-cols-2 gap-4 mt-6">
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Laluan A</span>
<p class="mt-3 text-lg font-bold text-gray-900">Aplikasi tanpa pangkalan data</p>
<p class="mt-2 text-sm text-gray-600">Ia tidak menyimpan data pada pelayan: kalkulator, alat, laman, halaman pendaratan.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Anda perlukan:</strong> hanya kod. Tiada akaun untuk disambungkan dan tiada apa untuk dimasukkan.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Dalam talian dalam:</strong> kira-kira seminit.</p>
</div>
<div class="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
<span class="inline-block text-xs font-semibold uppercase tracking-wider text-[#1D63E0] bg-[#1D63E0]/10 border border-[#1D63E0]/20 rounded-full px-2.5 py-0.5">Laluan B</span>
<p class="mt-3 text-lg font-bold text-gray-900">Aplikasi dengan pangkalan data, fungsi pelayan atau AI</p>
<p class="mt-2 text-sm text-gray-600">Ia menyimpan data, mendaftarkan masuk orang, menjalankan fungsi pelayan atau menggunakan AI Lovable.</p>
<p class="mt-3 text-sm text-gray-800"><strong>Anda perlukan:</strong> kod dan projek Supabase milik Anda sendiri, disambungkan dengan satu klik.</p>
<p class="mt-2 text-sm text-gray-800"><strong>Dalam talian dalam:</strong> kira-kira seminit. Jadual dan fungsi disediakan untuk Anda.</p>
</div>
</div>

<p class="mt-6">Kedua-dua laluan bermula dengan cara yang sama: Anda mengeluarkan kod daripada Lovable dan membawanya ke Think4Ever. Bahagian itu diterangkan sekali sahaja. Kemudian ikut laluan yang sesuai dengan aplikasi Anda. Kedua-duanya berakhir di tempat yang sama, aplikasi yang dalam talian dan yang boleh Anda ubah, uji, hentikan dan mulakan daripada satu tetingkap.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Apa yang Think4Ever lakukan sendiri</h2>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Mengenali bahawa aplikasi dibuat dengan Lovable, jenis projek Lovable yang mana, dan apa yang diperlukannya.</li>
<li>Memasang dan membinanya seperti cara Lovable melakukannya.</li>
<li>Mencadangkan alamat dan menyemak bahawa ia bebas.</li>
<li><strong>Laluan B sahaja:</strong> mengisi alamat dan kunci projek Supabase Anda, mencipta jadual aplikasi di sana dan meletakkan fungsi pelayannya di tempat. Ia mencari kunci yang dibaca fungsi dan hanya meminta yang itu daripada Anda.</li>
<li><strong>Laluan B sahaja:</strong> membuatkan permintaan yang dihantar fungsi Anda kepada AI Lovable dijawab oleh Claude.</li>
<li>Membina aplikasi, memberinya alamat dengan HTTPS dan meletakkannya dalam talian.</li>
</ul>

<p class="mt-4">Daftar untuk Think4Ever di <a href="/ms/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a> sebelum Anda bermula. Pelan percuma, Think Free, tiada yuran platform dan termasuk 500 kredit.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 1: Keluarkan kod daripada Lovable</h2>

<p class="mt-4">Lovable menyerahkan keseluruhan projek melalui Git. Anda melakukannya sekali, untuk kedua-dua laluan.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dalam Lovable buka projek Anda. Buka menu dengan nama projek dan pilih <strong>Settings</strong>.</li>
<li>Buka <strong>Developer</strong>, kemudian <strong>Git</strong>, dan pilih <strong>GitHub</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-1.jpg" alt="Tetapan Lovable: Developer, Git, GitHub" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tekan <strong>Add connection</strong> dan benarkan Lovable menggunakan akaun GitHub Anda. Lovable mencipta repositori dengan kod projek Anda.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-2.jpg" alt="Add connection ke GitHub dalam Lovable" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Repositori kini berada dalam akaun GitHub Anda. Anda memerlukan alamatnya dalam langkah seterusnya. Jika Anda lebih suka fail, buka repositori di GitHub dan pilih <strong>Code → Download ZIP</strong>.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Langkah 2: Bawa kod ke dalam Think4Ever</h2>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Dalam Think4Ever tekan <strong>Create New Project</strong>. Pada skrin pertama pilih <strong>Analyze existing code</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-3.jpg" alt="Pilih Analyze existing code" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="2">
<li>Pilih dari mana kod datang: <strong>Public GitHub URL</strong>, <strong>Connect a repository</strong> untuk yang peribadi, atau <strong>Upload a ZIP</strong>.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-4.jpg" alt="Pilih dari mana kod datang" class="w-full h-auto" />
</div>
</figure>

<ol class="list-decimal pl-6 mt-4 space-y-4" start="3">
<li>Tampal alamat repositori, atau pilih ZIP, dan tekan <strong>Import</strong>. Import mengambil masa beberapa saat.</li>
</ol>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-16.jpg" alt="Muat naik projek sebagai ZIP dan importnya" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Apabila kod masuk, tetingkap <strong>Publish App</strong> terbuka sendiri. Apa yang diminta seterusnya bergantung pada aplikasi Anda: teruskan dengan <strong>Laluan A</strong> jika aplikasi Anda tidak menyimpan data, atau dengan <strong>Laluan B</strong> jika ia mempunyai pangkalan data, fungsi pelayan atau AI.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Laluan A: Aplikasi Lovable tanpa pangkalan data</h2>

<p class="mt-4">Contoh ini memindahkan kalkulator pemakanan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Terbitkan</h3>

<p class="mt-4">Baris pertama tetingkap <strong>Publish App</strong> menyatakan apa yang ditemuinya: aplikasi React, dibuat dengan Lovable. Satu nama untuk alamat sudah diisi; ubahnya jika mahu. Baris di bawah medan menyatakan serta-merta sama ada alamat itu bebas. Tekan <strong>Publish</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-17.jpg" alt="Tetingkap Publish App dengan nama untuk alamat" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Tetingkap menunjukkan setiap langkah. Ia mengambil masa kira-kira seminit. Anda boleh menutup tetingkap; penerbitan diteruskan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-18.jpg" alt="Kemajuan penerbitan, langkah demi langkah" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Aplikasi Anda dalam talian</h3>

<p class="mt-4">Tetingkap menunjukkan alamat. <strong>Open</strong> membuka aplikasi, <strong>Copy</strong> menyalin alamat.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-19.jpg" alt="Aplikasi dalam talian" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-20.jpg" alt="Kalkulator pemakanan pada alamat barunya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Kalkulator pemakanan, dipindahkan daripada Lovable, pada alamat barunya.</figcaption>
</figure>

<p class="mt-4">Aplikasi Anda telah dipindahkan. Untuk mengubahnya, mengujinya, atau menghentikan dan memulakannya, pergi ke <strong>Selepas perpindahan</strong> di bawah.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Laluan B: Aplikasi Lovable dengan pangkalan data, fungsi pelayan dan AI</h2>

<p class="mt-4">Contoh ini memindahkan laman yang menyenaraikan acara untuk pembangun. Ia mempunyai empat jadual, empat fungsi pelayan, log masuk, dan tiga fungsinya menggunakan AI Lovable.</p>

<p class="mt-4"><strong>Apa yang Anda perlukan:</strong> akaun Supabase dengan projek baharu yang kosong di dalamnya. Yang percuma sudah mencukupi. Anda log masuk kepadanya sekali. Tiada apa untuk disalin daripadanya dan tiada SQL untuk dijalankan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang berpindah, dan apa yang kekal</h3>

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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Kod aplikasi</td>
<td class="py-3 px-4 text-gray-800">Dalam projek Think4Ever Anda. Anda mengubahnya di sini mulai sekarang.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Jadual, peraturan dan log masuk</td>
<td class="py-3 px-4 text-gray-800">Dicipta dalam projek Supabase milik Anda sendiri, sama seperti sebelumnya.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Fungsi pelayan</td>
<td class="py-3 px-4 text-gray-800">Berjalan dalam projek Supabase milik Anda sendiri.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">AI Lovable</td>
<td class="py-3 px-4 text-gray-800">Ia hanya menjawab di dalam Lovable. Permintaan yang sama dijawab oleh Claude, dengan kunci Anthropic milik Anda sendiri.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Baris dan akaun pengguna dalam pangkalan data Lovable</td>
<td class="py-3 px-4 text-gray-800">Ia kekal di sana; pangkalan data baharu bermula kosong. Orang mendaftar semula dalam aplikasi yang dipindahkan.</td>
</tr>
</tbody>
</table>
</div>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Sambungkan projek Supabase Anda</h3>

<p class="mt-4">Baris pertama tetingkap <strong>Publish App</strong> menyatakan apa yang ditemuinya: aplikasi React, dibuat dengan Lovable, dengan Supabase. Tetingkap juga menyenaraikan fungsi pelayan aplikasi dan kunci yang dibacanya.</p>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li><strong>Pilih alamat.</strong> Satu nama sudah diisi; ubahnya jika mahu. Baris di bawah medan menyatakan serta-merta sama ada alamat itu bebas.</li>
<li><strong>Tekan Connect Supabase.</strong> Tetingkap Supabase terbuka. Log masuk jika diminta, pilih organisasi Anda dan tekan <strong>Authorize</strong>. Tetingkap tertutup sendiri.</li>
<li><strong>Pilih projek Supabase untuk aplikasi ini:</strong> yang baharu dan kosong. Tetingkap menyenaraikan projek organisasi itu.</li>
</ol>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-5.jpg" alt="Pilih projek Supabase untuk aplikasi" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Pilih organisasi yang mempunyai projek Anda. Supabase memberi akses bagi satu organisasi pada satu masa. Jika Anda memilih yang lain, tekan <strong>Connect again</strong> dan pilih organisasi itu di sana. Anda menyambung Supabase sekali: aplikasi Anda yang seterusnya hanya bertanya projek Supabase mana yang digunakannya.</p>

<p class="mt-4">Tetingkap kini menunjukkan projek Supabase Anda. Alamat dan kuncinya diisi untuk Anda. Jadual dan fungsi pelayan disediakan apabila Anda menerbitkan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-6.jpg" alt="Projek Supabase disambungkan, fungsi pelayan disenaraikan" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Masukkan kunci fungsi Anda</h3>

<p class="mt-4">Fungsi pelayan sering membaca kunci perkhidmatan lain. Think4Ever mencari nama kunci yang dibaca fungsi Anda, jadi Anda hanya diminta yang itu. Tekan <strong>Enter the keys</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-7.jpg" alt="Kunci fungsi Anda" class="w-full h-auto" />
</div>
</figure>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Kunci yang Anda masukkan terus ke projek Supabase Anda.</strong> Think4Ever tidak menyimpannya.</li>
<li><strong>Kunci Anthropic Anda</strong> diminta apabila sesuatu fungsi menggunakan AI Lovable. AI Lovable hanya menjawab di dalam Lovable; dengan kunci Anda, permintaan yang sama dijawab oleh Claude. Fungsi Anda tidak ditulis semula.</li>
<li><strong>Kunci lain</strong> ialah yang sudah dimiliki aplikasi Anda dalam Lovable. Dalam contoh ini ia ialah kunci perkhidmatan yang membaca halaman web. Masukkan yang digunakan aplikasi Anda; fungsi yang kuncinya tiada tidak berfungsi sehingga Anda memasukkannya.</li>
</ul>

<p class="mt-4">Anda boleh menerbitkan dahulu dan memasukkan kunci kemudian: tetingkap menyimpan senarai dan menyatakan kunci mana yang belum dimasukkan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Terbitkan</h3>

<p class="mt-4">Tekan <strong>Publish</strong>. Think4Ever mencipta jadual dalam projek Supabase Anda, meletakkan fungsi di tempatnya, membina aplikasi dan meletakkannya dalam talian. Dalam contoh ini ia mengambil masa kurang seminit. Anda boleh menutup tetingkap; penerbitan diteruskan.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-8.jpg" alt="Menerbitkan: jadual dan fungsi dalam projek Supabase Anda" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Aplikasi Anda dalam talian</h3>

<p class="mt-4">Tetingkap menunjukkan alamat, projek Supabase, dan bahawa semua fungsi sudah di tempatnya.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-9.jpg" alt="Aplikasi dalam talian dengan projek Supabase dan fungsinya" class="w-full h-auto" />
</div>
</figure>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Orang log masuk ke aplikasi Anda? Beritahu Supabase alamat baharunya.</strong> Tetingkap menunjukkan apa yang perlu dimasukkan di bawah <strong>Left for you to do</strong>: dalam Supabase buka <strong>Authentication → URL Configuration</strong> dan tetapkan dua alamat di sana. Tanpa ini, log masuk menghantar orang ke alamat lama.</p>
</blockquote>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-10.jpg" alt="Laman acara pada alamat barunya" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Laman acara, dipindahkan daripada Lovable, pada alamat barunya.</figcaption>
</figure>

<p class="mt-4">Dalam projek Supabase Anda, Anda boleh melihat apa yang disediakan. Jadual aplikasi:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-11.jpg" alt="Jadual aplikasi dalam Supabase" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Dan fungsi pelayannya:</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-12.jpg" alt="Fungsi pelayan aplikasi dalam Supabase" class="w-full h-auto" />
</div>
</figure>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Selepas perpindahan: ubah, uji dan jalankan aplikasi Anda</h2>

<p class="mt-4">Mulai sini, setiap aplikasi berfungsi dengan cara yang sama, laluan mana pun yang membawanya masuk.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Ubah aplikasi</h3>

<p class="mt-4">Tekan butang <strong>Dev Mode</strong>. Fail aplikasi Anda berada di kanan, sembang dengan ejen pembangun di kiri, dan bahagian atas halaman menunjukkan di mana aplikasi dalam talian.</p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-21.jpg" alt="Dev Mode dengan sembang ejen pembangun" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Minta perubahan dengan kata-kata Anda sendiri, seperti yang Anda lakukan dalam Lovable. Nyatakan perubahan dan bahawa Anda mahu ia dalam talian, dalam satu mesej. Untuk kalkulator pemakanan dari Laluan A:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Tambah satu baris pendek di bawah tajuk dalam pengepala: "Free for everyone. No sign-up needed." Kemudian kemas kini aplikasi langsung.</p>
</blockquote>

<p class="mt-4">Ejen mula-mula menunjukkan apa yang akan dilakukannya. <strong>Tiada apa berubah sehingga Anda menekan Confirm &amp; Apply.</strong></p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-22.jpg" alt="Ejen pembangun menunjukkan perubahan sebelum menggunakannya" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kemudian ia mengubah kod dan mengemas kini aplikasi langsung. Dalam contoh ini ia mengambil masa kira-kira dua minit.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-23.jpg" alt="Ejen melaporkan perubahan sudah dalam talian" class="w-full h-auto" />
</div>
</figure>

<figure class="my-10">
<div class="w-full md:max-w-[640px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-24.jpg" alt="Kalkulator dengan baris baharu di bawah tajuk" class="w-full h-auto" />
</div>
<figcaption class="text-center text-sm text-gray-500 mt-2">Aplikasi pada alamatnya, dengan perubahan.</figcaption>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apabila perubahan memerlukan pangkalan data</h3>

<p class="mt-4">Untuk aplikasi dari Laluan B ia berfungsi dengan cara yang sama. Untuk laman acara:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Tambah teks "Organizer" pilihan pada acara: simpan bersama acara dan tunjukkannya pada kad acara apabila ia ditetapkan. Kemudian kemas kini aplikasi langsung.</p>
</blockquote>

<p class="mt-4">Perubahan ini memerlukan lajur baharu dalam pangkalan data, jadi pelan mempunyai fail untuknya. Tiada apa berubah sehingga Anda menekan <strong>Confirm &amp; Apply</strong>.</p>

<figure class="my-10">
<div class="w-full md:max-w-[480px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-13.jpg" alt="Pelan termasuk perubahan pangkalan data" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Kemudian ia mengubah kod dan mengemas kini aplikasi langsung. Dalam contoh ini ia mengambil masa sedikit lebih daripada seminit.</p>

<figure class="my-10">
<div class="w-full md:max-w-[520px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-14.jpg" alt="Perubahan selesai dan diterbitkan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Think4Ever menambah lajur dalam projek Supabase Anda semasa kemas kini: jadual acara mempunyai satu lajur lebih. <strong>Anda tidak menjalankan apa-apa secara manual.</strong></p>

<figure class="my-10">
<div class="w-full overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-15.jpg" alt="Jadual acara mempunyai satu lajur lebih" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Apabila perubahan menyentuh fungsi pelayan, fungsi itu diletakkan semula semasa kemas kini. Yang lain dibiarkan seperti sedia ada. Perubahan yang akan membuang data ditunjukkan kepada Anda dahulu dan hanya berjalan selepas Anda berkata ya.</p>

<p class="mt-4">Jika Anda meminta perubahan tanpa meminta ia dalam talian, ejen hanya mengubah kod. Letakkan dalam talian kemudian dengan <strong>Update the app</strong>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Uji aplikasi</h3>

<p class="mt-4">Tanya dalam sembang yang sama, dan nyatakan apa yang hendak disemak:</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Uji aplikasi langsung: semak bahawa baris "Free for everyone. No sign-up needed." ditunjukkan di bawah tajuk, kemudian masukkan umur 35, ketinggian 70 dan berat 180 dan semak bahawa keputusan dikira.</p>
</blockquote>

<p class="mt-4">Ejen penguji membuka aplikasi terbitan Anda dalam pelayarnya sendiri, mengklik melaluinya seperti yang dilakukan seseorang dan melaporkan apa yang berfungsi dan apa yang tidak. Masalah yang ditemuinya disimpan sebagai isu yang boleh Anda serahkan kepada ejen pembangun.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-25.jpg" alt="Laporan daripada ejen penguji" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Penguji bekerja pada aplikasi yang dalam talian, jadi terbitkan perubahan sebelum Anda meminta ujiannya. Untuk aplikasi dengan pangkalan data, ia boleh membaca pangkalan data Anda tetapi tidak mengubahnya.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mula, henti dan kemas kini</h3>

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
<td class="py-3 px-4 text-gray-800">Tekan <strong>Publish</strong>. Alamat sama, dan bagi Laluan B Supabase masih disambungkan; tiada apa untuk dimasukkan semula</td>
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
<td class="py-3 px-4 text-gray-800 border-r border-gray-200">Tukar kunci perkhidmatan lain</td>
<td class="py-3 px-4 text-gray-800">Kunci fungsi pelayan Anda: <strong>Enter the keys</strong>. Kunci lain: <strong>Settings</strong>, kemudian <strong>Save and update the app</strong></td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4"><strong>Take offline</strong> bertanya dahulu. Alamat berhenti menjawab dalam masa kira-kira setengah minit. Projek dan kod Anda tidak disentuh, dan bagi Laluan B begitu juga jadual, fungsi dan data dalam Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[440px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-26.jpg" alt="Pengesahan Take offline" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Untuk memulakan aplikasi semula tekan <strong>Publish</strong>. Alamat diingati, begitu juga projek Supabase.</p>

<figure class="my-10">
<div class="w-full md:max-w-[600px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/lovable/lovable-27.jpg" alt="Terbitkan semula pada alamat yang sama" class="w-full h-auto" />
</div>
</figure>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Fahami aplikasi Anda</h3>

<p class="mt-4">Think4Ever boleh membaca kod yang Anda bawa dan membina <strong>Blueprint Hidup</strong> aplikasi daripadanya: skrin, aliran perniagaan, data, peranan dan peraturannya. Buka projek dan tekan <strong>Analyze my codebase</strong>. Lihat <a href="/ms/tutorials/turn-existing-code-into-a-living-blueprint/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">Cara: Ubah Kod Sedia Ada menjadi Blueprint Hidup</a> untuk panduan penuh.</p>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Jana laporan Production Hardening</h2>

<p class="mt-4">Aplikasi Lovable Anda kini hidup di Think4Ever, dan Anda boleh mengubah serta mengujinya daripada satu tetingkap. Langkah terakhir sebelum menjemput pengguna sebenar ialah mengetahui sama ada kod itu sedia untuk pengeluaran. Itulah gunanya laporan Production Hardening.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang dilakukan Production Hardening</h3>

<p class="mt-4">Ia menyemak kod Anda berdasarkan senarai semak kesediaan pengeluaran yang merangkumi sembilan tonggak: Keselamatan; Konfigurasi &amp; Persekitaran; Kebolehpercayaan &amp; Pengendalian Ralat; Data &amp; Pangkalan Data; Kebolehperhatian; Prestasi &amp; Kebolehskalaan; Binaan, Penempatan &amp; Operasi; Ujian &amp; Kualiti; dan Privasi &amp; Pematuhan. Ia berfungsi pada kod daripada mana-mana sumber: platform vibe-coding seperti Lovable, ejen pengekodan, atau pasukan konvensional. Anda mendapat tiga perkara:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Production Readiness Score dan gred,</li>
<li>keputusan bagi setiap semakan, dengan bukti yang ditemuinya dalam kod Anda,</li>
<li>permintaan pembetulan yang boleh Anda serahkan kepada ejen pembangun Think4Ever atau ejen pengekodan Anda sendiri.</li>
</ul>

<figure class="my-10">
<div class="w-full md:max-w-[760px] mx-auto overflow-hidden rounded-xl border border-gray-100 shadow-sm">
<img src="/images/tutorials/production-hardening-report.jpg" alt="Laporan Production Hardening: skor kesediaan, teknologi yang dikesan dan semakan pertama tonggak Keselamatan" class="w-full h-auto" />
</div>
</figure>

<p class="mt-4">Baca lebih lanjut tentang laporan, tonggak dan semakannya dalam <a href="/docs/production_hardening/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">dokumentasi Production Hardening</a>.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Mulakan semakan</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Pada skrin orientasi Think4Ever, pilih <strong>Production Hardening</strong>.</li>
<li>Import kod yang sama yang Anda pindahkan tadi: tampal URL GitHub awam (Anda boleh memilih cabang) atau muat naik ZIP. Gunakan repositori yang dicipta Lovable dalam Langkah 1. Jika ia peribadi, muat turunnya daripada GitHub sebagai ZIP (<strong>Code → Download ZIP</strong>) dan muat naik itu. Repositori peribadi mesti diimport sebagai ZIP.</li>
<li>Think4Ever mengesan tindanan teknologi (contohnya aplikasi React, serta Supabase untuk aplikasi Laluan B) dan menganalisis kod untuk memetakan aliran perniagaan, peranan dan kebenaran, serta objek data. Semakan bermula setelah peta ini siap.</li>
<li>Satu ejen penyemak bagi setiap tonggak menjalankan semakannya, dan Anda boleh menyaksikan kemajuan tonggak demi tonggak. Anda boleh menutup tetingkap; semakan terus berjalan.</li>
</ol>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang diperiksa oleh penyemak</h3>

<p class="mt-4">Setiap penyemak menerima ringkasan konsep, profil teknologi, pepohon fail ruang kerja, dan fail utama seperti manifes kebergantungan, Dockerfile, konfigurasi CI, README dan titik masuk. Ia boleh meminta lebih banyak fail, sehingga tiga pusingan lapan fail. Nilai dalam fail <code>.env</code> digantikan dengan nama pemboleh ubah sahaja, fail melebihi 400 KB tidak pernah dibaca, dan keseluruhan repositori tidak pernah dihantar kepada model.</p>

<p class="mt-4">Semakan hanya berfungsi pada salinan kod dalam ruang kerja Think4Ever Anda. Ia tidak pernah menyambung ke komputer Anda atau repositori asal. Ringkasan larian dan setiap keputusan, dengan bukti dan cadangannya, disimpan bersama projek Anda.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Kunci Anda kekal di luar semakan.</strong> Kunci yang Anda masukkan untuk fungsi pelayan terus ke projek Supabase Anda dan tidak disimpan oleh Think4Ever, dan sebarang nilai dalam fail <code>.env</code> dikurangkan kepada namanya sebelum apa-apa dihantar kepada model.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Baca laporan</h3>

<p class="mt-4">Setiap semakan berakhir dengan satu daripada empat status:</p>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/4"><strong>Status</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Maksudnya</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Passed</strong></td>
<td class="py-3 px-4 text-gray-800">Penyemak menemui bukti bahawa semakan dipenuhi.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Warning</strong></td>
<td class="py-3 px-4 text-gray-800">Dipenuhi sebahagian. Membawa keterukan yang memberitahu seberapa segera ia perlu ditangani.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Failed</strong></td>
<td class="py-3 px-4 text-gray-800">Tidak dipenuhi. Membawa keterukan (lalai bagi semakan, yang boleh dilaraskan penyemak untuk penemuan tertentu).</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Not applicable</strong></td>
<td class="py-3 px-4 text-gray-800">Semakan tidak boleh terpakai pada tindanan yang dikesan, jadi ia dilangkau sebelum mana-mana penyemak berjalan. Semakan yang berakhir tanpa keputusan direkodkan sebagai ralat dan turut disenaraikan di sini.</td>
</tr>
</tbody>
</table>
</div>

<p class="mt-4">Setiap keputusan menerangkan alasannya dan memetik fail dan julat baris yang tepat yang menjadi asasnya, supaya Anda boleh membuka kod dan melihat sendiri masalahnya. Gunakan penapis di atas senarai semak untuk menunjukkan hanya semakan yang gagal, amaran, lulus atau tidak terpakai. Mulakan dengan <strong>Failed</strong>.</p>

<p class="mt-4">Pengepala laporan meringkaskan larian: skor dan gred, kiraan bagi setiap status, ringkasan dalam bahasa mudah tentang isu paling mendesak, bila larian bermula dan berapa lama ia mengambil masa, tindanan yang dikesan, bilangan fail yang diimbas, serta model dan bilangan panggilan model yang digunakan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Cara skor dikira</h3>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p>Skor = 100 × (Passed + 0.5 × Warnings) ÷ (Passed + Warnings + Failed)</p>
</blockquote>

<p class="mt-4">Hasilnya dibundarkan kepada nombor bulat. Semakan tidak terpakai dan semakan tanpa keputusan ditinggalkan, jadi aplikasi kecil tidak dihukum kerana ciri yang tidak dimilikinya. Keterukan tidak mengubah skor; ia hanya menentukan susunan Anda membetulkan perkara. Contohnya, 25 lulus, 6 amaran dan 4 gagal memberi 100 × (25 + 3) ÷ 35 = 80.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Betulkan penemuan</h3>

<p class="mt-4">Anda boleh membetulkan semuanya sekali gus atau satu penemuan pada satu masa:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li><strong>Fix findings</strong> menyerahkan semua semakan yang gagal serta amaran keterukan kritikal dan tinggi, sehingga 12 pada satu masa.</li>
<li><strong>Fix this check</strong>, di sebelah mana-mana keputusan, menyerahkan hanya satu penemuan itu.</li>
</ul>

<p class="mt-4">Dengan cara mana pun, Anda kemudian memilih siapa yang membuat pembetulan.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pilihan 1: Ejen pembangun Think4Ever</h3>

<ol class="list-decimal pl-6 mt-4 space-y-4">
<li>Ejen membaca fail yang dipetik sebagai bukti.</li>
<li>Sebelum mengubah apa-apa, ia menunjukkan pelan: setiap fail yang akan dicipta, dikemas kini atau dipadam, apa yang dilakukan setiap perubahan, dan semakan mana yang ditangani oleh perubahan itu.</li>
<li>Tekan <strong>Confirm &amp; Apply</strong> untuk meneruskan, atau <strong>Reject</strong> untuk membuang pelan. Tiada apa berubah sehingga Anda mengesahkan.</li>
</ol>

<p class="mt-4">Pilihan ini menggunakan kredit platform. Ejen menulis terus ke fail dalam ruang kerja Think4Ever Anda dan menjalankan ujian atau lint sedia ada projek selepas itu, jika ada. Ia tidak membuka pull request atau komit untuk Anda; komit dan tolak daripada tetingkap Version Control (GitHub, GitLab atau Bitbucket). Kemudian tekan <strong>Update the app</strong> (atau minta ejen meletakkan perubahan dalam talian) supaya pembetulan sampai ke alamat langsung Anda. Untuk aplikasi Laluan B, sebarang perubahan pangkalan data dalam pelan digunakan semasa kemas kini, dan apa-apa yang akan memadam data ditunjukkan kepada Anda dahulu.</p>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Pilihan 2: Ejen pengekodan Anda sendiri (MCP)</h3>

<p class="mt-4">Salin permintaan pembetulan ke dalam Claude Code, Cursor atau Codex. Ia mengandungi penemuan, bukti, pembetulan yang disyorkan, dan panggilan thinkMCP yang boleh digunakan alat Anda untuk mengambil keputusan penuh dan peraturan penggredan. Alat Anda menyunting salinan kod tempatan Anda di bawah langganannya sendiri, jadi tiada kredit Think4Ever digunakan.</p>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Penting:</strong> semakan sentiasa mengaudit salinan kod dalam ruang kerja Think4Ever Anda. Jika Anda membetulkan secara tempatan, import semula kod atau tulis kembali melalui API fail sebelum menjalankan semakan semula. Jika tidak, larian seterusnya akan menggredkan kod lama.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Sahkan dan kekalkan keadaan terukuh</h3>

<p class="mt-4">Tiada langkah pengesahan berasingan: semakan seterusnya ialah pengesahan. Tekan <strong>Run again</strong> selepas setiap pusingan pembetulan dan sebelum setiap keluaran. Ini mengesan regresi seperti rahsia yang menyelinap kembali ke dalam kod atau semakan kebenaran yang telah dibuang. Larian terdahulu kekal dalam sejarah semakan supaya Anda boleh membandingkan skor dari semasa ke semasa, dan <strong>PDF</strong> mengeksport mana-mana laporan untuk dikongsi dengan pasukan atau pelanggan Anda.</p>

<p class="mt-4">Production Hardening membaca kod tetapi tidak membina, menjalankan atau menguji aplikasi. Dua perkara melengkapinya:</p>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ejen penguji (lihat Uji aplikasi) menguji aplikasi langsung selepas pembetulan diterbitkan.</li>
<li>Ujian penembusan sebelum keluaran utama, kerana ujian penembusan menyerang aplikasi yang sedang berjalan, yang tidak dapat dilakukan oleh semakan statik.</li>
</ul>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Apa yang dijangka bagi setiap laluan</h3>

<div class="overflow-x-auto mt-6 mb-8 border border-gray-200 rounded-lg">
<table class="w-full text-left border-collapse">
<thead>
<tr class="bg-gray-50 border-b border-gray-200">
<th class="py-3 px-4 font-semibold text-gray-900 border-r border-gray-200 w-1/3"><strong>Laluan</strong></th>
<th class="py-3 px-4 font-semibold text-gray-900"><strong>Apa yang biasanya ditumpukan laporan</strong></th>
</tr>
</thead>
<tbody class="divide-y divide-gray-200">
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Laluan A</strong>: tiada pangkalan data</td>
<td class="py-3 px-4 text-gray-800">Semakan yang memerlukan pangkalan data atau pelayan, seperti Row Level Security, ditandakan Not applicable dan ditinggalkan daripada skor. Jangkakan tumpuan pada konfigurasi, binaan dan penempatan, prestasi dan keselamatan bahagian hadapan.</td>
</tr>
<tr>
<td class="py-3 px-4 text-gray-800 border-r border-gray-200"><strong>Laluan B</strong>: Supabase, fungsi, AI</td>
<td class="py-3 px-4 text-gray-800">Senarai semak penuh digunakan. Aplikasi Anda berhubung dengan Supabase daripada pelayar, jadi semakan tentang pangkalan data yang didedahkan kepada klien, seperti Row Level Security, terpakai. Baca penemuan Keselamatan dan Data &amp; Pangkalan Data dahulu, dan teliti cara log masuk melindungi setiap jadual dan fungsi pelayan.</td>
</tr>
</tbody>
</table>
</div>

<blockquote class="border-l-4 border-[#314865] bg-[#314865]/5 py-2 px-6 rounded-r-lg text-gray-900 font-medium not-italic my-6">
<p><strong>Petua:</strong> selepas membetulkan penemuan berkaitan log masuk, sahkan Anda juga telah melakukan langkah manual di bawah <strong>Left for you to do</strong>: menetapkan dua alamat dalam Supabase <strong>Authentication → URL Configuration</strong>. Semakan membaca kod Anda, bukan tetapan Supabase Anda.</p>
</blockquote>

<h3 class="text-xl font-bold text-gray-900 mb-3 mt-8">Baik untuk diketahui</h3>

<ul class="list-disc pl-6 mt-4 space-y-2">
<li>Ia tidak menggantikan imbasan keselamatan platform Anda sendiri. Teruskan menggunakannya; Production Hardening menambah lapan tonggak lain dan berfungsi pada kod daripada mana-mana sumber.</li>
<li>Laporan bukan pensijilan SOC 2. Ia ialah bukti tentang apa yang disemak dan apa yang ditemui. SOC 2 ialah perakuan daripada juruaudit bebas. Semakan SEC-03, SEC-09, PRIV-01 dan PRIV-02 merangkumi kawalan yang diperiksa oleh semakan SOC 2 dan GDPR.</li>
<li>Automasikannya. Mulakan larian dengan <code>POST /v1/projects/{id}/hardening/run</code> menggunakan token akses dengan skop <code>agents:submit</code> (membaca semakan memerlukan <code>projects:read</code>). Token boleh dihadkan kepada projek tertentu. <code>get_hardening_checklist</code> dengan <code>include_instructions</code> mengembalikan senarai semak dan peraturan penggredan melalui API atau MCP.</li>
</ul>
</section>

<section>
<h2 class="text-2xl font-bold text-gray-900 mb-4 mt-10">Petua dan Soalan Lazim</h2>
<div class="space-y-4 mt-6">
<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Laluan yang mana milik saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Anda tidak perlu memutuskan lebih awal. Selepas import, tetingkap Publish App menyatakan apa yang ditemuinya. Jika ia menyebut Supabase atau menyenaraikan fungsi pelayan, ikut Laluan B; jika tidak, Laluan A.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah data dalam aplikasi Lovable saya turut berpindah?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Jadual, peraturan dan log masuk dicipta semula dalam projek Supabase milik Anda sendiri, tetapi baris dan akaun pengguna dalam pangkalan data Lovable kekal di sana. Pangkalan data baharu bermula kosong, dan orang mendaftar semula dalam aplikasi yang dipindahkan.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Mengapa saya memerlukan kunci Anthropic?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Hanya jika fungsi aplikasi Anda menggunakan AI Lovable. AI itu hanya menjawab di dalam Lovable. Dengan kunci Anthropic Anda sendiri, permintaan yang sama dijawab oleh Claude, dan fungsi Anda tidak ditulis semula.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah Think4Ever menyimpan kunci saya?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Kunci yang Anda masukkan untuk fungsi Anda terus ke projek Supabase Anda. Think4Ever tidak menyimpannya.</p>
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
<p>Letakkan perubahan dan permintaan untuk menerbitkannya dalam satu mesej, dan ejen melakukan kedua-duanya. Terbitkan sebelum Anda meminta ujian: ejen penguji sentiasa bekerja pada aplikasi yang dalam talian.</p>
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
<p>Ya. Pilih <strong>Connect a repository</strong>, atau muat turun repositori sebagai ZIP dan pilih <strong>Upload a ZIP</strong>.</p>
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
<p>Nama pilihan Anda di thinkapp.ai dengan HTTPS, contohnya <a href="https://nutrition-calculator.thinkapp.ai" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">nutrition-calculator.thinkapp.ai</a>. Anda juga boleh menyambungkan domain sendiri di bawah <strong>Your own domain</strong>.</p>
</div>
</details>

<details class="group border border-gray-200 rounded-lg bg-white overflow-hidden">
<summary class="flex justify-between items-center font-medium cursor-pointer list-none p-4 text-gray-900 hover:bg-gray-50 transition-colors">
<span>Adakah Think4Ever bergabung dengan Lovable?</span>
<span class="transition group-open:rotate-180">
<svg fill="none" height="24" shape-rendering="geometricPrecision" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
</span>
</summary>
<div class="p-4 text-gray-600 border-t border-gray-100">
<p>Tidak. Kami menulis panduan ini untuk membantu pembina Lovable membawa aplikasi mereka ke Think4Ever dan terus mengusahakannya di sini.</p>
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
<p>Tiada yuran platform. Think Free ialah $0 dan termasuk 500 kredit, satu projek, dan Anda membawa kunci AI sendiri. Jika Anda memindahkan lebih daripada satu aplikasi, pakej kredit Think New bermula pada $25 untuk 500 kredit, dengan projek tanpa had, dan Anda hanya membayar untuk apa yang digunakan.</p>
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

<p class="mt-8 text-gray-600"><strong>Bersedia memindahkan aplikasi Anda?</strong> Mulakan secara percuma di <a href="/ms/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">think4ever.com</a>, pilih <strong>Analyze existing code</strong>, dan bawa projek Lovable Anda.</p>
</section>
