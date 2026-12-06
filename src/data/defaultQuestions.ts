/**
 * Bank Soal Bawaan — Tes Sumatif Koding dan Kecerdasan Artifisial Kelas VI (Kurikulum Merdeka Fase C)
 * Satuan Pendidikan: SD Negeri 3 Loloan Timur
 * Materi Pokok: Bab 2 Penggunaan Teknologi Digital
 * Sumber: Soal Sumatif Koding dan Kecerdasan Artifisial Kelas VI Bab 2 (Soal_Sumatif_Koding_Kelas6_Bab2_Teknologi_Digital)
 * Jumlah Soal: 40 Butir Pilihan Ganda @1 Poin (Skor Maksimal 40, Bobot 2,5 per soal skala 100)
 */

import { Question } from '../types';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // TP 1: PEMANFAATAN TEKNOLOGI DIGITAL SECARA PRODUKTIF (NOMOR 1–8)
  // =========================================================================
  {
    id: 1,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Teknologi Digital Produktif',
    text: 'Contoh penggunaan teknologi digital secara produktif adalah ....',
    options: [
      { id: 'A', text: 'mencari materi pelajaran di internet untuk mengerjakan tugas' },
      { id: 'B', text: 'bermain gim daring seharian penuh' },
      { id: 'C', text: 'menonton video lucu sampai larut malam' },
      { id: 'D', text: 'menggulir media sosial tanpa tujuan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Penggunaan teknologi digital secara produktif berarti memanfaatkannya untuk menghasilkan manfaat nyata, seperti mencari materi pelajaran di internet untuk mengerjakan tugas sekolah (Jawaban A).',
  },
  {
    id: 2,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Pengertian Teknologi Digital',
    text: 'Teknologi yang menggunakan perangkat elektronik dan mengolah data dalam bentuk digital disebut ....',
    options: [
      { id: 'A', text: 'teknologi tradisional' },
      { id: 'B', text: 'teknologi manual' },
      { id: 'C', text: 'teknologi digital' },
      { id: 'D', text: 'teknologi mekanik' },
    ],
    correctAnswer: 'C',
    explanation:
      'Teknologi digital adalah teknologi berbasis perangkat elektronik yang memproses, menyimpan, dan mengirimkan data dalam bentuk sinyal atau angka digital (Jawaban C).',
  },
  {
    id: 3,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Perangkat Digital Produktif',
    text: 'Perangkat yang paling tepat digunakan untuk mengetik laporan tugas sekolah adalah ....',
    options: [
      { id: 'A', text: 'kalkulator' },
      { id: 'B', text: 'laptop atau komputer' },
      { id: 'C', text: 'radio' },
      { id: 'D', text: 'televisi' },
    ],
    correctAnswer: 'B',
    explanation:
      'Laptop atau komputer dilengkapi papan ketik (keyboard) serta aplikasi pengolah kata yang dirancang untuk mengetik dan menyusun laporan tugas sekolah secara rapi (Jawaban B).',
  },
  {
    id: 4,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Aplikasi Presentasi',
    text: 'Aplikasi yang tepat untuk membuat bahan presentasi tugas kelompok adalah ....',
    options: [
      { id: 'A', text: 'aplikasi pemutar musik' },
      { id: 'B', text: 'aplikasi kamera' },
      { id: 'C', text: 'aplikasi permainan' },
      { id: 'D', text: 'aplikasi pengolah presentasi, seperti PowerPoint atau Google Slides' },
    ],
    correctAnswer: 'D',
    explanation:
      'PowerPoint atau Google Slides adalah aplikasi pengolah presentasi yang dirancang khusus untuk menyusun salindia (slide) teks, gambar, dan bagan untuk presentasi kelompok (Jawaban D).',
  },
  {
    id: 5,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Pengaturan Jadwal Digital',
    text: 'Rani sering lupa jadwal belajar dan les. Pemanfaatan teknologi digital yang paling tepat untuk membantu Rani adalah ....',
    options: [
      { id: 'A', text: 'mengunggah jadwal ke media sosial' },
      { id: 'B', text: 'memasang pengingat (alarm) dan kalender di gawai' },
      { id: 'C', text: 'mengirim jadwal ke grup permainan daring' },
      { id: 'D', text: 'memotret jadwal lalu menjadikannya foto profil' },
    ],
    correctAnswer: 'B',
    explanation:
      'Fitur kalender dan pengingat (alarm) di gawai membantu mengatur waktu dan memberi notifikasi otomatis agar siswa tidak melupakan jadwal belajar maupun les (Jawaban B).',
  },
  {
    id: 6,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Teknologi Digital dalam Ekonomi',
    text: 'Pak Darto, seorang petani, menjual hasil panennya melalui toko daring (online). Hal ini menunjukkan teknologi digital dimanfaatkan untuk ....',
    options: [
      { id: 'A', text: 'mencari hiburan semata' },
      { id: 'B', text: 'menyebarkan berita bohong' },
      { id: 'C', text: 'menghabiskan waktu luang' },
      { id: 'D', text: 'memperluas pemasaran dan meningkatkan penghasilan' },
    ],
    correctAnswer: 'D',
    explanation:
      'Menjual hasil panen melalui toko daring membantu petani menjangkau pembeli lebih luas dari berbagai daerah sehingga pemasaran berkembang dan penghasilan meningkat (Jawaban D).',
  },
  {
    id: 7,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Aplikasi Kamus Digital',
    text: 'Manfaat aplikasi kamus digital bagi siswa adalah ....',
    options: [
      { id: 'A', text: 'mengirim pesan suara' },
      { id: 'B', text: 'mengedit foto' },
      { id: 'C', text: 'mencari arti kata dengan cepat' },
      { id: 'D', text: 'memutar lagu' },
    ],
    correctAnswer: 'C',
    explanation:
      'Aplikasi kamus digital memudahkan siswa mencari makna kata, ejaan baku, atau terjemahan bahasa asing secara cepat dan praktis (Jawaban C).',
  },
  {
    id: 8,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Pengelompokan Kegiatan Produktif',
    text: 'Perhatikan kegiatan berikut!\n(1) Belajar melalui video edukasi.\n(2) Bermain game sampai lupa makan.\n(3) Mengikuti kelas daring.\n(4) Menonton video tanpa batas waktu.\nKegiatan yang termasuk penggunaan teknologi digital secara produktif ditunjukkan oleh nomor ....',
    options: [
      { id: 'A', text: '(1) dan (2)' },
      { id: 'B', text: '(1) dan (3)' },
      { id: 'C', text: '(2) dan (4)' },
      { id: 'D', text: '(3) dan (4)' },
    ],
    correctAnswer: 'B',
    explanation:
      'Belajar melalui video edukasi (1) dan mengikuti kelas daring (3) merupakan aktivitas positif untuk menambah pengetahuan, sedangkan (2) dan (4) bersifat berlebihan dan tidak produktif (Jawaban B).',
  },

  // =========================================================================
  // TP 2: MANFAAT DAN DAMPAK PENGGUNAAN INTERNET (NOMOR 9–16)
  // =========================================================================
  {
    id: 9,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Pengertian Internet',
    text: 'Jaringan komputer yang saling terhubung di seluruh dunia disebut ....',
    options: [
      { id: 'A', text: 'printer' },
      { id: 'B', text: 'monitor' },
      { id: 'C', text: 'internet' },
      { id: 'D', text: 'flashdisk' },
    ],
    correctAnswer: 'C',
    explanation:
      'Internet (Interconnected Network) adalah sistem jaringan komputer global yang saling terhubung di seluruh dunia untuk bertukar data dan informasi (Jawaban C).',
  },
  {
    id: 10,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Manfaat Internet',
    text: 'Salah satu manfaat internet bagi kehidupan sehari-hari adalah ....',
    options: [
      { id: 'A', text: 'membuat mata menjadi lebih sehat' },
      { id: 'B', text: 'memudahkan mencari informasi dan berkomunikasi jarak jauh' },
      { id: 'C', text: 'menggantikan waktu tidur' },
      { id: 'D', text: 'membuat orang malas bergerak' },
    ],
    correctAnswer: 'B',
    explanation:
      'Internet memberikan kemudahan akses informasi, sumber belajar, serta komunikasi jarak jauh secara cepat dengan orang lain di berbagai tempat (Jawaban B).',
  },
  {
    id: 11,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Dampak Negatif Internet',
    text: 'Dampak negatif penggunaan internet secara berlebihan adalah ....',
    options: [
      { id: 'A', text: 'kecanduan gawai dan kurang bersosialisasi' },
      { id: 'B', text: 'pengetahuan semakin bertambah' },
      { id: 'C', text: 'komunikasi menjadi mudah' },
      { id: 'D', text: 'tugas sekolah cepat selesai' },
    ],
    correctAnswer: 'A',
    explanation:
      'Penggunaan internet tanpa batas waktu dapat menimbulkan dampak negatif seperti kecanduan gawai, berkurangnya interaksi sosial langsung, hingga gangguan kesehatan (Jawaban A).',
  },
  {
    id: 12,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Keamanan Konten Internet',
    text: 'Ketika tidak sengaja membuka situs yang menampilkan konten tidak pantas, tindakan yang benar adalah ....',
    options: [
      { id: 'A', text: 'membagikannya kepada teman' },
      { id: 'B', text: 'menyimpan alamat situs tersebut' },
      { id: 'C', text: 'membukanya kembali di lain waktu' },
      { id: 'D', text: 'menutup situs tersebut dan memberi tahu orang tua atau guru' },
    ],
    correctAnswer: 'D',
    explanation:
      'Jika tidak sengaja menemukan konten tidak pantas, segera tutup halaman situs tersebut dan laporkan kepada orang tua atau guru agar mendapat pendampingan dan pemblokiran (Jawaban D).',
  },
  {
    id: 13,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Keamanan Berinteraksi Daring',
    text: 'Doni mendapat pesan dari orang yang tidak dikenal di internet. Orang itu mengajak Doni bertemu dan meminta alamat rumahnya. Tindakan yang paling tepat dilakukan Doni adalah ....',
    options: [
      { id: 'A', text: 'memberikan alamat rumah karena orang itu ramah' },
      { id: 'B', text: 'menyetujui ajakan bertemu secara diam-diam' },
      { id: 'C', text: 'membalas pesan dengan mengirim foto keluarga' },
      { id: 'D', text: 'tidak menanggapi pesan tersebut dan segera memberi tahu orang tua' },
    ],
    correctAnswer: 'D',
    explanation:
      'Untuk menjaga keselamatan diri dari bahaya kejahatan daring, anak tidak boleh membalas, memberikan alamat rumah, atau menemui orang asing dari internet, melainkan segera melapor ke orang tua (Jawaban D).',
  },
  {
    id: 14,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Internet Aman bagi Anak',
    text: 'Cara menggunakan internet yang aman bagi anak adalah ....',
    options: [
      { id: 'A', text: 'membuka semua situs tanpa batasan' },
      { id: 'B', text: 'menggunakan internet dengan pendampingan orang tua dan membuka situs ramah anak' },
      { id: 'C', text: 'mengklik setiap iklan yang muncul' },
      { id: 'D', text: 'mengunduh semua aplikasi gratis yang ditemukan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Penggunaan internet yang aman bagi anak dilakukan dengan pendampingan orang tua serta memilih situs dan konten yang sesuai usia atau ramah anak (Jawaban B).',
  },
  {
    id: 15,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Dampak Gawai pada Kesehatan & Belajar',
    text: 'Siti sering bermain gawai hingga larut malam sehingga ia mengantuk dan sulit berkonsentrasi di kelas. Dampak negatif yang dialami Siti berkaitan dengan ....',
    options: [
      { id: 'A', text: 'keuangan keluarga' },
      { id: 'B', text: 'keamanan rumah' },
      { id: 'C', text: 'kesehatan dan prestasi belajar' },
      { id: 'D', text: 'kebersihan lingkungan' },
    ],
    correctAnswer: 'C',
    explanation:
      'Begadang bermain gawai menyebabkan kurang tidur dan kelelahan (dampak kesehatan) serta sulit berkonsentrasi saat belajar di kelas (dampak prestasi belajar) (Jawaban C).',
  },
  {
    id: 16,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Cara Aman Mengunduh Aplikasi',
    text: 'Saat ingin mengunduh aplikasi baru, sebaiknya kita ....',
    options: [
      { id: 'A', text: 'mengunduhnya dari tautan yang muncul di iklan' },
      { id: 'B', text: 'mengunduhnya dari toko aplikasi resmi dan meminta izin orang tua' },
      { id: 'C', text: 'mengunduhnya dari situs mana saja yang gratis' },
      { id: 'D', text: 'mematikan antivirus terlebih dahulu' },
    ],
    correctAnswer: 'B',
    explanation:
      'Mengunduh aplikasi dari toko aplikasi resmi (seperti Google Play Store atau App Store) dengan izin orang tua mencegah masuknya virus atau aplikasi berbahaya (Jawaban B).',
  },

  // =========================================================================
  // TP 3: DATA PRIBADI DAN ANCAMAN KEAMANAN DATA (NOMOR 17–22)
  // =========================================================================
  {
    id: 17,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Jenis Data Pribadi',
    text: 'Contoh data pribadi yang tidak boleh disebarkan sembarangan adalah ....',
    options: [
      { id: 'A', text: 'nama ibu kota negara' },
      { id: 'B', text: 'judul buku pelajaran' },
      { id: 'C', text: 'alamat rumah dan kata sandi akun' },
      { id: 'D', text: 'nama hari dalam seminggu' },
    ],
    correctAnswer: 'C',
    explanation:
      'Alamat rumah dan kata sandi akun merupakan data pribadi yang bersifat rahasia karena dapat disalahgunakan untuk pencurian identitas atau pembobolan akun (Jawaban C).',
  },
  {
    id: 18,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Kerahasiaan Kata Sandi',
    text: 'Kata sandi akun milik kita sebaiknya ....',
    options: [
      { id: 'A', text: 'dirahasiakan dan hanya diketahui oleh diri sendiri serta orang tua' },
      { id: 'B', text: 'diberitahukan kepada semua teman dekat' },
      { id: 'C', text: 'ditulis di status media sosial' },
      { id: 'D', text: 'dibuat sama untuk semua akun agar mudah diingat' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kata sandi berfungsi sebagai kunci pengaman akun digital sehingga wajib dirahasiakan dan hanya diketahui oleh pemilik akun serta orang tua (Jawaban A).',
  },
  {
    id: 19,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Ancaman Phishing',
    text: 'Rudi menerima pesan: "Selamat! Kamu memenangkan hadiah. Klik tautan ini dan masukkan kata sandi akunmu." Pesan tersebut kemungkinan besar merupakan ....',
    options: [
      { id: 'A', text: 'pengumuman resmi dari sekolah' },
      { id: 'B', text: 'pesan dari guru kelas' },
      { id: 'C', text: 'penipuan untuk mencuri data (phishing)' },
      { id: 'D', text: 'informasi pembaruan aplikasi yang aman' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pesan iming-iming hadiah yang meminta pengguna mengklik tautan mencurigakan dan memasukkan kata sandi adalah ciri khas penipuan phishing untuk mencuri data akun (Jawaban C).',
  },
  {
    id: 20,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Perlindungan Dokumen Pribadi',
    text: 'Kita tidak boleh mengunggah foto kartu pelajar atau kartu keluarga ke media sosial karena ....',
    options: [
      { id: 'A', text: 'berisi data pribadi yang dapat disalahgunakan orang lain' },
      { id: 'B', text: 'fotonya akan terlihat kurang menarik' },
      { id: 'C', text: 'akan menghabiskan kuota internet' },
      { id: 'D', text: 'tidak akan disukai oleh teman' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kartu pelajar dan kartu keluarga memuat identitas lengkap seperti NIK, tanggal lahir, alamat, dan nama keluarga yang rawan disalahgunakan jika diunggah ke ruang publik (Jawaban A).',
  },
  {
    id: 21,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Tanda Akun Diretas',
    text: 'Akun media sosial Ani tiba-tiba mengirim pesan aneh kepada teman-temannya tanpa sepengetahuan Ani. Kemungkinan yang terjadi adalah ....',
    options: [
      { id: 'A', text: 'koneksi internet Ani sedang lambat' },
      { id: 'B', text: 'akun Ani diretas oleh orang lain' },
      { id: 'C', text: 'layar gawai Ani rusak' },
      { id: 'D', text: 'teman-teman Ani salah membaca pesan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Aktivitas pengiriman pesan mencurigakan tanpa sepengetahuan pemilik merupakan tanda utama bahwa akun telah diretas atau diambil alih oleh pihak tidak bertanggung jawab (Jawaban B).',
  },
  {
    id: 22,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Perlindungan Perangkat Digital',
    text: 'Cara yang tepat untuk melindungi perangkat dari ancaman keamanan data adalah ....',
    options: [
      { id: 'A', text: 'memasang antivirus dan rutin memperbaruinya' },
      { id: 'B', text: 'membuka semua lampiran e-mail dari orang tak dikenal' },
      { id: 'C', text: 'mematikan pembaruan sistem perangkat' },
      { id: 'D', text: 'menyimpan kata sandi di catatan yang dibagikan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Memasang program antivirus tepercaya dan rutin memperbarui sistem membantu mendeteksi serta menangkal malware, virus, maupun pencurian data pada perangkat (Jawaban A).',
  },

  // =========================================================================
  // TP 4: MENGIDENTIFIKASI KONTEN DIGITAL GAMBAR DAN TEKS (NOMOR 23–28)
  // =========================================================================
  {
    id: 23,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Pengertian Konten Digital',
    text: 'Informasi berbentuk teks, gambar, audio, atau video yang dapat diakses melalui perangkat digital disebut ....',
    options: [
      { id: 'A', text: 'buku cetak' },
      { id: 'B', text: 'lukisan kanvas' },
      { id: 'C', text: 'konten digital' },
      { id: 'D', text: 'surat pos' },
    ],
    correctAnswer: 'C',
    explanation:
      'Konten digital adalah segala bentuk informasi (teks, gambar, suara/audio, maupun video) yang disimpan dan diakses secara elektronik melalui perangkat digital (Jawaban C).',
  },
  {
    id: 24,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Konten Digital Berupa Teks',
    text: 'Contoh konten digital berupa teks adalah ....',
    options: [
      { id: 'A', text: 'foto pemandangan' },
      { id: 'B', text: 'artikel di blog' },
      { id: 'C', text: 'lagu anak-anak' },
      { id: 'D', text: 'video animasi' },
    ],
    correctAnswer: 'B',
    explanation:
      'Artikel di blog tersusun dari tulisan yang dibaca pada perangkat digital, sedangkan foto adalah gambar, lagu adalah audio, dan animasi adalah video (Jawaban B).',
  },
  {
    id: 25,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Konten Digital Berupa Gambar',
    text: 'Contoh konten digital berupa gambar adalah ....',
    options: [
      { id: 'A', text: 'podcast' },
      { id: 'B', text: 'pesan suara' },
      { id: 'C', text: 'lagu digital' },
      { id: 'D', text: 'poster digital' },
    ],
    correctAnswer: 'D',
    explanation:
      'Poster digital merupakan konten visual berbentuk gambar yang dibuat dan ditampilkan secara digital, sedangkan podcast, pesan suara, dan lagu digital berbentuk audio (Jawaban D).',
  },
  {
    id: 26,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Format File Gambar',
    text: 'Format file yang biasanya digunakan untuk menyimpan gambar adalah ....',
    options: [
      { id: 'A', text: '.mp3' },
      { id: 'B', text: '.jpg atau .png' },
      { id: 'C', text: '.docx' },
      { id: 'D', text: '.mp4' },
    ],
    correctAnswer: 'B',
    explanation:
      'Format .jpg dan .png merupakan ekstensi standar untuk file gambar, sedangkan .mp3 untuk audio, .docx untuk dokumen teks, dan .mp4 untuk video (Jawaban B).',
  },
  {
    id: 27,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Infografis Digital',
    text: 'Konten digital yang menggabungkan gambar, teks singkat, dan data agar informasi mudah dipahami disebut ....',
    options: [
      { id: 'A', text: 'podcast' },
      { id: 'B', text: 'pesan suara' },
      { id: 'C', text: 'lagu' },
      { id: 'D', text: 'infografis' },
    ],
    correctAnswer: 'D',
    explanation:
      'Infografis menyajikan informasi atau data melalui perpaduan visual gambar, ikon, dan teks ringkas agar pembaca dapat memahaminya dengan cepat dan menarik (Jawaban D).',
  },
  {
    id: 28,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Aplikasi Desain Grafis',
    text: 'Aplikasi yang paling tepat digunakan untuk membuat konten digital berupa desain poster adalah ....',
    options: [
      { id: 'A', text: 'aplikasi kalkulator' },
      { id: 'B', text: 'aplikasi pemutar musik' },
      { id: 'C', text: 'aplikasi desain grafis, seperti Canva' },
      { id: 'D', text: 'aplikasi peta' },
    ],
    correctAnswer: 'C',
    explanation:
      'Aplikasi desain grafis seperti Canva menyediakan templat, gambar, ikon, dan tata letak huruf yang memudahkan pembuatan desain poster digital (Jawaban C).',
  },

  // =========================================================================
  // TP 5: PEMBUATAN KONTEN DIGITAL SECARA KREATIF (NOMOR 29–36)
  // =========================================================================
  {
    id: 29,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Langkah Awal Pembuatan Konten',
    text: 'Langkah pertama sebelum membuat konten digital adalah ....',
    options: [
      { id: 'A', text: 'mengunggah konten ke media sosial' },
      { id: 'B', text: 'membagikan konten kepada teman' },
      { id: 'C', text: 'menentukan tema dan tujuan konten' },
      { id: 'D', text: 'mencetak konten' },
    ],
    correctAnswer: 'C',
    explanation:
      'Sebelum merancang isi dan desain, pembuat konten perlu menentukan tema serta tujuan konten terlebih dahulu agar pesan yang disampaikan terarah (Jawaban C).',
  },
  {
    id: 30,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Urutan Membuat Poster Digital',
    text: 'Urutan langkah membuat poster digital yang benar adalah ....',
    options: [
      { id: 'A', text: 'mendesain → menentukan tema → menyimpan → memeriksa ulang → mengumpulkan bahan' },
      { id: 'B', text: 'menentukan tema → mengumpulkan bahan → mendesain → memeriksa ulang → menyimpan' },
      { id: 'C', text: 'menyimpan → mendesain → mengumpulkan bahan → menentukan tema → memeriksa ulang' },
      { id: 'D', text: 'memeriksa ulang → menyimpan → menentukan tema → mendesain → mengumpulkan bahan' },
    ],
    correctAnswer: 'B',
    explanation:
      'Alur kerja pembuatan poster digital yang runtut dimulai dari menentukan tema, mengumpulkan bahan (teks/gambar), mendesain, memeriksa ulang kesalahan, lalu menyimpan file (Jawaban B).',
  },
  {
    id: 31,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Keterbacaan Desain Poster',
    text: 'Agar tulisan pada poster digital mudah dibaca, sebaiknya ....',
    options: [
      { id: 'A', text: 'menggunakan warna huruf yang kontras dengan warna latar' },
      { id: 'B', text: 'menggunakan ukuran huruf yang sangat kecil' },
      { id: 'C', text: 'menggunakan banyak jenis huruf yang berbeda' },
      { id: 'D', text: 'menulis paragraf yang sangat panjang' },
    ],
    correctAnswer: 'A',
    explanation:
      'Warna huruf yang kontras terhadap warna latar belakang (misalnya teks gelap pada latar terang) membuat tulisan terlihat jelas dan mudah dibaca (Jawaban A).',
  },
  {
    id: 32,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Etika Hak Cipta Konten',
    text: 'Lina ingin menggunakan gambar dari internet untuk konten buatannya. Sikap yang tepat adalah ....',
    options: [
      { id: 'A', text: 'mengaku bahwa gambar itu karyanya sendiri' },
      { id: 'B', text: 'menghapus tanda nama pemilik pada gambar' },
      { id: 'C', text: 'mengambil gambar tanpa memperhatikan pemiliknya' },
      { id: 'D', text: 'mencantumkan sumber gambar atau memakai gambar yang bebas digunakan' },
    ],
    correctAnswer: 'D',
    explanation:
      'Menghargai hak cipta karya orang lain dilakukan dengan memilih gambar berlisensi bebas pakai atau mencantumkan sumber/nama pembuat gambar secara jujur (Jawaban D).',
  },
  {
    id: 33,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Ciri Konten Digital Kreatif',
    text: 'Konten digital dapat dikatakan kreatif apabila ....',
    options: [
      { id: 'A', text: 'meniru persis karya orang lain' },
      { id: 'B', text: 'dibuat secara asal-asalan' },
      { id: 'C', text: 'tidak memiliki pesan yang jelas' },
      { id: 'D', text: 'memiliki ide yang baru, orisinal, dan menarik' },
    ],
    correctAnswer: 'D',
    explanation:
      'Kreativitas dalam konten digital tercermin dari gagasan yang segar, orisinal (tidak sekadar menjiplak), dan dikemas secara menarik sehingga pesannya tersampaikan baik (Jawaban D).',
  },
  {
    id: 34,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Tujuan Konten Digital',
    text: 'Tujuan membuat konten digital berisi ajakan menjaga kebersihan sekolah adalah ....',
    options: [
      { id: 'A', text: 'menjelekkan sekolah lain' },
      { id: 'B', text: 'mengajak dan memberi informasi kepada orang lain' },
      { id: 'C', text: 'menyebarkan berita bohong' },
      { id: 'D', text: 'mencari keuntungan dengan menipu' },
    ],
    correctAnswer: 'B',
    explanation:
      'Konten ajakan menjaga kebersihan sekolah dibuat untuk mengedukasi, memberi informasi bermanfaat, dan mengajak warga sekolah peduli terhadap lingkungan (Jawaban B).',
  },
  {
    id: 35,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Pemeriksaan Ulang Konten',
    text: 'Setelah selesai membuat konten digital, kita perlu memeriksanya kembali agar ....',
    options: [
      { id: 'A', text: 'pembuatan konten menjadi lebih lama' },
      { id: 'B', text: 'file konten terhapus otomatis' },
      { id: 'C', text: 'tidak ada kesalahan tulisan atau informasi' },
      { id: 'D', text: 'konten tidak perlu disimpan' },
    ],
    correctAnswer: 'C',
    explanation:
      'Tahap pemeriksaan ulang (evaluasi/sunting) bertujuan memastikan ejaan, tata letak, dan kebenaran informasi sudah tepat sebelum konten disimpan atau dibagikan (Jawaban C).',
  },
  {
    id: 36,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Etika Isi Konten Digital',
    text: 'Hal yang TIDAK boleh ada dalam konten digital adalah ....',
    options: [
      { id: 'A', text: 'kata-kata kasar dan ujaran kebencian' },
      { id: 'B', text: 'informasi yang bermanfaat' },
      { id: 'C', text: 'gambar yang sopan' },
      { id: 'D', text: 'ajakan untuk berbuat baik' },
    ],
    correctAnswer: 'A',
    explanation:
      'Konten digital yang baik harus santun dan positif; kata-kata kasar serta ujaran kebencian melanggar etika digital dan dapat menyakiti orang lain (Jawaban A).',
  },

  // =========================================================================
  // TP 6: DISEMINASI KONTEN DIGITAL DENGAN BERNALAR KRITIS (NOMOR 37–40)
  // =========================================================================
  {
    id: 37,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Media Diseminasi Konten',
    text: 'Contoh media yang dapat digunakan untuk menyebarkan konten digital adalah ....',
    options: [
      { id: 'A', text: 'buku tulis' },
      { id: 'B', text: 'papan tulis kapur' },
      { id: 'C', text: 'media sosial, blog, atau aplikasi pesan' },
      { id: 'D', text: 'kertas ulangan' },
    ],
    correctAnswer: 'C',
    explanation:
      'Penyebaran (diseminasi) konten digital dilakukan melalui saluran elektronik daring seperti media sosial, blog, situs web, atau aplikasi pesan singkat (Jawaban C).',
  },
  {
    id: 38,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Verifikasi Informasi Daring',
    text: 'Sebelum membagikan informasi yang kita terima di internet, sebaiknya kita ....',
    options: [
      { id: 'A', text: 'langsung membagikannya agar cepat diketahui' },
      { id: 'B', text: 'menambahkan cerita sendiri agar lebih menarik' },
      { id: 'C', text: 'membagikannya ke sebanyak mungkin grup' },
      { id: 'D', text: 'memeriksa kebenaran dan sumber informasi tersebut terlebih dahulu' },
    ],
    correctAnswer: 'D',
    explanation:
      'Prinsip "saring sebelum sharing" mewajibkan kita memeriksa kebenaran isi dan kejelasan sumber informasi terlebih dahulu agar tidak ikut menyebarkan berita palsu (Jawaban D).',
  },
  {
    id: 39,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Mudah',
    topic: 'Pengertian Hoaks',
    text: 'Berita bohong yang disebarkan seolah-olah benar disebut ....',
    options: [
      { id: 'A', text: 'hoaks' },
      { id: 'B', text: 'fakta' },
      { id: 'C', text: 'opini' },
      { id: 'D', text: 'iklan' },
    ],
    correctAnswer: 'A',
    explanation:
      'Hoaks adalah informasi bohong atau tidak benar yang sengaja dibuat dan disebarkan seolah-olah merupakan fakta yang nyata (Jawaban A).',
  },
  {
    id: 40,
    type: 'pg',
    romawi: 'I',
    bobot: 1,
    difficulty: 'Sedang',
    topic: 'Sikap Kritis Pesan Berantai',
    text: 'Andi menerima pesan berantai: "Sebarkan pesan ini ke 10 orang atau kamu akan sial!" Sikap kritis yang seharusnya dilakukan Andi adalah ....',
    options: [
      { id: 'A', text: 'segera menyebarkannya agar tidak sial' },
      { id: 'B', text: 'mengirimnya kepada guru agar ikut disebarkan' },
      { id: 'C', text: 'tidak menyebarkannya karena tidak masuk akal dan tidak jelas sumbernya' },
      { id: 'D', text: 'menambahkan ancaman lain sebelum menyebarkannya' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pesan berantai bernada ancaman tanpa sumber yang jelas merupakan ciri khas hoaks; sikap bernalar kritis adalah mengabaikan dan tidak menyebarkannya (Jawaban C).',
  },
];
