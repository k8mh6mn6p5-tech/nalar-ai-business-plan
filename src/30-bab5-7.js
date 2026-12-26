// ================= BAB 5 =================
children.push(...chapter("BAB 5", "RENCANA ORGANISASI"));

children.push(h2("5.1  Bentuk Kepemilikan"));
children.push(p("Nalar AI beroperasi sebagai Perseroan Terbatas yang dimiliki tiga pendiri. Bentuk ini dipilih karena memisahkan harta pribadi dan harta perusahaan, memudahkan pembukaan rekening badan usaha, serta memenuhi syarat untuk mengikuti program pembiayaan dan pengadaan yang mensyaratkan badan hukum."));
children.push(p("Komposisi saham mencerminkan beban kerja dan modal yang disetor. Direktur Utama memegang 40% karena bertanggung jawab atas penjualan dan keuangan. CTO dan CMO masing-masing memegang 30%. Modal disetor awal Rp 30 juta berasal dari tiga pendiri dan dicatat sebagai modal ditempatkan dan disetor penuh."));

children.push(caption("Tabel 5.1  Komposisi Kepemilikan Saham"));
children.push(...table(
  ["Pendiri", "Peran", "Porsi saham", "Setoran modal"],
  [
    ["[Nama Mahasiswa]", "Direktur Utama", "40%", "Rp 12.000.000"],
    ["[Rekan Pendiri 1]", "Chief Technology Officer", "30%", "Rp 9.000.000"],
    ["[Rekan Pendiri 2]", "Chief Marketing Officer dan COO", "30%", "Rp 9.000.000"],
    [{ text: "Total", bold: true }, "", { text: "100%", bold: true }, { text: "Rp 30.000.000", bold: true }]
  ],
  [2600, 3000, 1600, 1826],
  { aligns: [AlignmentType.LEFT, AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.RIGHT] }
));

children.push(p("Anggaran dasar memuat ketentuan bahwa penjualan saham kepada pihak luar harus ditawarkan terlebih dahulu kepada pemegang saham yang ada. Ketentuan ini mencegah masuknya pemilik yang tidak sejalan dengan visi perusahaan pada masa awal. Pembagian dividen diputuskan dalam rapat pemegang saham setelah kewajiban pajak dan cadangan modal terpenuhi."));

children.push(h2("5.2  Struktur dan Tanggung Jawab"));
children.push(p("Struktur organisasi tahun pertama sengaja datar. Tiga pendiri memimpin fungsi utama, dibantu satu tenaga administrasi paruh waktu. Tidak ada jabatan yang dibuat hanya untuk memenuhi bagan organisasi. Setiap peran memiliki keluaran yang jelas dan dievaluasi setiap kuartal."));

children.push(caption("Tabel 5.2  Struktur Organisasi Tahun Pertama"));
children.push(...table(
  ["Jabatan", "Pemegang", "Tanggung jawab utama"],
  [
    ["Direktur Utama", "[Nama Mahasiswa]", "Strategi, penjualan, hubungan klien, keuangan, kemitraan, dan kepatuhan hukum"],
    ["Chief Technology Officer", "[Rekan Pendiri 1]", "Arsitektur produk, pengembangan Nalar Care, keamanan data, dukungan teknis"],
    ["Chief Marketing Officer dan COO", "[Rekan Pendiri 2]", "Pemasaran, konten, operasi harian, keberhasilan pelanggan, pelatihan"],
    ["Administrasi dan Keuangan", "Tenaga paruh waktu", "Penjadwalan, penagihan, pencatatan pengeluaran, arsip dokumen"]
  ],
  [2400, 2600, 4026],
  { size: 18 }
));

children.push(p("Rapat operasional diadakan setiap Senin pagi selama 45 menit untuk meninjau pipeline penjualan, proyek berjalan, dan kas. Rapat strategi diadakan setiap akhir kuartal untuk mengevaluasi target, anggaran, dan rencana perekrutan. Setiap keputusan rapat dicatat dalam notulen dan disimpan di repositori perusahaan."));

children.push(h2("5.3  Wewenang Pimpinan"));
children.push(p("Kewenangan diatur agar keputusan cepat tetap dapat diambil tanpa menghilangkan kontrol. Direktur Utama menandatangani kontrak klien hingga Rp 25 juta dan pengeluaran operasional hingga Rp 5 juta. Di atas nilai tersebut, keputusan diambil bersama tiga pendiri dan dicatat dalam notulen."));
children.push(bullet("Kontrak di atas Rp 25 juta atau kontrak dengan instansi pemerintah wajib ditinjau bersama CTO dan CMO."));
children.push(bullet("Perekrutan dan penetapan gaji memerlukan persetujuan Direktur Utama dan satu pendiri lain."));
children.push(bullet("Perubahan harga paket dan diskon di atas 10% diputuskan dalam rapat pendiri."));
children.push(bullet("Akses ke data pelanggan dibatasi berdasarkan peran dan dicatat dalam log audit."));
children.push(p("Wewenang ini ditinjau setiap tahun. Jika perusahaan menambah karyawan atau klien besar, batas nilai kontrak dan pengeluaran disesuaikan agar tidak menjadi hambatan operasional."));

children.push(h2("5.4  Latar Belakang Tim Manajemen"));
children.push(p("Kebutuhan utama bisnis ini adalah kombinasi kemampuan teknis, penjualan konsultatif, dan disiplin operasional. Ketiga pendiri memiliki latar belakang Teknik Informatika, tetapi minat dan pengalaman praktisnya berbeda. Pembagian peran memanfaatkan perbedaan itu daripada memaksa semua orang mengerjakan hal yang sama."));
children.push(p("Direktur Utama memiliki pengalaman memimpin proyek organisasi dan magang di pengembangan web. CTO memiliki pengalaman membangun aplikasi dan mengintegrasikan API, termasuk proyek chatbot sederhana. CMO memiliki pengalaman mengelola konten, kampanye digital, dan komunitas. Kombinasi ini menutup tiga fungsi inti: menjual, membangun, dan merawat hubungan."));
children.push(p("Ada dua celah kompetensi yang diakui sejak awal. Pertama, pengalaman menjual ke segmen menengah dan besar masih terbatas. Kedua, belum ada anggota tim dengan latar akuntansi atau hukum. Keduanya ditutup melalui penasihat eksternal: seorang praktisi penjualan business to business dan seorang akuntan yang membantu pembukuan serta pajak. Biaya penasihat dimasukkan ke pos lain-lain."));

children.push(h2("5.5  Rencana Sumber Daya Manusia"));
children.push(p("Perusahaan merekrut ketika beban kerja sudah terbukti melebihi kapasitas, bukan sebelum. Prioritas pertama adalah teknisi AI yang mampu menangani integrasi dan pemeliharaan, karena pekerjaan ini yang paling sulit diserahkan. Prioritas kedua adalah account manager untuk menjaga klien yang sudah ada, sehingga pendiri dapat fokus mencari klien baru."));

children.push(caption("Tabel 5.3  Rencana Penambahan Karyawan"));
children.push(...table(
  ["Tahun", "Posisi", "Jumlah", "Waktu mulai"],
  [
    ["2027", "Direktur Utama, CTO, CMO dan COO", "3", "Januari"],
    ["2027", "Administrasi dan keuangan paruh waktu", "1", "April"],
    ["2028", "Teknisi AI", "2", "Januari dan Juli"],
    ["2028", "Account manager", "1", "April"],
    ["2029", "Customer success", "2", "Januari dan Juni"],
    ["2029", "Tenaga penjualan", "1", "Maret"]
  ],
  [1200, 4300, 1200, 2326],
  { aligns: [AlignmentType.CENTER, AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.LEFT], size: 18 }
));

children.push(p("Kebijakan kompensasi tahun pertama menetapkan gaji pendiri Rp 1,5 juta per orang per bulan pada kuartal pertama dan Rp 2 juta pada kuartal berikutnya, di bawah harga pasar, sebagai bentuk komitmen awal. Tenaga administrasi paruh waktu menerima Rp 1,5 juta per bulan. Pada tahun kedua, gaji pendiri disesuaikan menjadi Rp 3,5 juta per bulan, dan teknisi AI direkrut dengan kisaran Rp 5 sampai 6 juta per bulan. Semua karyawan menerima kontrak tertulis, BPJS Ketenagakerjaan, dan BPJS Kesehatan."));

// ================= BAB 6 =================
children.push(...chapter("BAB 6", "PENILAIAN RISIKO"));

children.push(h2("6.1  Identifikasi Risiko"));
children.push(p("Risiko dinilai berdasarkan kemungkinan terjadi dan dampaknya terhadap pendapatan atau reputasi. Skala yang dipakai sederhana: rendah, sedang, dan tinggi. Daftar ini ditinjau setiap kuartal, karena risiko yang kecil pada awal usaha dapat menjadi besar ketika jumlah klien bertambah."));

children.push(caption("Tabel 6.1  Matriks Risiko dan Mitigasi"));
children.push(...table(
  ["Risiko", "Kemungkinan", "Dampak", "Mitigasi"],
  [
    ["Adopsi pasar lebih lambat dari target", "Sedang", "Tinggi", "Audit berbayar dengan harga terjangkau, proyek percontohan, konten edukasi, dan penetapan target per bulan"],
    ["Perang harga dengan agensi atau freelancer", "Tinggi", "Sedang", "Fokus pada hasil terukur dan pendampingan, bukan harga termurah; kemas ulang layanan menjadi paket yang sulit dibandingkan langsung"],
    ["Kenaikan biaya API model bahasa", "Sedang", "Sedang", "Dua pemasok model, caching, model kecil untuk FAQ, dan klausul penyesuaian harga pada kontrak baru"],
    ["Perubahan teknologi yang cepat", "Tinggi", "Sedang", "Lapisan abstraksi, pembelajaran rutin, fokus pada masalah klien, bukan pada merek teknologi"],
    ["Kebocoran atau penyalahgunaan data", "Rendah", "Tinggi", "Enkripsi, kontrol akses, perjanjian pengolahan data, penghapusan data, dan audit keamanan tahunan"],
    ["Ketergantungan pada pendiri", "Sedang", "Tinggi", "Dokumentasi proses, pembagian peran, vesting saham, dan rencana kaderisasi"],
    ["Piutang macet dari klien", "Sedang", "Sedang", "Uang muka 50%, pengingat otomatis, batas kredit, dan penghentian layanan setelah jatuh tempo"],
    ["Churn pelanggan Nalar Care", "Sedang", "Tinggi", "Onboarding terarah, laporan nilai bulanan, kontrak enam sampai dua belas bulan, dan komunitas pengguna"]
  ],
  [2700, 1100, 1000, 4226],
  { size: 18, aligns: [AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.CENTER, AlignmentType.LEFT] }
));

children.push(p("Risiko terbesar bukan persaingan, melainkan kegagalan membuktikan nilai. Jika klien tidak melihat perubahan yang nyata dalam empat sampai enam minggu, mereka akan berhenti berlangganan dan menceritakan pengalaman buruknya. Karena itu, indikator hasil ditetapkan sebelum proyek dimulai dan dilaporkan setiap bulan. Sistem peringatan dini dipasang pada dua angka: tingkat penyelesaian percakapan tanpa manusia dan jumlah keluhan yang tidak tertangani."));

children.push(h2("6.2  Rencana Kontinjensi"));
children.push(p("Setiap skenario memiliki pemicu yang jelas agar keputusan tidak diambil berdasarkan panik. Pemicu diperiksa dalam rapat bulanan. Jika pemicu terlampaui dua bulan berturut-turut, tindakan kontinjensi dijalankan."));

children.push(caption("Tabel 6.2  Skenario dan Tindakan Kontinjensi"));
children.push(...table(
  ["Skenario", "Pemicu", "Tindakan"],
  [
    ["Pendapatan 30% di bawah target", "Realisasi dua kuartal berturut-turut di bawah 70% target", "Menunda perekrutan, memfokuskan tim pada klien pemeliharaan, memotong anggaran iklan, dan mempercepat penjualan paket tahunan"],
    ["Biaya API naik lebih dari 50%", "Biaya model melebihi 12% pendapatan selama dua bulan", "Memindahkan fitur ke model cadangan, menegosiasi ulang kontrak, menaikkan harga paket baru sebesar 10 sampai 15%"],
    ["Pendiri keluar atau sakit", "Ketidakhadiran lebih dari satu bulan", "Mengaktifkan dokumen serah terima, membagi tanggung jawab ke pendiri lain, dan menunjuk pelaksana sementara"],
    ["Regulasi data diperketat", "Ada kewajiban baru dari otoritas", "Menunjuk penanggung jawab data, memperbarui perjanjian, dan menyesuaikan alur penyimpanan"],
    ["Kas menipis", "Saldo kas di bawah biaya operasional tiga bulan", "Menunda belanja modal, menagih piutang, dan meminta fasilitas KUR tambahan"]
  ],
  [2400, 2800, 3826],
  { size: 18 }
));

children.push(p("Perusahaan memelihara cadangan kas minimal tiga bulan biaya operasional. Pada tahun pertama, cadangan ini berasal dari modal kerja. Mulai tahun kedua, cadangan diisi dari laba ditahan. Aturan ini membatasi belanja modal dan rekrutmen ketika kas mendekati batas minimum."));

// ================= BAB 7 =================
children.push(...chapter("BAB 7", "RENCANA KEUANGAN"));

children.push(h2("7.1  Asumsi Keuangan"));
children.push(p("Proyeksi disusun dalam rupiah juta dengan asumsi konservatif. Harga dan volume mengikuti rencana pemasaran pada Bab 4. Biaya dihitung dari kebutuhan operasional, bukan dari angka pasar. Seluruh proyeksi merupakan estimasi perencanaan dan dapat berbeda dari realisasi."));

children.push(caption("Tabel 7.1  Asumsi Utama"));
children.push(...table(
  ["Asumsi", "Nilai"],
  [
    ["Harga rata-rata proyek Nalar Studio", "Rp 5.000.000 per proyek"],
    ["Harga rata-rata langganan Nalar Care", "Rp 350.000 per pelanggan per bulan"],
    ["Biaya model bahasa dan cloud", "8% dari pendapatan"],
    ["Gaji pendiri", "Rp 1.500.000 per orang per bulan pada Q1 2027, Rp 2.000.000 mulai Q2 2027"],
    ["Gaji tenaga administrasi", "Rp 1.500.000 per bulan mulai April 2027"],
    ["Sewa ruang kerja", "Rp 1.500.000 per bulan"],
    ["Pemasaran", "Rp 1.500.000 per bulan, ditambah Rp 3.000.000 pada Q1"],
    ["Penyusutan peralatan", "Garis lurus tiga tahun"],
    ["Amortisasi pengembangan perangkat lunak", "Garis lurus tiga tahun"],
    ["Bunga KUR", "6% per tahun, tenor tiga tahun"],
    ["Pajak penghasilan", "PPh final UMKM 0,5% dari pendapatan"],
    ["Piutang akhir tahun", "10% dari pendapatan kuartal keempat"],
    ["Kurs asumsi", "Rp 16.500 per dolar Amerika Serikat"]
  ],
  [4200, 4826],
  { firstColBold: true }
));

children.push(h2("7.2  Sumber dan Penggunaan Dana"));
children.push(p("Kebutuhan dana awal sebesar Rp 60 juta dipenuhi dari modal sendiri dan KUR. Komposisi ini menjaga kepemilikan tetap di tangan pendiri, sekaligus membangun riwayat kredit perusahaan. KUR dipilih karena bunganya lebih rendah daripada pinjaman modal kerja komersial dan plafonnya sesuai kebutuhan."));

children.push(caption("Tabel 7.2  Sumber dan Penggunaan Dana"));
children.push(...table(
  ["Sumber Dana", "Jumlah (Rp juta)", "Penggunaan Dana", "Jumlah (Rp juta)"],
  [
    ["Modal pendiri", "30,0", "Peralatan kantor", "15,0"],
    ["KUR", "30,0", "Pengembangan produk Nalar Care", "12,0"],
    ["", "", "Sewa kantor dan jaminan", "3,0"],
    ["", "", "Modal kerja", "30,0"],
    [{ text: "Total", bold: true }, { text: "60,0", bold: true }, { text: "Total", bold: true }, { text: "60,0", bold: true }]
  ],
  [2300, 1900, 3000, 1826],
  { aligns: [AlignmentType.LEFT, AlignmentType.RIGHT, AlignmentType.LEFT, AlignmentType.RIGHT] }
));

children.push(p("Modal kerja sebesar Rp 30 juta mencakup biaya operasional tiga bulan pertama, pemasaran peluncuran Rp 3 juta, dan cadangan kas. Pengembangan produk sebesar Rp 12 juta dipakai untuk kontrak desainer dan pengembang lepas, biaya cloud awal, serta pengujian perangkat. Peralatan senilai Rp 15 juta dicatat sebagai aset tetap dan disusutkan selama tiga tahun."));

children.push(h2("7.3  Proyeksi Laba Rugi"));
children.push(p("Proyeksi laba rugi menunjukkan kerugian kecil pada kuartal pertama karena biaya peluncuran dan gaji tetap, lalu berbalik menjadi laba pada kuartal kedua. Laba meningkat pada kuartal ketiga dan keempat seiring bertambahnya klien pemeliharaan dan pelanggan Nalar Care."));

children.push(caption("Tabel 7.3  Proyeksi Laba Rugi Tahun 2027 (Rp juta)"));
children.push(...table(
  ["Keterangan", "Q1", "Q2", "Q3", "Q4", "Total"],
  [
    ["Pendapatan", "19,3", "47,8", "75,8", "108,9", "251,8"],
    ["Beban model dan cloud", "1,5", "3,8", "6,1", "8,7", "20,1"],
    [{ text: "Laba kotor", bold: true }, { text: "17,7", bold: true }, { text: "43,9", bold: true }, { text: "69,7", bold: true }, { text: "100,2", bold: true }, { text: "231,6", bold: true }],
    ["Gaji dan tunjangan", "13,5", "22,5", "22,5", "22,5", "81,0"],
    ["Pemasaran", "7,5", "4,5", "4,5", "4,5", "21,0"],
    ["Sewa kantor", "4,5", "4,5", "4,5", "4,5", "18,0"],
    ["Utilitas dan transportasi", "3,0", "3,0", "3,0", "3,0", "12,0"],
    ["Lain-lain", "1,5", "1,5", "1,5", "1,5", "6,0"],
    [{ text: "EBITDA", bold: true }, { text: "-12,2", bold: true }, { text: "8,0", bold: true }, { text: "33,7", bold: true }, { text: "64,2", bold: true }, { text: "93,7", bold: true }],
    ["Penyusutan", "1,3", "1,3", "1,3", "1,3", "5,0"],
    ["Amortisasi", "1,0", "1,0", "1,0", "1,0", "4,0"],
    ["EBIT", "-14,5", "5,8", "31,5", "62,0", "84,7"],
    ["Beban bunga", "0,5", "0,5", "0,5", "0,5", "1,8"],
    [{ text: "Laba sebelum pajak", bold: true }, { text: "-15,0", bold: true }, { text: "5,3", bold: true }, { text: "31,0", bold: true }, { text: "61,5", bold: true }, { text: "82,8", bold: true }],
    ["Pajak final 0,5%", "0,1", "0,2", "0,4", "0,5", "1,3"],
    [{ text: "Laba bersih", bold: true }, { text: "-15,1", bold: true }, { text: "5,0", bold: true }, { text: "30,6", bold: true }, { text: "61,0", bold: true }, { text: "81,6", bold: true }]
  ],
  [3026, 1200, 1200, 1200, 1200, 1200],
  { size: 18, aligns: [AlignmentType.LEFT, AlignmentType.RIGHT, AlignmentType.RIGHT, AlignmentType.RIGHT, AlignmentType.RIGHT, AlignmentType.RIGHT] }
));
children.push(p("Catatan: angka dibulatkan ke satu desimal, sehingga penjumlahan baris dapat berbeda tipis. Pajak final dihitung dari pendapatan, sesuai ketentuan PPh final UMKM.", { size: 19, italics: true, color: GRAY }));

children.push(h2("7.4  Proyeksi Arus Kas"));
children.push(p("Arus kas memperhitungkan pembayaran pokok KUR sebesar Rp 2,5 juta per kuartal dan penagihan piutang. Saldo kas terendah terjadi pada kuartal pertama, yaitu sekitar Rp 14,7 juta, masih di atas kebutuhan operasional satu bulan. Mulai kuartal ketiga, kas menumpuk dan dapat dipakai untuk ekspansi."));

children.push(caption("Tabel 7.4  Proyeksi Arus Kas Tahun 2027 (Rp juta)"));
children.push(...table(
  ["Keterangan", "Q1", "Q2", "Q3", "Q4", "Total"],
  [
    ["Kas awal", "30,0", "14,7", "19,5", "49,9", "30,0"],
    ["Penerimaan dari pelanggan", "19,3", "47,8", "75,8", "98,0", "240,9"],
    ["Pembayaran beban operasional", "-32,0", "-40,3", "-42,5", "-45,2", "-160,0"],
    ["Pajak", "-0,1", "-0,2", "-0,4", "-0,5", "-1,2"],
    ["Perubahan modal kerja", "0,0", "0,0", "0,0", "2,0", "2,0"],
    [{ text: "Arus kas operasi", bold: true }, { text: "-12,8", bold: true }, { text: "7,3", bold: true }, { text: "32,9", bold: true }, { text: "54,3", bold: true }, { text: "81,7", bold: true }],
    ["Pembayaran pokok KUR", "-2,5", "-2,5", "-2,5", "-2,5", "-10,0"],
    [{ text: "Arus kas bersih", bold: true }, { text: "-15,3", bold: true }, { text: "4,8", bold: true }, { text: "30,4", bold: true }, { text: "51,8", bold: true }, { text: "71,7", bold: true }],
    [{ text: "Kas akhir", bold: true }, { text: "14,7", bold: true }, { text: "19,5", bold: true }, { text: "49,9", bold: true }, { text: "101,7", bold: true }, { text: "101,7", bold: true }]
  ],
  [3026, 1200, 1200, 1200, 1200, 1200],
  { size: 18, aligns: [AlignmentType.LEFT, AlignmentType.RIGHT, AlignmentType.RIGHT, AlignmentType.RIGHT, AlignmentType.RIGHT, AlignmentType.RIGHT] }
));

children.push(p("Kas akhir tahun sebesar Rp 101,7 juta terdiri atas kas operasional, piutang Rp 10,9 juta, dan kewajiban KUR tersisa Rp 20 juta. Perusahaan tidak merencanakan belanja modal besar pada tahun pertama. Sisa kas dipakai sebagai cadangan tiga bulan biaya operasional dan modal ekspansi tahun kedua."));

children.push(h2("7.5  Proyeksi Neraca"));
children.push(p("Neraca awal mencerminkan dana yang baru diterima dan langsung dialokasikan. Neraca akhir tahun menunjukkan posisi keuangan setelah satu tahun operasi. Ekuitas tumbuh dari modal disetor dan laba ditahan, tanpa tambahan utang baru."));

children.push(caption("Tabel 7.5  Neraca Awal dan Akhir Tahun 2027 (Rp juta)"));
children.push(...table(
  ["Keterangan", "Awal 2027", "Akhir 2027"],
  [
    [{ text: "ASET", bold: true, fill: "DCE6F1" }, { text: "", fill: "DCE6F1" }, { text: "", fill: "DCE6F1" }],
    ["Kas dan setara kas", "30,0", "101,7"],
    ["Piutang usaha", "0,0", "10,9"],
    ["Peralatan (neto)", "15,0", "10,0"],
    ["Perangkat lunak (neto)", "12,0", "8,0"],
    ["Sewa dibayar di muka", "3,0", "3,0"],
    [{ text: "Total aset", bold: true }, { text: "60,0", bold: true }, { text: "133,6", bold: true }],
    [{ text: "LIABILITAS", bold: true, fill: "DCE6F1" }, { text: "", fill: "DCE6F1" }, { text: "", fill: "DCE6F1" }],
    ["Utang KUR", "30,0", "20,0"],
    ["Utang usaha", "0,0", "2,0"],
    [{ text: "Total liabilitas", bold: true }, { text: "30,0", bold: true }, { text: "22,0", bold: true }],
    [{ text: "EKUITAS", bold: true, fill: "DCE6F1" }, { text: "", fill: "DCE6F1" }, { text: "", fill: "DCE6F1" }],
    ["Modal disetor", "30,0", "30,0"],
    ["Laba ditahan", "0,0", "81,6"],
    [{ text: "Total ekuitas", bold: true }, { text: "30,0", bold: true }, { text: "111,6", bold: true }],
    [{ text: "Total liabilitas dan ekuitas", bold: true }, { text: "60,0", bold: true }, { text: "133,6", bold: true }]
  ],
  [3800, 2613, 2613],
  { size: 18, aligns: [AlignmentType.LEFT, AlignmentType.RIGHT, AlignmentType.RIGHT] }
));

children.push(p("Rasio kas dan piutang terhadap seluruh liabilitas mencapai 5,1 kali, jauh di atas batas aman satu kali. Rasio utang terhadap ekuitas sekitar 0,2 kali, sehingga perusahaan memiliki ruang untuk mengambil pembiayaan tambahan bila diperlukan. Namun penambahan utang tidak direncanakan selama arus kas operasi masih positif."));

children.push(h2("7.6  Analisis Kelayakan"));
children.push(p("Titik impas dihitung dari biaya tetap kuartal kedua, yaitu gaji, sewa, utilitas, pemasaran, penyusutan, amortisasi, bunga, dan biaya lain-lain. Dengan margin kontribusi 92% setelah biaya model, biaya tetap Rp 38,7 juta per kuartal membutuhkan pendapatan sekitar Rp 42,1 juta per kuartal atau Rp 14,0 juta per bulan. Pendapatan kuartal kedua sebesar Rp 47,8 juta sudah melewati ambang tersebut, sehingga BEP tercapai sekitar bulan kelima."));

children.push(caption("Tabel 7.6  Indikator Kelayakan"));
children.push(...table(
  ["Indikator", "Nilai", "Keterangan"],
  [
    ["BEP pendapatan", "Rp 14,0 juta per bulan", "Biaya tetap dibagi margin kontribusi 92%"],
    ["Waktu mencapai BEP", "Bulan ke-5 (Mei 2027)", "Pendapatan kuartal kedua melewati ambang BEP"],
    ["Laba bersih tahun pertama", "Rp 81,6 juta", "Margin bersih 32,4%"],
    ["Return on investment tahun pertama", "136%", "Laba bersih dibagi modal awal Rp 60 juta"],
    ["Payback period", "Sekitar 11 bulan", "Arus kas kumulatif menutup modal awal"],
    ["Rasio kas dan piutang", "5,1 kali", "Kas dan piutang dibagi seluruh liabilitas"],
    ["Rasio utang terhadap ekuitas", "0,2 kali", "Utang dibagi ekuitas"],
    ["Margin kontribusi", "92%", "Setelah biaya model dan cloud 8%"]
  ],
  [3800, 2600, 2626],
  { size: 18, aligns: [AlignmentType.LEFT, AlignmentType.LEFT, AlignmentType.LEFT] }
));

children.push(p("Angka ROI tahun pertama terlihat tinggi karena gaji pendiri di bawah harga pasar. Jika gaji pendiri dinaikkan menjadi Rp 3,5 juta per orang per bulan sejak Januari, laba bersih tahun pertama turun menjadi sekitar Rp 23,1 juta dan ROI menjadi 38,5%. Kedua skenario masih layak, tetapi skenario kedua menunjukkan bahwa bisnis belum mampu membayar gaji pasar penuh tanpa pertumbuhan pendapatan. Hal ini menjadi alasan utama penekanan pada pendapatan berulang di tahun kedua."));

children.push(h2("7.7  Proyeksi Tiga Tahun", { pageBreakBefore: true }));
children.push(p("Proyeksi tiga tahun menggunakan asumsi pertumbuhan moderat: pendapatan naik 138% pada 2028 dan 37% pada 2029. Pertumbuhan tahun kedua didorong oleh penambahan tenaga penjualan dan pelanggan Nalar Care yang menumpuk. Pertumbuhan tahun ketiga melambat karena kapasitas tim dan pasar Solo Raya mulai jenuh, sehingga ekspansi ke Semarang dan Yogyakarta menjadi agenda utama."));

children.push(caption("Tabel 7.7  Proyeksi Kinerja Tiga Tahun"));
children.push(...table(
  ["Indikator", "2027", "2028", "2029"],
  [
    ["Pendapatan (Rp juta)", "251,8", "600,0", "820,0"],
    ["EBITDA (Rp juta)", "93,7", "140,0", "230,0"],
    ["Laba bersih (Rp juta)", "81,6", "108,0", "180,0"],
    ["Margin EBITDA", "37,2%", "23,3%", "28,0%"],
    ["Margin bersih", "32,4%", "18,0%", "22,0%"],
    ["Karyawan tetap", "3", "6", "9"],
    ["Pendapatan per karyawan (Rp juta)", "83,9", "100,0", "91,1"]
  ],
  [4000, 1600, 1700, 1726],
  { aligns: [AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.CENTER, AlignmentType.CENTER] }
));

children.push(p("Penurunan margin pada tahun kedua disebabkan oleh perekrutan teknisi dan account manager serta kenaikan gaji pendiri. Margin pulih pada tahun ketiga setelah pendapatan berulang menutup biaya tetap. Perusahaan tidak membutuhkan tambahan modal eksternal dalam tiga tahun; ekspansi dibiayai dari arus kas operasi dan laba ditahan."));
children.push(p("Skenario pesimistis disiapkan dengan asumsi pendapatan 30% lebih rendah pada setiap tahun. Pada skenario ini, perusahaan tetap mencapai BEP pada kuartal ketiga dan menutup tahun pertama dengan laba kecil. Skenario optimistis tidak dipakai sebagai dasar perencanaan agar target tidak menjadi terlalu mudah untuk dinyatakan berhasil."));
