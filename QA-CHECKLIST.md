# Senarai semak ujian MyPortfolio

Gunakan salinan tempatan dengan kandungan sebenar sebelum penerbitan. Tandakan `[x]` selepas anda sendiri menyemak hasil yang dijangka. Keputusan regresi direkodkan dalam [AUDIT.md](AUDIT.md#pemulihan-reka-bentuk-premium).

## Sediakan pratonton tempatan

1. Dalam folder `MyPortfolio`, jalankan `python3 -m http.server 8000 --bind 127.0.0.1` dan buka `http://127.0.0.1:8000/`.
2. Semak dahulu dengan data semasa. Untuk menguji gambar, video atau PDF sebelum aset diluluskan, guna fail ujian dalam salinan tempatan yang berasingan. Baca [panduan membuang contoh](CONTENT-GUIDE.md#pratonton-contoh-dan-bersihkan-salinan-penerbitan) sebelum menguji salinan penerbitan.
3. Buat ujian fail hilang menggunakan laluan yang sengaja salah dalam salinan ujian. Pulihkan laluan selepas ujian. Di DevTools, gunakan tab **Console** dan **Network** untuk membezakan isu laman daripada ralat yang sengaja dicetuskan.

## Halaman utama, navigasi dan hero

- [ ] Muat semula halaman utama. Nama, gelaran dan bahagian portfolio dipaparkan. Bahagian yang belum diisi memaparkan mesej ringkas atau tersorok sepenuhnya.
- [ ] Klik logo dan setiap pautan navigasi. Pautan membuka seksyen yang tepat. Tajuk seksyen kelihatan di bawah navigasi, termasuk apabila halaman dibuka terus dengan hash seperti `#works`.
- [ ] Klik **Work**, **Skills**, **About** dan **Contact**. Pautan membawa pelawat ke bahagian yang tepat pada halaman utama atau dari kajian kes. Jika resume sah telah diisi, pautan Resume membuka PDF yang betul.
- [ ] Semak orb di sebelah nama pada desktop dan di bawah teks pada telefon. Jika foto pilihan diisi, foto yang mempunyai teks alternatif muncul di tepi orb.
- [ ] Pada lebar telefon, buka menu dan pilih pautan. Menu tertutup dan seksyen sasaran kelihatan. Buka semula dan tekan Esc. Menu tertutup dan fokus kembali kepada butang menu.

## Kad, penapis dan kajian kes

- [ ] Semak kad dengan data lengkap dan ringkas. Tajuk, kategori, tahun, status, peranan dan teknologi yang diisi muncul. Medan kosong tidak meninggalkan label kosong. Pautan **View Project** membuka kajian kes bagi kad tersebut.
- [ ] Uji **All** dan setiap penapis yang muncul dengan klik, Enter dan Space. Hanya kad kategori terpilih dipaparkan, jumlah dikemas kini dan kategori tanpa projek disorok.
- [ ] Sediakan beberapa projek ujian dengan jenis, `featured`, `order` dan `visible` yang berbeza. Projek sebenar dipaparkan sebelum contoh, projek mudah alih diutamakan dalam kumpulannya, dan `featured` mendahului nilai `order` yang lebih rendah. Draf tersembunyi.
- [ ] Buka kajian kes lengkap. Semak ringkasan, fakta, kerja sendiri dan pasukan, proses, galeri, hasil serta pautan **Back to all projects** dan navigasi projek seterusnya. Bahagian kosong disorok. Pautan seksyen seperti `#case-demo` membawa fokus ke bahagian yang wujud.
- [ ] Buka `project.html`, ID yang tidak wujud, entri `visible: false` dan sampel apabila suisnya dimatikan. Halaman memaparkan mesej projek tidak tersedia, pautan balik dan penanda `noindex`.

## Galeri imej, lightbox, zum dan leret

- [ ] Pilih beberapa thumbnail. Paparan utama, nombor, tajuk dan kapsyen berubah. Imej potret serta landskap kekal dalam ruang galeri.
- [ ] Buka lightbox melalui tetikus dan papan kekunci. Fokus berada dalam dialog. Anak panah menukar imej. Esc menutup dialog dan mengembalikan fokus kepada pembuka.
- [ ] Uji butang zum. Seret imej yang dizum, atau gunakan Shift bersama anak panah. Imej dapat dialih dalam bingkainya.
- [ ] Uji leret pada skrin sentuh. Leret mendatar menukar imej pada skala biasa dan mengalih imej apabila dizum. Semak juga orientasi melintang pada telefon.
- [ ] Semak render di bawah **All** dan **3D Modelling** dalam **Selected Works**. Pilih **3D Modelling** sebelum media diisi untuk menyemak mesej galeri kosong. Apabila render tersedia, buka lightbox dan gunakan anak panah untuk bertukar antara render dan wireframe model yang sama.

## Pemain video dan lampiran projek

- [ ] Main, jeda dan ubah kedudukan rakaman MP4 atau WebM. Kawalan natif berfungsi, video kekal dalam bingkainya, dan sari kata WebVTT boleh dipilih jika disediakan.
- [ ] Buka kajian kes dengan YouTube. Tiada iframe YouTube sebelum menekan **Load YouTube video**. Selepas dipilih, video yang betul boleh dimainkan. Uji juga pautan terus di YouTube.
- [ ] Uji pautan sumber yang diisi, termasuk GitHub, demo, App Store, Google Play dan PDF. Setiap pautan membuka destinasi yang betul. Lampiran PDF tempatan yang hilang atau rosak tidak menghasilkan butang.

## Teknologi dan profil

- [ ] Semak kategori, ikon, penerangan, konteks dan pautan teknologi kepada kajian kes. Kategori tanpa item disorok dan ikon yang hilang diganti huruf awal. Projek contoh dan tersembunyi tidak muncul dalam pautan kemahiran.
- [ ] Aktifkan satu keupayaan yang disahkan. **Development capabilities** dipaparkan, termasuk apabila senarai teknologi masih kosong.
- [ ] Semak About dengan kandungan yang dikonfigurasi dan dengan medan pilihan kosong. About memaparkan pengenalan ringkas dan latar kreatif. Butiran pekerjaan, pendidikan dan pencapaian disemak dalam versi resume awam.

## Hubungan, resume dan footer

- [ ] Buka pautan e-mel, telefon, WhatsApp dan sosial yang telah diisi. Pautan menggunakan destinasi sebenar dan medan kosong tidak menghasilkan pautan.
- [ ] Tekan **Copy email**. Papan klip menerima alamat yang betul dan mesej status muncul. Jika akses papan klip ditolak, alamat tersedia untuk disalin secara manual.
- [ ] Buka **View Resume** dan pilih **Download CV**. Semak kandungan PDF, nama fail yang diterima serta saiz dan tarikh jika tersedia. Seterusnya, cuba laluan kosong, hilang atau PDF rosak. Butang resume tidak muncul.
- [ ] Semak footer kedua-dua halaman. Nama, tahun dan pautan yang diisi betul. **Back to top** membawa pelawat ke atas halaman.

## Responsif dan kebolehcapaian

- [ ] Semak halaman utama dan kajian kes sekitar 320, 390, 768, 1024 dan 1440 px. Kad, menu, imej dan video masuk dalam lebar skrin. Ulang dengan teks atau zum 200%.
- [ ] Uji pada telefon sebenar dalam orientasi menegak dan melintang. Tiada tatal mendatar atau kawalan bertindih.
- [ ] Guna Tab dan Shift+Tab pada kedua-dua halaman. **Skip to content** memindahkan fokus ke kandungan. Fokus kelihatan pada pautan, butang, penapis dan kawalan media.
- [ ] Dengan pembaca skrin, semak struktur tajuk, nama kawalan, teks alternatif, status penapis dan urutan fokus lightbox. Teks biasa dan fokus kekal cukup jelas untuk dibaca.
- [ ] Hidupkan tetapan **Reduce motion** sebelum memuat semula. Pergerakan hiasan dan peralihan panjang berkurang, sementara tindakan masih berfungsi.

## Prestasi, SEO, fail hilang dan konsol

- [ ] Muat semula dengan cache dimatikan pada rangkaian perlahan. Fon, hero dan imej penting muncul. Imej di bawah lipatan dimuatkan apabila diperlukan. Video dan YouTube tidak bermula sendiri.
- [ ] Jalankan audit Lighthouse untuk halaman utama dan satu kajian kes dengan media sebenar. Catat keputusan, peranti, versi pelayar dan jenis sambungan supaya keputusan boleh dibandingkan.
- [ ] Semak tajuk tab, penerangan, metadata perkongsian dan data Person pada halaman utama. Kajian kes memaparkan tajuk serta penerangan projek selepas JavaScript berjalan. Uji pratonton sosial selepas URL awam tersedia.
- [ ] Uji imej kulit, tangkapan skrin, poster, ikon, logo, foto dan dokumen yang tiada. Susun atur kekal boleh digunakan dan pautan dokumen tempatan yang gagal disemak disorok. Uji juga laluan relatif daripada subfolder seperti `/MyPortfolio/`.
- [ ] Buka **Console** dan **Network** pada laluan biasa, kemudian ulang dengan fail yang sengaja hilang. Tiada pengecualian JavaScript semasa aliran biasa. Permintaan gagal dalam ujian fail hilang menghasilkan paparan ganti yang sesuai.

## Semakan manual yang masih diperlukan

- [ ] Ulang ujian dengan kandungan sebenar dalam Safari, Firefox, Chrome dan sekurang-kurangnya satu telefon iOS serta Android.
- [ ] Semak pembaca skrin, akses papan klip, aplikasi e-mel atau WhatsApp dan main balik YouTube dengan akaun serta peranti yang digunakan sendiri.
- [ ] Semak pautan dan pratonton perkongsian pada URL awam apabila langkah penerbitan sudah diluluskan.
