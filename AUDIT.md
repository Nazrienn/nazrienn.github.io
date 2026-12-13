# Audit MyPortfolio · Step 3K

## Dapatan awal

Audit meliputi halaman utama, kajian kes dan paparan yang bergantung pada data. Setiap seksyen disemak, termasuk navigasi, hero, galeri projek, media, kemahiran, About, kerjaya, pendidikan, sijil, Contact, resume dan footer.

| Bahagian | Dapatan sebelum perubahan | Pembetulan |
| --- | --- | --- |
| Navigasi dan hero | Navigasi telefon mengambil dua baris setinggi 132 px pada lebar 320–430 px. Teks hero bermula pada opasiti sifar. Orb dan penunjuk skrol meneruskan enam animasi berulang. | Navigasi menggunakan permukaan navy legap dan menu ringkas pada skrin kecil. Hero memaparkan nama, peranan dan tindakan utama serta-merta. Foto menggunakan data profil jika tersedia. |
| Projek terpilih | Enam projek contoh muncul bersama penapis secara lalai. Imej kulit menggunakan `object-fit: cover`, yang boleh memotong bahagian atas dan bawah tangkapan skrin potret. | Projek sebenar dipaparkan dahulu, dengan keutamaan untuk mobile. Contoh hanya muncul dalam mod pratonton. Imej kulit menggunakan `contain` dan penapis muncul apabila ada projek untuk ditapis. |
| Kajian kes dan media | Tajuk tab sudah dinamik. Metadata penerangan tiada dan nama aksesibel thumbnail menggunakan nombor berbeza daripada label visual. Galeri potret, kawalan 44 px dan lightbox sudah berfungsi. | Metadata mengikuti projek, thumbnail berkongsi label nombor dengan paparan visual, dan navigasi projek menggunakan permukaan yang lebih ringkas. Fungsi galeri, zum, leretan dan pemain video diteruskan. |
| Skills, About dan pengalaman | Kandungan sudah berpunca daripada data berpusat, tetapi jarak, sempadan dan radius diulang merentas seksyen. Beberapa bahagian mempunyai ruang yang besar sebelum kandungan ringkas. | Lebar, jarak, fon, radius dan sempadan menggunakan token CSS bersama. Pengenalan About menyambung cerita hero. Rekod pendidikan, sijil dan keupayaan pilihan masih berdasarkan data yang disahkan. |
| Contact, resume dan footer | Panel resume kosong menambah satu permukaan dan ruang yang berasingan. Data awam sebenar masih kosong. | Panel muncul apabila ada laluan PDF. Butang resume muncul selepas pengesahan fail melalui pelayan web. Footer mengekalkan laluan bersama serta sasaran sentuhan yang lebih besar pada telefon. |

## Responsif dan kebolehcapaian

- Pada teks 200% dan lebar 320 px, logo bertindih dengan butang menu apabila Contact turut berada di baris atas. Contact kini berada dalam menu yang sama pada telefon. Menu ditutup selepas pilihan dibuat atau apabila Escape ditekan. Escape mengembalikan fokus ke butang menu.
- Kedua-dua halaman mempunyai pautan langkau ke kandungan. Fokus kelihatan pada tindakan utama, menu, pautan seksyen dan kawalan media. Nombor thumbnail aktif kekal tersedia kepada teknologi bantuan melalui `aria-current`.
- Halaman utama dan kajian kes disemak pada 320, 375, 390, 430, 768, 1024, 1440 dan 1920 px. Teks 200% diuji pada halaman utama di semua lebar itu, serta pada kajian kes dan lightbox pada 320 px. Ukuran semakan tidak mengesan limpahan mendatar dalam keadaan yang diuji.
- `prefers-reduced-motion` menghentikan skrol lancar dan peralihan pilihan. Galeri kekal boleh digunakan melalui anak panah, papan kekunci dan leretan.

## Prestasi

- Fail HTML halaman utama turun daripada 14,454 kepada 7,885 bait selepas SVG hero dikeluarkan. CSS turun daripada 45,079 kepada 43,632 bait. Tiada animasi hero berulang.
- Inter dan Space Grotesk menggunakan dua fail WOFF2 berubah berat yang disimpan secara tempatan, berjumlah 70,580 bait. Kedua-dua fon dimuat awal dan menggunakan `font-display: swap`. [Lesen Inter](https://github.com/google/fonts/blob/main/ofl/inter/OFL.txt) dan [lesen Space Grotesk](https://github.com/google/fonts/blob/main/ofl/spacegrotesk/OFL.txt) disertakan dalam `fonts/`.
- Foto hero menggunakan pemuatan segera jika tersedia. Imej di luar paparan terus menggunakan pemuatan malas. Ruang awal untuk galeri dinamik dan nisbah gambar kulit kajian kes mengurangkan anjakan semasa pemuatan. MP4/WebM terus menggunakan kawalan asli, dan pemain YouTube dimuat hanya atas pilihan pelawat.
- Lima imej WebP sedia ada berjumlah 67,326 bait. Imej terbesar ialah 34,970 bait. Kekalkan fail asal dan sediakan versi web serta thumbnail jika foto atau tangkapan skrin baharu jauh lebih besar daripada ruang paparannya.

## SEO dan pratonton perkongsian

- Kedua-dua halaman mempunyai tajuk, deskripsi, favicon SVG dan metadata teks Open Graph serta Twitter. Halaman kajian kes mengemas kini tajuk dan deskripsi mengikut ID. ID salah, projek tersembunyi dan contoh dalam pratonton mendapat `noindex` selepas JavaScript berjalan.
- Penanda Person boleh dimatikan dalam `profile.js`. Ia menggunakan nama dan gelaran daripada profil.
- Pratonton sosial yang membaca HTML awal boleh memaparkan maklumat kajian kes am. Google boleh memproses metadata yang ditambah oleh JavaScript, tetapi masa perenderan dan sokongan perangkak lain berbeza. Status HTTP halaman dengan ID salah masih ditentukan oleh hos statik, jadi halaman menggunakan `noindex` bersama mesej yang jelas. [Panduan JavaScript SEO daripada Google](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- URL awam belum disahkan. Sediakan URL kanonik, `robots.txt`, `sitemap.xml`, URL Open Graph dan imej perkongsian rasmi dalam Step 4 selepas alamat dan laluan repositori diketahui.

## Keputusan Lighthouse

Lighthouse 13.8.0 dan Chrome Headless digunakan dengan tetapan mudah alih lalai pada pelayan tempatan. Setiap baris ialah satu larian makmal. Kedua-dua larian perbandingan galeri menggunakan koleksi contoh yang sama. Untuk kajian kes selepas, salinan ujian sementara menguji kandungan contoh yang sama sebagai entri biasa bagi mengukur SEO halaman yang boleh diindeks. Projek contoh sebenar kekal disorok secara lalai.

| Halaman | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | Pemindahan |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Halaman utama sebelum | 87 | 100 | 96 | 91 | 1.85 s | 3.83 s | 0.000 | 216.2 KiB |
| Halaman utama selepas, konfigurasi setara | 100 | 100 | 100 | 100 | 1.05 s | 1.05 s | 0.000 | 211.4 KiB |
| Kajian kes sebelum | 96 | 100 | 96 | 91 | 1.87 s | 2.47 s | 0.017 | 237.0 KiB |
| Kajian kes selepas, salinan boleh indeks | 99 | 100 | 100 | 100 | 1.05 s | 1.95 s | 0.000 | 239.8 KiB |
| Halaman utama akhir, contoh disorok | 99 | 100 | 100 | 100 | 1.05 s | 2.10 s | 0.000 | 176.9 KiB |

FCP ialah masa kandungan pertama kelihatan, LCP ialah masa elemen kandungan terbesar kelihatan, dan CLS ialah ukuran anjakan susun atur. Larian akhir melaporkan tiada ralat konsol dan tiada kegagalan padanan label thumbnail. Larian sebelum merekodkan 404 untuk favicon serta ketiadaan meta description. Ukuran makmal boleh berubah antara larian dan berbeza daripada prestasi selepas penerbitan.

## Ujian fungsi dan batasannya

- Pelayaran desktop dan mudah alih, pautan langkau, buka/tutup menu, fokus selepas Escape, penapis projek, ID salah dan ID tersembunyi, pautan projek berkaitan, kemahiran serta garis masa kerjaya.
- Galeri potret, imej hilang, leretan melalui emulasi sentuh Chrome, lightbox, zum, pan, pemulihan fokus dan main balik MP4.
- Pautan e-mel, status salinan dan pilihan salin manual melalui simulasi papan klip. PDF ujian dibuka dalam tab baharu dan dimuat turun dengan nama yang betul. Laluan PDF hilang, pautan footer dan Back to Top turut disemak.
- Ujian menggunakan pelayan tempatan dengan laluan subfolder seperti struktur repositori. Tiada pengecualian JavaScript dikesan dalam semakan fungsi akhir. Fail media yang sengaja dihilangkan dalam salinan ujian menghasilkan respons 404 yang dijangka untuk menguji paparan gantian.
- Skor automatik tidak menggantikan audit WCAG penuh. Semakan ini belum meliputi pembaca skrin, pelayar lain atau peranti fizikal. WebM dan penstriman YouTube langsung tidak diuji semula dalam langkah ini. E-mel, profil sosial, resume dan data kerjaya sebenar belum diberikan. Pratonton sosial langsung dan pengindeksan hanya boleh disemak selepas URL awam tersedia.

## Fail dan aset

- `index.html`, `project.html` dan `style.css` untuk struktur, reka bentuk, navigasi dan metadata.
- `script.js`, `profile-section.js`, `project-details.js`, `project-media.js` dan `contact-footer.js` untuk tingkah laku dan paparan dinamik.
- `projects.js` dan `profile.js` untuk keterlihatan contoh, pengenalan hero dan tetapan Person.
- `favicon.svg`, dua fail WOFF2 dan dua lesen dalam `fonts/` ialah aset baharu. `README.md` dikemas kini dan audit ini ditambah.

## Kandungan yang masih diperlukan sebelum penerbitan

- [ ] Projek sebenar, terutama aplikasi mudah alih, dengan peranan, sumbangan, teknologi, tangkapan skrin dan kebenaran untuk dikongsi. Tambah teks alternatif dan kapsyen media yang tepat.
- [ ] Teknologi serta keupayaan yang disahkan. Kaitkan tuntutan kemahiran dengan kajian kes sebenar apabila sesuai.
- [ ] Foto profil yang diluluskan, dan maklumat pilihan seperti lokasi umum atau matlamat kerjaya jika mahu dikongsikan.
- [ ] Rekod kerja, pendidikan, sijil dan pencapaian yang boleh disahkan serta dikongsi.
- [ ] Alamat e-mel profesional, profil sosial dan resume PDF yang sesuai untuk umum. Semak fail, metadata dan butiran sensitif sebelum menerbitkan.
- [ ] URL akhir, imej perkongsian yang diluluskan dan semakan pautan pada pelayar serta peranti sasaran sebelum penerbitan.

## Step 3L · Persediaan kandungan

Audit kandungan mengenal pasti medan personalisasi dan keadaan kosong yang perlu dikemaskan sebelum data sebenar dimasukkan.

| Bahagian | Pembetulan |
| --- | --- |
| Projek | `status` dipaparkan pada kad dan kajian kes. `order` menyusun projek selepas keutamaan sedia ada. `sample` dan medan lama `placeholder` berfungsi pada kedua-dua halaman. ID kosong dan rekod sah kedua dengan ID sama diabaikan. Penapis kategori hanya muncul apabila kategori mempunyai projek yang boleh dipaparkan. |
| Profil dan kerjaya | Draf biografi yang belum disahkan dikosongkan. `personalProfile.achievements` menerima pencapaian yang disahkan. Jika ada pendidikan atau sijil, bahagian kerjaya terus menggunakan kandungan itu walaupun tiada rekod kerja. |
| Kemahiran dan hubungan | Keupayaan sahaja boleh mengisi bahagian kemahiran tanpa mesej kosong. Panel hubungan beralih kepada satu lajur jika hanya panel resume yang diisi. |
| Lampiran | Resume, PDF projek dan sijil PDF dihoskan pada laman yang sama diperiksa melalui tandatangan PDF sebelum pautan dipaparkan. Pautan lampiran sijil imej hanya muncul jika fail tempatan boleh dicapai. Entri cabaran yang kosong diabaikan agar kajian kes terus dipaparkan. |
| Sumber kandungan dan media | Nama untuk tajuk tab kajian kes diambil daripada profil. Semua sembilan folder media yang diminta sudah wujud. Fail media asal dan suis contoh lalai dikekalkan. [Panduan kandungan](CONTENT-GUIDE.md) menerangkan cara menyediakan salinan penerbitan tanpa rekod dan aset contoh yang tidak diperlukan. |

### Regresi yang dijalankan

- Semua fail JavaScript lulus `node --check`. Ujian pelayar menggunakan Chrome Headless, pelayan tempatan dan subfolder seperti hos GitHub Pages. Salinan data ujian sementara digunakan untuk menyemak paparan kandungan, pautan dan keadaan kosong.
- Halaman utama dan kajian kes diperiksa pada 320, 375, 390, 430, 768, 1024, 1440 dan 1920 px. Pada halaman utama, teks 200% tidak menyebabkan limpahan mendatar pada lebar yang diuji. Tetapan kurang gerakan dan menu mudah alih turut disemak.
- Pautan navigasi dan langkau kandungan, fokus papan kekunci, penapis termasuk kategori kosong, status dan susunan projek, draf, ID tidak sah, kedua-dua penanda contoh, serta `noindex` disemak. Pautan kemahiran dan kerjaya mengecualikan projek contoh dan draf.
- Galeri, imej yang hilang, leretan sentuh melalui emulasi, lightbox, zum, alihan imej dan pemulihan fokus disemak. MP4 ujian boleh dimainkan pada Chrome.
- Pencapaian disahkan, paparan ganti foto, sijil, keupayaan, keadaan resume sahaja, pautan e-mel serta salin e-mel melalui simulasi papan klip disemak. Resume ujian dibuka dalam tab baharu dan fail muat turun sepadan dengan PDF asal. Fail PDF hilang dan fail teks dengan sambungan `.pdf` tidak menghasilkan pautan. Dalam regresi lengkap, konsol hanya merekodkan permintaan yang sengaja gagal semasa ujian fail hilang dan tiada pengecualian JavaScript.

### Batasan dan semakan seterusnya

- Pemeriksaan tandatangan mengesan jenis asas PDF. Buka dan semak keseluruhan dokumen selepas diisi. Lampiran yang dibuka melalui `file://` perlu diperiksa melalui pelayan tempatan. Pautan luar perlu disahkan secara manual pada destinasi sebenar.
- Ujian ini menggunakan emulasi Chrome. Peranti fizikal, Safari, Firefox, pembaca skrin, papan klip sistem, WebM dan penstriman YouTube langsung masih perlu disemak. Ulang audit prestasi dan pratonton perkongsian apabila media sebenar serta URL awam tersedia.
- [Senarai semak kandungan](CONTENT-CHECKLIST.md) dan [senarai semak QA](QA-CHECKLIST.md) mengekalkan tugas manual terbuka sehingga selesai disemak dengan kandungan sebenar.

## Reka bentuk editorial dan profil sebenar

- Halaman utama menggunakan navigasi Work, About dan Contact serta pengenalan ringkas. Orb dan hiasan daripada versi terdahulu telah dikeluarkan. Empat projek berasaskan data mengisi Selected Works. Projek aplikasi menggunakan nama generik dan projek permainan hanya memaparkan maklumat akademik yang diketahui.
- Galeri 3D berkongsi lightbox dengan kajian kes. Penapis, pautan kajian kes, galeri tangkapan skrin, video dan pemeriksaan PDF terus menggunakan fail data dan JavaScript sedia ada. Gambar dan pautan pilihan muncul apabila dikonfigurasi.
- Chrome Headless mengesahkan halaman utama dan kajian kes pada lebar 320 hingga 1920 px, termasuk skala teks 200%. Semakan turut meliputi navigasi papan kekunci, penapis, kajian kes yang sah dan tidak wujud, galeri 3D dengan wireframe, lightbox, zum, leret melalui emulasi sentuh, MP4, muat turun PDF dan keadaan fail hilang.
- Media dan butiran hubungan untuk ujian digunakan dalam salinan tempatan yang berasingan. Pengaktifan YouTube dan penyalinan e-mel diuji melalui simulasi. WebM, penstriman YouTube langsung, pembaca skrin, Safari, Firefox dan telefon fizikal masih perlu disemak bersama kandungan akhir.

## Pemulihan reka bentuk premium

- Hero menggunakan orb asal dan navigasi terapung. Galeri kembali kepada kad navy berbingkai dengan penapis dan peralihan lembut. About diringkaskan kepada kerja mudah alih serta latar Game Design dan minat 3D. Maklumat kerjaya terperinci dikeluarkan daripada halaman dan sumber profil awam untuk versi resume yang diluluskan kelak.
- Chrome Headless mengesahkan susun atur dan teks 200% pada lebar 320 hingga 1920 px, tetapan kurang gerakan, penapis, navigasi papan kekunci dan keempat-empat kajian kes. Salinan ujian mengesahkan lightbox projek dan 3D, wireframe, zum, leret melalui emulasi, MP4 serta muat turun PDF, termasuk paparan apabila fail hilang. Pengaktifan YouTube dan papan klip diuji melalui simulasi.
