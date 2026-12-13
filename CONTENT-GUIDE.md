# Panduan mengisi MyPortfolio

Gunakan panduan ini apabila kandungan sebenar sudah tersedia. MyPortfolio membaca maklumat daripada `profile.js`, `projects.js` dan `skills.js`. Biasanya, anda hanya perlu mengemas kini fail data dan meletakkan media dalam folder sedia ada.

## Cara menggunakan templat

- Salin objek ke dalam senarai yang dinyatakan. Pisahkan objek dengan koma. Kekalkan ID sedia ada semasa mengedit supaya pautan projek terus berfungsi.
- Isi medan wajib dahulu. Biarkan medan teks pilihan sebagai `""`, senarai pilihan sebagai `[]`, dan gambar pilihan sebagai `null`.
- Gunakan laluan relatif seperti `images/projects/nama-projek/skrin-utama.webp`. Ejaan dan huruf besar atau kecil perlu sama dengan nama fail sebenar.
- Templat contoh disediakan sebagai draf. Paparkan hanya kandungan yang anda telah semak dan dibenarkan untuk dikongsi. Jangan masukkan maklumat peribadi atau sulit dalam fail JavaScript walaupun entri itu disorok.

## A. Profil peribadi

**Sediakan** nama, gelaran, pengenalan ringkas, biografi dan foto yang diluluskan. Sunting objek `personalProfile` dalam `profile.js` dan letakkan foto di `images/profile/`. Nama dan gelaran membentuk identiti asas laman. Foto, lokasi dan status ketersediaan ialah pilihan.

```js
const personalProfile = {
    name: "Nazrin Nazari",
    title: "Mobile Application Developer",
    image: null,
    location: "",
    languages: "",
    introduction: "",
    biography: "",
    availability: "",
};
```

Isi `image` dengan `{ src: "images/profile/foto.webp", alt: "Potret Nazrin Nazari" }` selepas foto tersedia. Kemas kini medan dalam objek yang sama. Untuk menarik balik foto atau maklumat pilihan, kosongkan medan yang berkaitan. E-mel, resume dan pautan sosial diurus secara berasingan dalam bahagian K dan L.

**Prompt Codex**

> Kemas kini `personalProfile` menggunakan nama, gelaran, teks dan fail foto yang saya berikan. Kekalkan reka bentuk, kosongkan medan pilihan yang saya minta buang, dan semak paparan hero serta About.

## B. Pengalaman profesional

Sediakan jawatan, syarikat, tempoh dan sumbangan yang boleh dikongsi. Ringkaskan haluan kerja dalam `personalProfile.introduction`. Simpan garis masa dan tanggungjawab terperinci dalam dokumen resume di luar folder laman sehingga versi PDF awam siap disemak.

**Prompt Codex**

> Gunakan pengalaman yang saya berikan untuk mengemas kini satu perenggan pendek dalam About. Tinggalkan butiran jawatan, tarikh dan tanggungjawab untuk resume.

## C. Pendidikan

Sediakan kelayakan, institusi dan tarikh tamat untuk resume. Gunakan `personalProfile.biography` untuk latar kreatif yang berkaitan. Isi kajian kes projek akademik dalam `projects.js` apabila tajuk, sumbangan dan media sudah tersedia.

**Prompt Codex**

> Ringkaskan latar Game Design saya dalam About. Gunakan butiran projek yang saya sahkan untuk kajian kes permainan.

## D. Sijil, anugerah dan latihan

Sediakan nama acara atau kelayakan, penganjur dan tarikh yang sah untuk resume. Masukkan latihan yang boleh dikongsi dengan status yang tepat. Simpan sumber asal di luar salinan penerbitan dan masukkan hanya versi PDF awam dalam `documents/resume/`.

**Prompt Codex**

> Semak bahawa sijil, anugerah dan latihan yang saya berikan direkodkan dengan tepat dalam resume. Ringkaskan latar profesional pada halaman utama.

## E. Kemahiran teknikal dan keupayaan

**Sediakan** nama teknologi, kategori, cara anda menggunakannya dan projek yang menyokongnya. Tambah objek dalam `skills` di `skills.js`. Ikon pilihan berada dalam `images/tech/`. ID, nama dan satu kunci dalam `skillCategories` diperlukan. Dokumentasi, ikon dan projek berkaitan ialah pilihan.

```js
{
    id: "id-kemahiran",
    name: "",
    category: "mobile-development",
    icon: "",
    description: "",
    experienceContext: "",
    relatedProjectIds: [],
    documentationUrl: "",
    featured: false,
    order: 10,
    visible: false,
    sample: true,
},
```

Untuk perkara yang anda boleh bina, gunakan senarai `developmentCapabilities` dalam fail yang sama.

```js
{
    id: "id-keupayaan",
    title: "",
    description: "",
    icon: "",
    order: 10,
    visible: false,
    confirmed: false,
    sample: true,
},
```

Isi teknologi daripada pengalaman yang anda sahkan. Tetapkan `visible: true` dan `sample: false` apabila bersedia. Keupayaan juga memerlukan `confirmed: true`. Ubah `order` untuk menyusun atau `visible` untuk menarik balik entri. Jika ikon hilang, huruf awal kekal kelihatan.

**Prompt Codex**

> Tambah hanya kemahiran dan keupayaan yang saya senaraikan. Gunakan kategori sedia ada, pautkan kajian kes sebenar yang saya nyatakan dan semak bahawa contoh masih disorok.

## Medan projek yang dikongsi

Templat F hingga H dimasukkan sebagai objek berasingan dalam `projects` di `projects.js`. Isi sekurang-kurangnya ID unik dan tajuk. Pilih kategori sedia ada supaya penapis mengelompokkannya dengan tepat.

- `category` mengawal penapis. `projectType` menerangkan konteks seperti peribadi, profesional, akademik atau freelance. `status` menerangkan keadaan seperti sedang dibangunkan atau selesai, mengikut fakta yang dibekalkan.
- `description` ialah ringkasan kad. `overview` ialah latar kajian kes; tambahkan masalah, pendekatan dan hasil hanya apabila maklumat itu tersedia.
- Letakkan gambar di `images/projects/`, rakaman di `videos/projects/` dan dokumentasi di `documents/projects/`. Anda boleh membuat subfolder mengikut ID projek.
- Projek sebenar didahulukan, kemudian projek mudah alih, projek bertanda `featured` dan nilai `order` yang lebih kecil. `visible: false` menyembunyikan entri. Untuk menerbitkan projek sebenar, isi kandungan yang sah, tetapkan `visible: true` dan buang atau tetapkan kedua-dua tanda contoh `sample` dan `placeholder` kepada `false` jika kedua-duanya ada.
- Sunting rekod berdasarkan ID sedia ada. Untuk membuang projek sepenuhnya daripada salinan penerbitan, padam objeknya dalam `projects` dan semak rujukan ID itu dalam profil dan kemahiran.
- Medan lama `placeholder`, `videoMp4` dan `youtubeUrl` masih diterima. Untuk entri baharu, gunakan `sample` dan senarai `videos`.

## F. Projek aplikasi mudah alih

**Sediakan** nama aplikasi, platform, masalah pengguna, peranan, ciri dan bukti yang boleh dikongsi. Gunakan `category: "mobile-apps"` dalam `projects.js`. Tambah tangkapan skrin dan demo dalam folder projek yang dinyatakan di atas. Platform, pautan kedai aplikasi dan semua bahagian kajian kes ialah pilihan.

```js
{
    id: "id-aplikasi",
    title: "",
    category: "mobile-apps",
    year: null,
    status: "",
    projectType: "",
    platform: "",
    duration: "",
    role: "",
    description: "",
    overview: "",
    objectives: [],
    problem: "",
    solution: "",
    features: [],
    technologies: [],
    responsibilities: [],
    contributions: [],
    teamContributions: [],
    process: { planning: "", design: "", development: "", testing: "", deployment: "" },
    challenges: [],
    outcomes: [],
    lessons: [],
    futureImprovements: [],
    coverImage: null,
    galleryImages: [],
    videos: [],
    githubUrl: "",
    demoUrl: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    pdfUrl: "",
    featured: false,
    order: 10,
    visible: false,
    sample: true,
},
```

Tambah objek dalam senarai dan sunting berdasarkan ID yang sama apabila versi aplikasi berubah. Cabaran boleh menggunakan objek `{ challenge: "", solution: "", decision: "" }`. Sembunyikan entri jika aplikasi belum boleh dikongsi.

**Prompt Codex**

> Tambah kajian kes aplikasi mudah alih `[ID]` menggunakan fakta dan media yang saya beri. Asingkan peranan saya daripada sumbangan pasukan dan semak kad, halaman projek serta pautan kedai yang saya bekalkan.

## G. Projek laman web atau aplikasi web

**Sediakan** tujuan laman, skop kerja, peranan, teknologi dan tangkapan skrin yang dibenarkan. Gunakan `category: "web-development"` dalam `projects.js`. Media berada dalam folder projek yang sama. Pautan demo dan repositori pilihan.

```js
{
    id: "id-laman",
    title: "",
    category: "web-development",
    year: null,
    status: "",
    projectType: "",
    platform: "",
    duration: "",
    role: "",
    description: "",
    overview: "",
    objectives: [],
    problem: "",
    solution: "",
    features: [],
    technologies: [],
    responsibilities: [],
    contributions: [],
    teamContributions: [],
    process: { planning: "", design: "", development: "", testing: "", deployment: "" },
    challenges: [],
    outcomes: [],
    lessons: [],
    futureImprovements: [],
    coverImage: null,
    galleryImages: [],
    videos: [],
    githubUrl: "",
    demoUrl: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    pdfUrl: "",
    featured: false,
    order: 20,
    visible: false,
    sample: true,
},
```

Tambahkan entri apabila ID dan tajuk tersedia. Gunakan `projectType` untuk menerangkan konteks sebenar. Kemas kini versi laman dan pautan pada ID yang sama. Kosongkan `demoUrl` apabila laman demo tidak lagi tersedia.

**Prompt Codex**

> Tambah atau kemas kini projek web `[ID]` daripada kandungan saya. Gunakan kategori web, semak URL demo yang diberikan dan pastikan kajian kes tidak memaparkan pautan yang tidak diisi.

## H. Projek UI/UX

**Sediakan** konteks reka bentuk, masalah pengguna, peranan, keputusan reka bentuk serta bahan yang boleh ditunjukkan. Gunakan `category: "ui-ux-design"` dalam `projects.js`. Simpan wireframe atau paparan akhir di `images/projects/`. Prototip, video dan dokumen ialah pilihan.

```js
{
    id: "id-reka-bentuk",
    title: "",
    category: "ui-ux-design",
    year: null,
    status: "",
    projectType: "",
    platform: "",
    duration: "",
    role: "",
    description: "",
    overview: "",
    objectives: [],
    problem: "",
    solution: "",
    features: [],
    technologies: [],
    responsibilities: [],
    contributions: [],
    teamContributions: [],
    process: { planning: "", design: "", development: "", testing: "", deployment: "" },
    challenges: [],
    outcomes: [],
    lessons: [],
    futureImprovements: [],
    coverImage: null,
    galleryImages: [],
    videos: [],
    githubUrl: "",
    demoUrl: "",
    appStoreUrl: "",
    googlePlayUrl: "",
    pdfUrl: "",
    featured: false,
    order: 30,
    visible: false,
    sample: true,
},
```

Tambah entri ini sebagai kajian kes reka bentuk. Sunting bahagian `process.design` atau `outcomes` selepas semakan. Gantikan atau susun semula gambar melalui `galleryImages`, dan kosongkan URL prototaip jika akses telah ditarik balik.

**Prompt Codex**

> Susun kajian kes UI/UX `[ID]` daripada wireframe, paparan akhir dan penerangan saya. Letakkan gambar mengikut urutan yang saya beri dan kekalkan kapsyen yang disahkan.

## I. Tangkapan skrin projek

**Sediakan** fail imej, urutan dan penerangan ringkas. Isi `coverImage` atau tambah beberapa objek dalam `galleryImages` bagi entri projek di `projects.js`. Simpan imej serta thumbnail dalam `images/projects/`. Laluan `src` diperlukan supaya imej dipaparkan. Teks alternatif disyorkan. Tajuk, kapsyen, thumbnail dan dimensi pilihan.

```js
coverImage: { src: "", alt: "" },
galleryImages: [
    {
        src: "",
        thumbnail: "",
        alt: "",
        title: "",
        caption: "",
        orientation: "portrait",
        width: null,
        height: null,
        deviceFrame: false,
    },
],
```

Gunakan `portrait`, `landscape` atau `square` jika berguna. Isi dimensi sebenar dalam piksel. Ubah susunan objek untuk mengubah urutan galeri. Keluarkan objek daripada senarai jika gambar perlu ditarik balik; fail asal tidak perlu dipindahkan semasa menyunting data.

**Prompt Codex**

> Masukkan gambar ini dalam `galleryImages` projek `[ID]` mengikut urutan saya. Sediakan laluan, alt dan kapsyen tanpa menamakan semula fail asal. Semak paparan dan lightbox.

## J. Rakaman dan demonstrasi projek

**Sediakan** video, tajuk, jenis fail dan sari kata jika ada. Tambah objek dalam `videos` bagi projek di `projects.js`. Simpan MP4, WebM dan WebVTT dalam `videos/projects/`, dan poster dalam `images/projects/`. `src` diperlukan. Pilih `type` mengikut sumber.

```js
videos: [
    {
        type: "mp4",
        src: "",
        poster: "",
        title: "",
        description: "",
        orientation: "portrait",
        captions: [],
    },
    {
        type: "youtube",
        src: "",
        title: "",
        description: "",
        orientation: "landscape",
    },
],
```

Gunakan `type: "webm"` untuk WebM. Untuk YouTube, isi URL video pada `src` dan gunakan sari kata di YouTube Studio. Sari kata video tempatan boleh diisi sebagai `{ src: "videos/projects/demo-ms.vtt", srcLang: "ms", label: "Bahasa Melayu" }`. Kemas kini laluan dan poster apabila rakaman berubah, atau padam objek video. Pemain tidak dipaparkan bagi entri tanpa sumber.

**Prompt Codex**

> Tambah rakaman ini sebagai demo projek `[ID]`. Gunakan fail poster dan sari kata yang disediakan, dan semak bahawa video tidak dimainkan secara automatik.

## K. Resume PDF

**Sediakan** PDF resume yang sesuai untuk dikongsi secara awam. Edit `resumeInformation` dalam `profile.js` dan simpan fail dalam `documents/resume/`. Laluan PDF diperlukan untuk memaparkan butang. Nama muat turun, tarikh dan saiz boleh dilaraskan.

```js
const resumeInformation = {
    filePath: "",
    downloadFilename: "Nazrin-Nazari-Resume.pdf",
    lastUpdated: "",
    fileSize: "",
    visible: true,
};
```

Isi `filePath` selepas PDF tersedia. Tukar kepada laluan baharu apabila menggantikan versi, atau kosongkan laluan untuk menarik balik pautan. Uji melalui pelayan tempatan, dengan meneliti fail dan metadata PDF sebelum meletakkannya dalam salinan penerbitan.

**Prompt Codex**

> Gunakan PDF awam yang saya lampirkan sebagai resume, tetapkan laluan dalam `profile.js` dan uji View Resume serta Download CV pada pelayan tempatan.

## L. Pautan sosial dan hubungan

**Sediakan** e-mel profesional dan URL profil yang anda benar-benar mahu kongsi. Kemas kini `contactInformation` dan tambah satu objek setiap platform dalam `socialProfiles` di `profile.js`. Ikon tempatan pilihan berada dalam `images/tech/`. Setiap pautan sosial memerlukan nama platform dan URL penuh.

```js
const contactInformation = {
    email: "",
    phone: "",
    whatsapp: "",
    location: null,
    availability: null,
    visible: true,
};

const socialProfiles = [
    {
        platform: "GitHub",
        url: "",
        icon: "",
        description: "",
        order: 10,
        visible: false,
    },
];
```

Untuk WhatsApp, gunakan nombor awam dengan kod negara hanya jika mahu pautan itu dipaparkan. Dalam medan lokasi dan status, `null` menggunakan nilai awam daripada profil dan `""` menyembunyikannya di Contact. Kemas kini URL entri sedia ada atau padam entri untuk membuang pautan. Entri tanpa URL dan entri dengan `visible: false` disorok.

**Prompt Codex**

> Isi e-mel dan pautan sosial yang saya sahkan dalam `profile.js`. Semak rupa dan URL. Jangan hantar mesej atau masukkan nombor serta alamat yang belum dibenarkan.

## Pratonton contoh dan bersihkan salinan penerbitan

- Hidupkan `showSampleProjects` atau `showSampleSkills` hanya untuk menyemak contoh di komputer sendiri. Suis ini tersedia berasingan mengikut jenis data; kesemuanya dimatikan secara lalai.
- Sebelum menyediakan salinan untuk penerbitan, buang semua rekod contoh yang tidak dikehendaki daripada fail data dan kenal pasti aset yang hanya digunakan oleh rekod itu. Buang aset tersebut daripada **salinan penerbitan** selepas menyemak semua rujukan. Sembunyi melalui `visible`, `sample` atau `placeholder` masih meninggalkan sumber dan fail itu boleh diakses.
- Imej contoh lama ialah `images/sample-list-detail-cover.webp`, `images/sample-list-view.webp`, `images/sample-detail-view.webp`, `images/projects/sample-list-thumb.webp` dan `images/projects/sample-detail-thumb.webp`. Projek semasa tiada rujukan kepada imej ini. Panduan khusus untuk permainan dan 3D ada dalam [README.md](README.md#isi-galeri-3d-dan-projek-permainan).
- Gunakan [senarai semak kandungan](CONTENT-CHECKLIST.md) untuk menyemak bahan sebenar dan [senarai semak QA](QA-CHECKLIST.md) untuk menguji hasil selepas diisi.
