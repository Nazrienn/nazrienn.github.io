# MyPortfolio

MyPortfolio ialah laman portfolio Mobile Developer menggunakan HTML, CSS dan JavaScript. Tiga fail data mengawal kandungan halaman utama dan halaman kajian kes.

| Fail | Kandungan |
| --- | --- |
| [profile.js](profile.js) | Identiti, foto, pengenalan, About, hubungan, resume dan footer |
| [projects.js](projects.js) | Aplikasi mudah alih, projek permainan, galeri 3D, gambar, video, lampiran dan pautan |
| [skills.js](skills.js) | Teknologi, pautan projek berkaitan dan keupayaan pembangunan |

Mulakan dengan [Panduan kandungan dan templat Codex](CONTENT-GUIDE.md), catat maklumat yang sudah sedia dalam [Senarai semak kandungan](CONTENT-CHECKLIST.md), kemudian uji dengan [Senarai semak QA](QA-CHECKLIST.md). Semua suis contoh dimatikan secara lalai. Keluarkan rekod dan aset contoh yang tidak diperlukan daripada salinan penerbitan kerana fail sumber boleh dibaca walaupun contoh disorok.

## Tambah atau kemas kini projek

Projek dengan `sample: true` atau medan lama `placeholder: true` dilayan sebagai contoh. Untuk melihat contoh di komputer sendiri, tukar `showSampleProjects` kepada `true` dalam [projects.js](projects.js). Tukar kembali kepada `false` selepas menyemak. `visible: false` menyembunyikan projek daripada galeri dan halaman kajian kes, termasuk melalui pautan langsung.

1. Dalam `projects.js`, salin satu entri dalam senarai `projects` atau edit entri yang ada.
2. Beri projek `id` yang unik seperti `nama-projek`. Jika ID berulang, hanya rekod sah pertama digunakan. Kekalkan ID selepas pautan dikongsi. Halaman projek boleh dibuka melalui `project.html?id=nama-projek`.
3. Isi `title`, `description` dan pilih `category` daripada senarai `projectCategories` di atas fail. Tambah `group: "diploma"` untuk memaparkan projek dalam tab **Diploma Projects**. Secara lalai, projek masuk dalam tab **Work Projects**. Isi `year`, `role`, `status` dan `projectType` sekiranya berkaitan.
4. Gunakan `sample: false` untuk projek sebenar. Jika menyalin entri lama, buang `placeholder: true` atau tukar nilainya kepada `false`. Tiga projek aplikasi menggunakan tajuk generik sehingga nama dan pautan rasmi diluluskan. Projek `final-year-game-project` boleh diisi apabila butiran permainan tersedia. Fail `sample-*` yang masih ada ialah aset ujian tanpa rujukan daripada projek semasa.
5. Projek sebenar dan projek mudah alih diberi keutamaan. Dalam kumpulan yang sama, `featured: true` muncul sebelum entri lain, diikuti nilai `order` paling rendah. Projek tanpa `order` muncul selepas yang mempunyai nilai.

## Isi kandungan kajian kes

Medan di bawah boleh ditinggalkan kosong. Bahagian kajian kes dipaparkan apabila ada kandungan.

| Bahagian | Medan dalam `projects.js` |
| --- | --- |
| Maklumat projek | `year`, `role`, `status`, `platform`, `duration`, `projectType`. `platform` menerima teks atau senarai. |
| Gambaran projek | `overview`, `objectives`, `problem`, `solution` |
| Peranan dan sumbangan | `responsibilities`, `features`, `contributions`, `teamContributions` |
| Teknologi | `technologies` menerima senarai nama atau kumpulan `languages`, `frameworks`, `databases`, `apis` dan `tools`. Isi teknologi yang digunakan sahaja. |
| Proses | `process` menerima `planning`, `design`, `development`, `testing` dan `deployment`. |
| Cabaran | `challenges` ialah senarai objek. Setiap objek menerima `challenge`, `solution` dan `decision`. |
| Hasil | `outcomes`, `lessons`, `futureImprovements` |
| Pautan | `githubUrl`, `demoUrl`, `appStoreUrl`, `googlePlayUrl`, `pdfUrl` |

Tulis perenggan sebagai teks biasa, atau gunakan senarai seperti `objectives: ["Objektif pertama", "Objektif kedua"]` untuk memaparkan poin. Untuk teknologi berkumpulan, gunakan bentuk seperti `technologies: { languages: ["Nama bahasa"], tools: ["Nama alat"] }`.

## Tambah tangkapan skrin dan thumbnail

1. Simpan fail baharu dalam `images/projects/`. Gunakan laluan relatif dan padankan huruf besar serta huruf kecil dengan nama fail sebenar.
2. Tetapkan gambar kulit dalam `coverImage`. Masukkan satu objek bagi setiap tangkapan skrin dalam `galleryImages` mengikut susunan yang anda mahu. Untuk menunjukkan perubahan reka bentuk, letak dua imej bersebelahan dalam senarai dengan tajuk **Sebelum** dan **Selepas**.
3. Isi `src` dengan imej penuh dan `thumbnail` dengan versi lebih kecil. Entri tanpa thumbnail menggunakan nombor sehingga imej penuh dipilih dan dimuatkan. `src` menyokong WebP, JPG, PNG dan SVG.
4. Gunakan `alt` untuk menerangkan kandungan visual dan `title` serta `caption` untuk tajuk dan penerangan yang dipaparkan. Isi `width` dan `height` dengan dimensi sebenar apabila diketahui. `orientation` menerima `"portrait"`, `"landscape"` atau `"square"`. Gunakan `deviceFrame: true` jika mahu bingkai nipis pada imej itu.

Format lama seperti `galleryImages: ["images/skrin.webp"]` masih boleh digunakan.

Ikon pautan kedai pada halaman projek menggunakan tanda [Google Play](https://commons.wikimedia.org/wiki/File:Google_Play_2022_icon.svg) dan ikon [App Store](https://www.apple.com/app-store/).

Pilih gambar utama untuk membuka paparan skrin penuh. Gunakan anak panah kiri dan kanan untuk menukar gambar, atau leret pada skrin sentuh. Selepas zum masuk, leret atau seret untuk mengalih imej. Pengguna papan kekunci boleh tahan Shift dan gunakan anak panah untuk mengalih imej. Tekan Esc untuk menutup paparan.

```js
coverImage: { src: "images/projects/kulit.webp", alt: "Paparan utama aplikasi" },
galleryImages: [
    {
        src: "images/projects/tetapan.webp",
        thumbnail: "images/projects/tetapan-thumb.webp",
        alt: "Skrin tetapan dengan pilihan pemberitahuan",
        title: "Tetapan pemberitahuan",
        caption: "Paparan tetapan pemberitahuan.",
        orientation: "portrait",
        width: 420,
        height: 720,
    },
],
```

## Tambah video, sari kata dan PDF

- Simpan MP4 dan WebM dalam `videos/projects/`. Tambah satu objek bagi setiap video dalam `videos` dengan `type: "mp4"` atau `"webm"`. Isi `poster` dengan laluan imej paparan awal, jika ada.
- Untuk YouTube, gunakan `type: "youtube"` dan tampal pautan video dalam `src`. Pemain dimuatkan apabila pelawat memilih **Load YouTube video**. Guna pelayan tempatan untuk menguji embed seperti pada GitHub Pages.
- Untuk LinkedIn, gunakan `type: "linkedin"` dan salin URL daripada kod **Embed this post** ke dalam `src`. Pratonton embed melalui pelayan tempatan. Apabila HTML dibuka terus dari sistem fail, klik **Open on LinkedIn**.
- Untuk Google Drive, gunakan `type: "drive"` dan salin pautan perkongsian video ke dalam `src`. Pratonton pemain melalui pelayan tempatan. Apabila HTML dibuka terus dari sistem fail, klik **Open in Google Drive**.
- Simpan sari kata dalam format WebVTT (`.vtt`). Masukkan setiap trek di bawah `captions` untuk MP4 atau WebM, dengan `srcLang` seperti `"ms"` dan `label` seperti `"Bahasa Melayu"`. Tetapkan `default: true` pada satu trek jika mahu memaparkannya secara lalai. Untuk YouTube, urus sari kata melalui YouTube Studio.
- Simpan PDF baharu dalam `documents/projects/` dan isi `pdfUrl`. Gunakan pelayan tempatan untuk menyemak lampiran projek dan sijil. Laman menyemak fail tempatan sebelum menambah pautan. Uji sendiri pautan ke hos luar. Medan video lama `videoMp4` dan `youtubeUrl` masih berfungsi.

```js
videos: [
    {
        type: "mp4",
        src: "videos/projects/demo.mp4",
        poster: "images/projects/demo-poster.webp",
        title: "Demo tetapan",
        description: "Rakaman aliran pemberitahuan.",
        orientation: "portrait",
        captions: [
            { src: "videos/projects/demo-ms.vtt", srcLang: "ms", label: "Bahasa Melayu" },
        ],
    },
    {
        type: "youtube",
        src: "https://www.youtube.com/watch?v=ID_VIDEO_ANDA",
        title: "Demo penuh di YouTube",
        orientation: "landscape",
    },
],
pdfUrl: "documents/projects/dokumentasi.pdf",
```

## Isi galeri 3D dan projek permainan

Tambah satu objek dalam `modellingProjects` di `projects.js` bagi setiap model. Simpan render dan wireframe dalam subfolder pilihan di `images/projects/`, contohnya `images/projects/3d/`. Gunakan laluan fail sebenar dalam `images` dan `wireframes`. Medan `description` dan senarai `wireframes` ialah pilihan. Model yang tersedia muncul di bahagian **3D Modelling** dalam tab **Diploma Projects**. Tekan pratonton model untuk membuka render dan wireframe dalam lightbox.

```js
{
    id: "id-model",
    title: "Tajuk model",
    description: "",
    images: [{ src: "images/projects/3d/nama-render.webp", alt: "Jelaskan sudut dan kandungan render" }],
    wireframes: [],
},
```

Untuk permainan, kemas kini `title`, `description`, `contributions` dan `technologies` pada `final-year-game-project`. Masukkan enjin permainan serta alat yang digunakan dalam `technologies`, tangkapan skrin dalam `galleryImages` dan video dalam `videos`. Kekalkan ID yang sama supaya pautan terus berfungsi.

## Kecilkan saiz fail dan semak bahan syarikat

- Untuk tangkapan skrin, cuba WebP pada kualiti 75–85 dan thumbnail dengan sisi terpanjang sekitar 160–240 piksel. Semak teks pada saiz paparan sebenar dan guna WebP tanpa kehilangan kualiti atau PNG jika teks halus perlu lebih tajam.
- Untuk rakaman skrin, cuba 24–30 fps dengan sisi terpanjang sekitar 1080–1440 piksel. Untuk MP4 H.264, CRF 22–25 ialah titik mula. Untuk WebM VP9, cuba CRF 28–34. Pendekkan bahagian menunggu dan semak semula kebolehbacaan teks selepas mampatan.
- Terbitkan bahan syarikat hanya dengan kebenaran. Guna data ujian dan semak setiap bingkai, audio, sari kata serta metadata. Buang nama pelanggan, e-mel, kunci API, URL dalaman dan bahan sulit daripada fail eksport sebelum komit.

## Tambah kemahiran dan keupayaan pembangunan

Kemas kini [skills.js](skills.js) untuk mengisi bahagian **Technical Skills** pada halaman utama.

1. Salin satu entri daripada senarai `skills`. Beri `id` unik, isi `name` dengan nama teknologi sebenar, dan tulis cara anda menggunakannya dalam `description`. Masukkan konteks tambahan dalam `experienceContext` jika berkaitan.
2. Pilih `category` daripada kunci dalam `skillCategories` untuk stack kerja atau `exploredSkillCategories` untuk alat akademik dan kreatif di bawah Publishing. Ubah susunan kategori dengan menyusun semula senarai itu. Dalam satu kategori, kemahiran `featured: true` muncul dahulu, diikuti mengikut nilai `order` daripada yang terendah. Kategori muncul apabila ada sekurang-kurangnya satu kemahiran yang dipaparkan.
3. Isi `icon` dengan laluan fail tempatan dalam `images/tech/` untuk meletakkan logo atau ikon di sebelah nama dalam kategori pilihan. Jika fail gagal dimuatkan, huruf awal dipaparkan. Untuk menambah pautan dokumentasi, isi `documentationUrl`.
4. Masukkan ID kajian kes dalam `relatedProjectIds`. Pautan **Used in** muncul untuk projek sebenar yang boleh dipaparkan dalam `projects.js`.
5. Tetapkan `sample: false` untuk kemahiran yang telah anda sahkan. Gunakan `visible: false` untuk menyembunyikan satu entri. Untuk pratonton di komputer sendiri, tetapkan `showSampleSkills: true` dan muat semula laman. Matikan suis selepas semakan dan keluarkan entri contoh daripada salinan penerbitan.

Aset logo dalam Technical Skills berasal daripada [Flutter](https://flutter.dev/brand), [FlutterFlow](https://docs.flutterflow.io/), [Firebase](https://firebase.google.com/brand-guidelines), [Git](https://git-scm.com/community/logos), [Google Cloud](https://cloud.google.com/icons), [Google Identity](https://developers.google.com/identity/branding-guidelines), [Laravel](https://github.com/laravel/art), [Google Play Console](https://play.google.com/store/apps/details?id=com.google.android.apps.playconsole) dan [ikon Apple dalam Simple Icons](https://github.com/simple-icons/simple-icons/blob/develop/icons/apple.svg). Logomark Git ialah karya Jason Long di bawah [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).

Aset untuk kategori akademik dan kreatif terdiri daripada [ikon Unreal Engine](https://github.com/simple-icons/simple-icons/blob/develop/icons/unrealengine.svg) dan [Unity](https://github.com/simple-icons/simple-icons/blob/develop/icons/unity.svg) daripada Simple Icons, serta ikon produk daripada [Maxon](https://www.maxon.net/en/about-maxon/branding) dan [Adobe](https://www.adobe.com/products/premiere.html).

Contoh struktur satu entri dengan medan pilihan kosong

```js
{
    id: "id-kemahiran-anda",
    name: "Nama teknologi anda",
    category: "mobile-development",
    icon: "",
    description: "Terangkan cara anda menggunakan teknologi ini.",
    experienceContext: "",
    relatedProjectIds: [],
    documentationUrl: "",
    featured: false,
    order: 10,
    visible: true,
    sample: true,
},
```

Untuk menambah keupayaan pada **Development capabilities**, gunakan senarai `developmentCapabilities` dalam fail yang sama. Isi `id`, `title` dan `description`, serta `icon` dan `order` jika perlu. Untuk menerbitkan entri yang telah anda sahkan, tetapkan `confirmed: true`, `sample: false` dan `visible: true`. Bahagian ini muncul selepas ada sekurang-kurangnya satu keupayaan yang disahkan.

## Kemas kini profil dan About

Isi `introduction` dan `biography` dalam [profile.js](profile.js) untuk panel **Background** dalam tetingkap **About Me**. Untuk panel **Outside of Work**, tambah kumpulan dalam `interests` dengan nama kumpulan dalam `label` dan senarai hobi dalam `items`. Maklumat kerja, pendidikan, latihan dan anugerah yang terperinci sesuai disimpan dalam versi resume untuk orang awam.

Simpan foto pilihan dalam `images/hero/` dan senaraikan dalam `personalProfile.heroImages` di [profile.js](profile.js), contohnya `{ src: "images/hero/foto.webp", alt: "Potret Nazrin Nazari" }`. Susunan gambar dirawak setiap kali halaman dimuatkan. Setiap gambar bergerak perlahan ke destinasi rawak dalam ruang hero. Klik gambar untuk membawa gambar itu ke lapisan depan. Butang **Pause** menghentikan gerakan.

## Tambah gambar Training & Mentoring

Simpan gambar dalam `images/training/` dan masukkan laluannya ke dalam senarai mengikut topik dalam `trainingPhotos` di [profile.js](profile.js). Contohnya, isi `flutterflow` dengan `[{ src: "images/training/flutterflow-01.webp", alt: "Sesi latihan FlutterFlow" }]`. Setiap gambar mendapat satu slaid. Topik dengan senarai kosong memaparkan kad sementara.

## Kemas kini Contact dan footer

Semua butiran hubungan dan resume diurus dalam [profile.js](profile.js). Pelawat boleh membukanya dengan menekan **Contact** dalam menu atas pada halaman utama dan halaman projek.

### Tambah e-mel dan pautan profesional

1. Isi `contactInformation.email` dengan alamat e-mel profesional. Butang e-mel membuka aplikasi mel.
2. Isi `phone` jika nombor itu sesuai untuk paparan umum. Untuk WhatsApp, isi `whatsapp` dengan nombor antarabangsa termasuk kod negara. Laman menggunakan digit nombor itu untuk membina pautan WhatsApp.
3. Tambah satu objek dalam `socialProfiles` bagi setiap profil LinkedIn, GitHub atau platform lain. Gunakan `platform` untuk nama, `url` untuk pautan penuh yang bermula dengan `https://`, dan `order` untuk susunan. `icon` boleh menunjuk ke fail ikon tempatan dalam `images/contact/`, manakala `description` ialah keterangan ringkas pilihan. Ikon LinkedIn menggunakan [logo LinkedIn](https://brand.linkedin.com/in-logo).
4. Padam entri sosial atau tetapkan `visible: false` untuk menyembunyikannya. `contactInformation.visible: false` menyembunyikan e-mel, telefon, WhatsApp yang dijana daripada nombor, lokasi dan status. Pautan sosial dalam `socialProfiles` mempunyai tetapan keterlihatan sendiri.
5. Untuk lokasi dan status, isi teks yang mahu dikongsi. Nilai `null` menggunakan medan awam yang sepadan dalam `personalProfile`. Guna rentetan kosong untuk menyembunyikan medan itu dalam Contact.

### Tambah atau ganti resume PDF

Untuk pautan Google Drive, isi `resumeInformation.url` dengan pautan perkongsian. Butang **Resume** dalam tetingkap Contact akan membukanya dalam tab baharu.

1. Simpan PDF yang sesuai untuk umum dalam `documents/resume/` dan padankan nama fail, termasuk huruf besar dan kecil, dengan `resumeInformation.filePath`. Contoh laluan ialah `documents/resume/Nazrin-Nazari-Resume.pdf`.
2. Pilih `downloadFilename` untuk nama fail yang diterima pelawat. `lastUpdated` dan `fileSize` ialah pilihan. Apabila pelayan membekalkan saiz PDF, laman menggunakan saiz sebenar itu.
3. Jalankan pelayan tempatan seperti dalam bahagian **Semak di pelayar** dan buka laluan PDF terus dalam pelayar. Pastikan PDF yang betul muncul, kemudian uji **View Resume** dan **Download CV** di bahagian Contact. Melalui pelayan web, pautan muncul selepas laluan fail berjaya disemak. Jika anda membuka laman melalui `file://`, pelayar boleh mengikuti pautan PDF tetapi pemeriksaan kewujudan fail perlu dibuat melalui pelayan tempatan.
4. Untuk menyembunyikan resume, gunakan `resumeInformation.visible: false`. Panel dan butang PDF hanya dipaparkan selepas laluan disemak melalui pelayan tempatan.

Sediakan versi resume untuk paparan umum. Semak butiran hubungan, alamat rumah, nombor pengenalan, kandungan sulit syarikat, anotasi dan metadata PDF sebelum meletakkannya dalam folder projek. Fail awam dan medan dalam JavaScript boleh dibaca pelawat walaupun elemen disorok pada halaman. Simpan bahan peribadi di luar folder dan repositori awam.

### Edit footer

Ubah `footerInformation.copyrightName` untuk nama hak cipta dan `credit` untuk teks kredit pilihan. Nama hak cipta menggunakan nama daripada `personalProfile` jika kosong, dan tahun mengikut tarikh pelayar. Gunakan `footerInformation.visible: false` untuk menyembunyikan footer pada kedua-dua halaman.

## Selenggara hero dan maklumat carian

- Ubah `personalProfile.name`, `title`, `location` dan `languages` dalam [profile.js](profile.js). Susunan gambar muncul di sebelah nama pada desktop dan di bawah teks pada skrin kecil. Pautan Resume muncul selepas PDF disemak.
- Gunakan penerangan ringkas yang tepat pada `project.description`. Halaman kajian kes menggunakan tajuk dan penerangan itu untuk tab pelayar serta metadata perkongsian selepas JavaScript dijalankan. Jika identiti portfolio berubah, selaraskan tajuk dan metadata awal dalam `index.html` serta metadata lalai dalam `project.html`.
- `publishPersonSchema` dalam `profile.js` mengawal penanda Person pada halaman utama. Ia menggunakan nama serta gelaran daripada profil. Favicon berada di `favicon.svg`, dan Space Grotesk serta Inter disimpan dalam `fonts/` bersama lesen masing-masing.
- Selepas URL awam dan laluan repositori disahkan dalam Step 4, sediakan URL kanonik bagi halaman yang boleh diindeks, `robots.txt`, `sitemap.xml` dan URL imej perkongsian yang sebenar. Semak setiap pautan kajian kes di URL awam. Sesetengah perangkak perkongsian membaca HTML awal sahaja, jadi pratonton kajian kes mungkin memaparkan tajuk am. Untuk pratonton unik pada platform sedemikian, pertimbangkan menjana HTML statik untuk setiap kajian kes sambil terus mengurus data daripada `projects.js`. [Panduan JavaScript SEO daripada Google](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

Lihat [AUDIT.md](AUDIT.md) untuk dapatan sebelum dan selepas, skop ujian dan senarai kandungan yang masih diperlukan.

## Semak di pelayar

Jalankan arahan ini dalam folder projek jika Python tersedia. Pratonton melalui pelayan tempatan membolehkan pemeriksaan lampiran dan lebih hampir dengan cara GitHub Pages berfungsi.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Buka `http://127.0.0.1:8000/`. Pilih **View Project** apabila galeri mempunyai kandungan. Struktur fail dan laluan relatif yang sama boleh digunakan pada GitHub Pages.
