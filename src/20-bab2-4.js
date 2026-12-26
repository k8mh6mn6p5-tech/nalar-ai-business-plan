// ================= BAB 2 =================
children.push(...chapter("BAB 2", "DESKRIPSI USAHA"));

children.push(h2("2.1  Profil Perusahaan"));
children.push(p("Nalar AI didirikan untuk menjawab satu masalah praktis: banyak UMKM tahu AI penting, tetapi tidak tahu harus mulai dari mana. Perusahaan mengambil peran sebagai pelaksana, bukan sekadar penasihat. Tim datang, memetakan pekerjaan yang paling membebani, memasang sistem, melatih staf, dan memantau hasil setelah sistem berjalan."));
children.push(p("Perusahaan direncanakan berbadan hukum Perseroan Terbatas agar dapat menandatangani kontrak dengan instansi, mengikuti pengadaan, dan menerima pembiayaan bank. Pendirian dilakukan pada kuartal pertama 2027, diikuti pengurusan NIB, NPWP badan usaha, rekening perusahaan, dan pendaftaran merek."));

children.push(caption("Tabel 2.1  Profil Perusahaan"));
children.push(...table(
  ["Keterangan", "Uraian"],
  [
    ["Nama perusahaan", "PT Nalar Cerdas Nusantara"],
    ["Merek dagang", "Nalar AI, dengan unit Nalar Studio dan produk Nalar Care"],
    ["Bentuk badan usaha", "Perseroan Terbatas"],
    ["Tanggal pendirian", "Januari 2027 (rencana)"],
    ["Alamat kantor", "Solo Technopark, Jl. Ki Hajar Dewantara No. 19, Jebres, Surakarta, Jawa Tengah 57126"],
    ["Bidang usaha", "Jasa konsultasi dan implementasi AI, pengembangan perangkat lunak, dan perdagangan lisensi perangkat lunak berlangganan"],
    ["Jumlah pendiri", "3 orang"],
    ["Modal awal", "Rp 60.000.000 (modal sendiri Rp 30.000.000 dan KUR Rp 30.000.000)"],
    ["Jumlah karyawan tahun pertama", "3 pendiri dan 1 tenaga administrasi paruh waktu"]
  ],
  [2600, 6426],
  { firstColBold: true }
));

children.push(h2("2.2  Visi dan Misi"));
children.push(callout("Visi", [
  "Menjadi mitra adopsi kecerdasan artifisial paling dipercaya bagi UMKM Indonesia, dimulai dari Solo Raya."
]));
children.push(p("Misi perusahaan diterjemahkan menjadi lima komitmen kerja yang dapat diukur."));
children.push(...numlist([
  "Menyederhanakan AI menjadi layanan yang dapat dipakai pemilik usaha tanpa latar belakang teknis.",
  "Memberikan pendampingan langsung, bukan sekadar menjual lisensi perangkat lunak.",
  "Membuktikan hasil melalui indikator yang disepakati sebelum proyek dimulai.",
  "Menjaga data pelanggan dengan standar keamanan dan kepatuhan yang berlaku.",
  "Membangun tim lokal yang tumbuh bersama bisnis dan berkontribusi pada ekosistem digital Solo."
], "num1"));

children.push(h2("2.3  Produk dan Layanan"));
children.push(p("Nalar AI memiliki dua lini produk yang dirancang untuk saling melengkapi. Nalar Studio menghasilkan pendapatan di awal hubungan dengan klien. Nalar Care menjaga hubungan itu tetap hidup melalui langganan bulanan. Klien dapat masuk melalui salah satu lini, lalu berpindah atau menambah lini lainnya."));

children.push(h3("Nalar Studio: jasa implementasi AI"));
children.push(p("Nalar Studio menawarkan lima paket jasa. Setiap paket memiliki lingkup, durasi, dan keluaran yang jelas agar klien tidak membeli janji yang kabur."));

children.push(caption("Tabel 2.2  Paket Layanan Nalar Studio"));
children.push(...table(
  ["Paket", "Isi layanan", "Harga", "Durasi"],
  [
    ["Audit dan peta jalan AI", "Wawancara proses, pemetaan peluang, prioritas use case, rekomendasi alat", "Rp 1.500.000", "1 minggu"],
    ["Nalar Chatbot Starter", "Chatbot WhatsApp, FAQ, katalog dasar, alih ke agen manusia", "Rp 3.500.000 + Rp 500.000/bulan", "2 minggu"],
    ["Nalar Chatbot Growth", "Dua nomor WhatsApp, integrasi katalog dan CRM, laporan bulanan", "Rp 7.500.000 + Rp 1.000.000/bulan", "3 minggu"],
    ["Otomasi konten dan laporan", "Template konten, penjadwalan unggahan, laporan penjualan otomatis", "Rp 4.500.000", "2 minggu"],
    ["Workshop AI untuk UMKM", "Pelatihan satu hari untuk 20 peserta, modul, sertifikat", "Rp 2.500.000/sesi", "1 hari"]
  ],
  [2100, 3900, 2100, 926],
  { aligns: [AlignmentType.LEFT, AlignmentType.LEFT, AlignmentType.LEFT, AlignmentType.CENTER], size: 18 }
));

children.push(p("Harga paket dihitung dari nilai penghematan yang diterima klien, bukan dari jumlah jam kerja tim. Sebagai contoh, sebuah toko yang menerima 300 percakapan WhatsApp per bulan dan menghabiskan dua jam per hari untuk menjawab dapat menghemat sekitar 40 jam kerja per bulan. Dengan biaya langganan Rp 500 ribu, penghematan tersebut jauh lebih besar daripada biaya layanan."));

children.push(h3("Nalar Care: langganan layanan pelanggan berbasis AI"));
children.push(p("Nalar Care adalah produk SaaS yang menghubungkan nomor WhatsApp bisnis dengan model bahasa dan basis pengetahuan milik klien. Produk ini menjawab pertanyaan berulang, menampilkan katalog, mencatat calon pesanan, dan mengalihkan percakapan rumit kepada staf manusia. Dasbor klien menampilkan jumlah percakapan, pertanyaan yang tidak terjawab, dan tingkat penyelesaian tanpa manusia."));

children.push(caption("Tabel 2.3  Paket Langganan Nalar Care"));
children.push(...table(
  ["Fitur", "Basic", "Pro", "Business"],
  [
    ["Harga per bulan", "Rp 299.000", "Rp 599.000", "Rp 999.000"],
    ["Nomor WhatsApp", "1", "2", "5"],
    ["Percakapan AI per bulan", "500", "2.000", "5.000"],
    ["Katalog dan FAQ", "Ya", "Ya", "Ya"],
    ["Alih ke agen manusia", "Ya", "Ya", "Ya"],
    ["Analitik dan laporan", "Ringkas", "Lengkap", "Lengkap dan ekspor"],
    ["Integrasi CRM atau API", "Tidak", "Terbatas", "Penuh"],
    ["Dukungan", "Jam kerja", "Prioritas", "Pendamping khusus"]
  ],
  [3600, 1800, 1800, 1826],
  { aligns: [AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.CENTER, AlignmentType.CENTER] }
));

children.push(p("Paket Basic ditujukan untuk usaha yang baru memulai otomasi dan ingin menguji manfaatnya. Paket Pro menjadi pilihan utama karena mencakup dua nomor dan analitik lengkap. Paket Business ditujukan untuk klien dengan volume tinggi atau beberapa cabang. Harga dapat disesuaikan untuk kontrak tahunan dengan potongan dua bulan."));

children.push(h2("2.4  Ukuran Bisnis"));
children.push(p("Berdasarkan kriteria usaha mikro, kecil, dan menengah dalam Peraturan Pemerintah Nomor 7 Tahun 2021, Nalar AI termasuk usaha kecil pada tahun pertama. Perusahaan tidak berniat menjadi besar dengan cepat. Prioritasnya adalah mencapai laba sehat, retensi pelanggan yang tinggi, dan proses yang dapat diulang sebelum menambah karyawan."));

children.push(caption("Tabel 2.4  Target Ukuran Bisnis Tiga Tahun"));
children.push(...table(
  ["Indikator", "2027", "2028", "2029"],
  [
    ["Karyawan tetap", "3", "6", "9"],
    ["Proyek Nalar Studio per tahun", "24", "31", "40"],
    ["Klien pemeliharaan aktif (akhir tahun)", "20", "22", "24"],
    ["Pelanggan Nalar Care (akhir tahun)", "45", "90", "120"],
    ["Pendapatan (Rp juta)", "251,8", "600,0", "820,0"]
  ],
  [4200, 1600, 1600, 1626],
  { aligns: [AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.CENTER, AlignmentType.CENTER] }
));

children.push(p("Pada tahun kedua, perusahaan menambah dua teknisi AI dan satu account manager. Pada tahun ketiga, penambahan terjadi di tim layanan pelanggan dan penjualan. Penambahan karyawan dilakukan setelah pendapatan berulang menutup biaya tetap, bukan sebelum. Prinsip ini menjaga arus kas tetap positif meskipun ada proyek yang tertunda."));

children.push(h2("2.5  Peralatan dan Personel Kantor"));
children.push(p("Kantor operasional menggunakan ruang kerja bersama di Solo Technopark. Model sewa per meja dipilih untuk menekan biaya awal dan memberi akses ruang rapat, internet, serta alamat bisnis yang kredibel. Peralatan dibeli seperlunya; pendiri menggunakan perangkat pribadi untuk pekerjaan yang tidak memerlukan perangkat khusus."));

children.push(caption("Tabel 2.5  Peralatan Kantor Tahun Pertama"));
children.push(...table(
  ["Peralatan", "Jumlah", "Harga satuan", "Total"],
  [
    ["Laptop kerja", "2 unit", "Rp 6.000.000", "Rp 12.000.000"],
    ["Printer multifungsi", "1 unit", "Rp 1.500.000", "Rp 1.500.000"],
    ["Ponsel uji WhatsApp", "1 unit", "Rp 1.500.000", "Rp 1.500.000"],
    [{ text: "Total", bold: true }, "", "", { text: "Rp 15.000.000", bold: true }]
  ],
  [3800, 1400, 1900, 1926],
  { aligns: [AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.RIGHT, AlignmentType.RIGHT] }
));

children.push(p("Personel tahun pertama terdiri atas tiga pendiri dan satu tenaga administrasi paruh waktu yang mulai bekerja pada kuartal kedua. Tenaga administrasi menangani penjadwalan, penagihan, dan pencatatan pengeluaran. Dengan struktur ini, biaya gaji tetap terkendali dan pendiri dapat fokus pada penjualan serta pengiriman layanan."));

children.push(h2("2.6  Latar Belakang Pengusaha"));
children.push(p("Nalar AI didirikan oleh tiga mahasiswa Teknik Informatika Universitas Muhammadiyah Surakarta yang telah menjalani magang dan proyek lepas di bidang pengembangan web, analisis data, dan pemasaran digital. Kombinasi kemampuan teknis dan pemasaran menjadi alasan utama pemilihan tim. Bisnis layanan AI gagal bukan hanya karena teknologinya salah, tetapi juga karena tidak ada yang mampu menjelaskan manfaatnya kepada pemilik usaha."));
children.push(p("Pengalaman organisasi dan kepanitiaan menjadi modal awal untuk membangun jaringan. Kampus, komunitas UMKM, dan program pengabdian masyarakat menjadi kanal pertama untuk mendapatkan klien percontohan. Pendiri juga mengikuti pelatihan pemasaran digital dan keamanan data untuk menutup celah kompetensi yang tidak diajarkan di kelas."));

children.push(caption("Tabel 2.6  Tim Pendiri"));
children.push(...table(
  ["Nama", "Peran", "Latar belakang", "Tanggung jawab utama"],
  [
    ["[Nama Mahasiswa]", "Direktur Utama", "Mahasiswa Teknik Informatika UMS, pengalaman magang pengembangan web dan analisis data", "Strategi, penjualan, keuangan, kemitraan"],
    ["[Rekan Pendiri 1]", "Chief Technology Officer", "Mahasiswa Teknik Informatika UMS, pengalaman membangun aplikasi web dan integrasi API", "Produk, rekayasa, keamanan data, dukungan teknis"],
    ["[Rekan Pendiri 2]", "Chief Marketing Officer dan COO", "Mahasiswa Teknik Informatika UMS, pengalaman pemasaran digital dan pengelolaan komunitas", "Pemasaran, operasi, keberhasilan pelanggan"]
  ],
  [2000, 1800, 3000, 2226],
  { size: 18 }
));

// ================= BAB 3 =================
children.push(...chapter("BAB 3", "RENCANA PRODUKSI DAN OPERASIONAL"));

children.push(h2("3.1  Proses Layanan"));
children.push(p("Proses layanan Nalar AI dirancang seperti proyek perangkat lunak: ada tahap diagnosis, desain, persetujuan, pengerjaan, pengujian, serah terima, dan pemeliharaan. Setiap tahap memiliki keluaran yang diserahkan kepada klien, sehingga kemajuan dapat diperiksa dan pembayaran dapat dikaitkan dengan hasil."));

children.push(caption("Tabel 3.1  Tahapan Proses Layanan"));
children.push(...table(
  ["Tahap", "Aktivitas", "Durasi", "Keluaran"],
  [
    ["1. Diagnosis", "Wawancara pemilik, pengamatan alur percakapan, penghitungan volume pesan", "2 sampai 3 hari", "Ringkasan masalah dan data awal"],
    ["2. Desain solusi", "Pemilihan use case, alur percakapan, kebutuhan data, estimasi biaya", "3 sampai 5 hari", "Dokumen solusi dan penawaran"],
    ["3. Kontrak", "Kesepakatan lingkup, harga, jadwal, dan syarat data", "1 sampai 2 hari", "Kontrak dan uang muka 50%"],
    ["4. Konfigurasi", "Penyusunan basis pengetahuan, integrasi kanal, pengaturan eskalasi", "5 sampai 10 hari", "Sistem siap uji"],
    ["5. Uji coba", "Pengujian 50 pertanyaan, uji beban, pemeriksaan jawaban salah", "2 sampai 3 hari", "Laporan pengujian dan perbaikan"],
    ["6. Serah terima", "Pelatihan staf, penyerahan akses, dokumentasi", "1 hari", "Sistem aktif dan panduan penggunaan"],
    ["7. Pemeliharaan", "Pemantauan, pembaruan basis pengetahuan, laporan bulanan", "Bulanan", "Laporan kinerja dan rekomendasi"]
  ],
  [1500, 4300, 1300, 1926],
  { size: 18, aligns: [AlignmentType.LEFT, AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.LEFT] }
));

children.push(p("Rata-rata satu proyek Starter membutuhkan dua minggu kerja dan sekitar 30 jam tim. Proyek Growth membutuhkan tiga minggu dan sekitar 50 jam. Dengan tiga pendiri, kapasitas maksimum sekitar lima proyek per bulan, tetapi target operasional dibatasi dua proyek per bulan agar ada waktu untuk pengembangan produk dan penjualan."));

children.push(h2("3.2  Teknologi yang Digunakan"));
children.push(p("Arsitektur Nalar AI sengaja dibuat modular. Model bahasa, kanal pesan, dan basis data dipisahkan melalui lapisan integrasi, sehingga penggantian penyedia tidak memerlukan penulisan ulang aplikasi. Keputusan ini menambah sedikit pekerjaan awal, tetapi mengurangi risiko ketika harga atau kualitas model berubah."));

children.push(caption("Tabel 3.2  Komponen Teknologi"));
children.push(...table(
  ["Lapisan", "Komponen", "Fungsi"],
  [
    ["Model bahasa", "GPT, Claude, Gemini, dan model open source", "Pemrosesan bahasa, klasifikasi pertanyaan, penyusunan jawaban"],
    ["Orkestrasi", "n8n, Make, dan kode Node.js", "Alur percakapan, integrasi sistem, otomasi tugas"],
    ["Kanal pesan", "WhatsApp Business Platform melalui penyedia resmi", "Penerimaan dan pengiriman pesan, template, status pengiriman"],
    ["Aplikasi", "Next.js, Node.js, PostgreSQL", "Dasbor klien, basis pengetahuan, analitik, manajemen pengguna"],
    ["Infrastruktur", "Cloud AWS atau GCP, object storage, monitoring", "Hosting, pencadangan, pemantauan ketersediaan"],
    ["Keamanan", "Enkripsi, kontrol akses berbasis peran, log audit", "Perlindungan data dan kepatuhan UU PDP"]
  ],
  [1900, 3600, 3526],
  { size: 18 }
));

children.push(p("Keamanan data diperlakukan sebagai bagian dari layanan. Data pelanggan disimpan di wilayah yang disepakati, akses dibatasi berdasarkan peran, dan percakapan tidak dipakai untuk melatih model publik. Perusahaan menandatangani perjanjian pengolahan data dengan klien, menyediakan prosedur penghapusan data, dan menunjuk satu orang sebagai penanggung jawab pelindungan data. Langkah ini mengikuti kewajiban Undang-Undang Nomor 27 Tahun 2022."));

children.push(h2("3.3  Pemasok"));
children.push(p("Nalar AI tidak memproduksi model bahasa sendiri. Perusahaan membeli akses model, infrastruktur cloud, dan kanal WhatsApp dari penyedia resmi, lalu menambahkan lapisan implementasi dan pendampingan. Ketergantungan ini dikelola dengan menyiapkan lebih dari satu pemasok untuk komponen yang paling kritis."));

children.push(caption("Tabel 3.3  Pemasok Utama"));
children.push(...table(
  ["Kategori", "Pemasok", "Peran dalam operasi"],
  [
    ["Model bahasa", "OpenAI, Anthropic, Google", "API model untuk percakapan dan klasifikasi"],
    ["Infrastruktur cloud", "AWS atau GCP", "Hosting aplikasi, basis data, penyimpanan, pencadangan"],
    ["Kanal WhatsApp", "Penyedia resmi WhatsApp Business Platform", "Akses API, verifikasi bisnis, pengiriman template"],
    ["Ruang kerja", "Solo Technopark atau ruang kerja sejenis", "Kantor, ruang rapat, internet, alamat bisnis"],
    ["Desain dan konten", "Freelancer lokal", "Aset visual, video pendek, materi workshop"],
    ["Akuntansi dan pajak", "Jasa akuntansi UMKM", "Pembukuan bulanan, pelaporan pajak, konsultasi KUR"]
  ],
  [2100, 3700, 3226],
  { size: 18 }
));

children.push(p("Untuk model bahasa, perusahaan menerapkan aturan dua pemasok: setiap fitur baru harus dapat dijalankan pada minimal dua penyedia. Aturan ini diuji setiap kuartal dengan memindahkan satu fitur ke penyedia cadangan. Dengan cara itu, kenaikan harga atau gangguan layanan tidak langsung menghentikan operasi."));

children.push(h2("3.4  Aliran Pesanan"));
children.push(p("Aliran pesanan dibuat sederhana agar calon klien tidak melewati banyak langkah administratif. Semua masuk melalui satu pintu, yaitu nomor WhatsApp bisnis dan formulir di situs web, lalu dicatat dalam satu papan kendali."));
children.push(...numlist([
  "Lead masuk melalui WhatsApp, situs web, referensi klien, atau kegiatan komunitas.",
  "Tim mencatat lead, sumber, dan kebutuhan awal, lalu membalas dalam 1x24 jam.",
  "Konsultasi awal 30 menit tanpa biaya untuk memastikan masalah dan anggaran klien.",
  "Jika cocok, tim menyusun proposal dan kontrak dengan lingkup serta jadwal yang jelas.",
  "Klien membayar uang muka 50%; proyek masuk antrean pengerjaan dan mendapat jadwal.",
  "Setelah serah terima dan pelunasan, klien ditawari paket pemeliharaan atau langganan Nalar Care."
], "num2"));

children.push(p("Penagihan dilakukan melalui transfer bank ke rekening perusahaan. Untuk klien berulang, termin dapat diubah menjadi bulanan dengan persetujuan Direktur Utama. Setiap piutang yang lewat 14 hari dari jatuh tempo mendapat pengingat otomatis dan, jika perlu, panggilan langsung."));

children.push(h2("3.5  Kapasitas dan Kendali Mutu"));
children.push(p("Kendali mutu dilakukan pada tiga titik: sebelum sistem diluncurkan, satu minggu setelah peluncuran, dan setiap bulan selama masa pemeliharaan. Pemeriksaan sebelum peluncuran mencakup 50 pertanyaan uji yang mewakili pertanyaan umum, pertanyaan sensitif, dan permintaan yang harus dialihkan ke manusia."));

children.push(caption("Tabel 3.4  Target Mutu Layanan"));
children.push(...table(
  ["Indikator", "Target", "Cara pengukuran"],
  [
    ["Waktu respons chatbot", "Kurang dari 5 detik", "Log percakapan dan pemantauan sistem"],
    ["Percakapan selesai tanpa manusia", "Minimal 60% pada bulan ketiga", "Dasbor Nalar Care"],
    ["Ketersediaan sistem", "99% per bulan", "Pemantauan uptime"],
    ["Waktu tanggap tim manusia", "Kurang dari 1 hari kerja", "Tiket dan riwayat WhatsApp"],
    ["Kepuasan klien", "Minimal 4,5 dari 5", "Survei kuartalan"],
    ["Kesalahan jawaban kritis", "Kurang dari 1%", "Audit sampel 100 percakapan per bulan"]
  ],
  [3200, 2600, 3226],
  { size: 18 }
));

children.push(p("Jika target tidak tercapai, tim menyusun rencana perbaikan dalam lima hari kerja. Klien menerima penjelasan tertulis dan, bila kesalahan disebabkan oleh sistem, perbaikan dilakukan tanpa biaya tambahan. Kebijakan ini menjadi pembeda dari freelancer yang menghilang setelah proyek selesai."));

// ================= BAB 4 =================
children.push(...chapter("BAB 4", "RENCANA PEMASARAN"));

children.push(h2("4.1  Positioning dan Merek"));
children.push(p("Nalar AI ingin dikenal sebagai mitra AI lokal yang bisa dihubungi, bukan sebagai alat asing yang harus dipelajari sendiri. Kalimat kunci yang dipakai dalam semua materi pemasaran adalah: \u201CAI yang bekerja untuk UMKM, dipasang dan didampingi orang lokal.\u201D Kalimat ini menekankan tiga hal: hasil kerja, segmen yang jelas, dan kehadiran manusia."));
children.push(p("Merek dibangun di atas empat pilar. Pertama, sederhana: bahasa pemasaran menghindari istilah teknis yang tidak perlu. Kedua, terukur: setiap klaim disertai angka sebelum dan sesudah. Ketiga, dekat: klien dapat bertemu tim secara langsung. Keempat, bertanggung jawab: data klien dijaga dan sistem dipantau setelah peluncuran."));

children.push(h2("4.2  Strategi Produk"));
children.push(p("Strategi utama adalah land and expand. Klien masuk melalui proyek kecil yang cepat memberi hasil, lalu diperluas ke paket yang lebih besar atau langganan. Contohnya, sebuah toko memulai dengan chatbot Starter, lalu menambah integrasi katalog dan laporan setelah melihat manfaatnya. Pola ini menurunkan risiko bagi klien dan meningkatkan nilai umur pelanggan bagi Nalar AI."));
children.push(p("Peta jalan produk tahun pertama disusun agar setiap kuartal memiliki satu fokus yang jelas. Menambah terlalu banyak fitur di awal akan memecah perhatian tim dan memperlambat penjualan."));

children.push(caption("Tabel 4.1  Peta Jalan Produk Tahun 2027"));
children.push(...table(
  ["Kuartal", "Fokus produk", "Keluaran"],
  [
    ["Q1", "Chatbot WhatsApp dasar dan basis pengetahuan", "Nalar Care versi uji dengan 3 klien percontohan"],
    ["Q2", "Dasbor analitik dan alih ke agen manusia", "Nalar Care versi 1.0 untuk 12 pelanggan"],
    ["Q3", "Integrasi katalog dan CRM", "Paket Pro dan Business siap dijual"],
    ["Q4", "Laporan otomatis dan ekspor data", "Fitur retensi dan paket tahunan"]
  ],
  [1200, 3600, 4226],
  { aligns: [AlignmentType.CENTER, AlignmentType.LEFT, AlignmentType.LEFT] }
));

children.push(h2("4.3  Harga"));
children.push(p("Harga disusun berdasarkan nilai yang diterima klien dan kemampuan bayar segmen UMKM. Nalar AI tidak memakai harga per jam karena sulit diprediksi oleh klien dan mendorong pekerjaan yang lebih lama. Harga paket memberi kepastian biaya sejak awal."));

children.push(caption("Tabel 4.2  Ringkasan Harga"));
children.push(...table(
  ["Layanan", "Model harga", "Keterangan"],
  [
    ["Audit dan peta jalan AI", "Rp 1.500.000 sekali bayar", "Dipotong dari biaya proyek jika klien melanjutkan"],
    ["Chatbot Starter", "Rp 3.500.000 + Rp 500.000/bulan", "Dua minggu pengerjaan, satu nomor WhatsApp"],
    ["Chatbot Growth", "Rp 7.500.000 + Rp 1.000.000/bulan", "Tiga minggu, dua nomor, integrasi CRM"],
    ["Otomasi konten dan laporan", "Rp 4.500.000", "Dua minggu, termasuk pelatihan staf"],
    ["Workshop AI", "Rp 2.500.000 per sesi", "Maksimal 20 peserta, satu hari"],
    ["Nalar Care Basic", "Rp 299.000/bulan", "500 percakapan, satu nomor"],
    ["Nalar Care Pro", "Rp 599.000/bulan", "2.000 percakapan, dua nomor, analitik lengkap"],
    ["Nalar Care Business", "Rp 999.000/bulan", "5.000 percakapan, lima nomor, integrasi penuh"]
  ],
  [3000, 3100, 2926],
  { size: 18 }
));

children.push(p("Potongan diberikan untuk kontrak tahunan Nalar Care sebesar dua bulan gratis, serta untuk klien yang mengambil lebih dari satu paket jasa dalam satu kontrak. Potongan tidak diberikan untuk penurunan harga proyek karena dapat merusak posisi merek. Jika anggaran klien terbatas, lingkup yang dikurangi, bukan harga per unit."));

children.push(h2("4.4  Distribusi"));
children.push(p("Distribusi layanan dilakukan melalui kombinasi saluran langsung dan kemitraan. Nalar Studio membutuhkan hubungan personal, sedangkan Nalar Care dapat dijual secara jarak jauh setelah klien mengenal merek."));
children.push(bullet("Penjualan langsung: pendiri mengunjungi calon klien di Solo Raya, terutama melalui rujukan komunitas dan alumni kampus."));
children.push(bullet("Situs web dan SEO lokal: halaman layanan, studi kasus, dan artikel yang menjawab pertanyaan seperti cara membuat chatbot WhatsApp untuk toko."));
children.push(bullet("Kemitraan komunitas dan instansi: workshop bersama komunitas UMKM, Dinas Koperasi dan UKM, serta program pengabdian kampus."));
children.push(bullet("Rujukan pelanggan: insentif 10% dari nilai proyek pertama untuk klien yang membawa klien baru."));
children.push(bullet("Kanal digital berbayar: iklan Meta dan Google dengan anggaran kecil, diarahkan ke halaman pendaftaran konsultasi gratis."));

children.push(h2("4.5  Promosi"));
children.push(p("Promosi tahun pertama bertumpu pada edukasi, bukan iklan besar. Pemilik UMKM lebih percaya pada contoh nyata dan penjelasan langsung daripada klaim di iklan. Karena itu, sebagian besar anggaran dialokasikan untuk workshop, konten studi kasus, dan kunjungan langsung."));

children.push(caption("Tabel 4.3  Rencana Promosi dan Anggaran Bulanan"));
children.push(...table(
  ["Aktivitas", "Frekuensi", "Biaya per bulan", "Target"],
  [
    ["Konten edukasi di Instagram, TikTok, dan LinkedIn", "8 unggahan", "Rp 400.000", "Membangun kesadaran merek"],
    ["Workshop UMKM bersama komunitas", "2 sesi", "Rp 400.000", "30 calon klien per bulan"],
    ["Iklan Meta dan Google", "Sepanjang bulan", "Rp 500.000", "20 kunjungan ke halaman konsultasi"],
    ["Materi cetak dan merchandise", "Sesuai kebutuhan", "Rp 200.000", "Kredibilitas saat kunjungan"]
  ],
  [3600, 1700, 1800, 1926],
  { size: 18, aligns: [AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.RIGHT, AlignmentType.LEFT] }
));

children.push(p("Promosi peluncuran dilakukan pada kuartal pertama dengan tambahan anggaran Rp 3 juta untuk acara peluncuran kecil, undangan komunitas, dan produksi studi kasus. Setelah itu, anggaran kembali ke Rp 1,5 juta per bulan. Setiap aktivitas dicatat sumber leadnya agar anggaran dapat dipindahkan ke saluran yang paling produktif."));

children.push(h2("4.6  Perkiraan Penjualan"));
children.push(p("Perkiraan penjualan disusun dari kapasitas tim, bukan dari target pasar yang besar. Pada kuartal pertama, tim menyelesaikan tiga proyek sambil membangun produk. Kapasitas meningkat setelah Nalar Care diluncurkan karena pekerjaan berulang berkurang."));

children.push(caption("Tabel 4.4  Perkiraan Penjualan Tahun 2027"));
children.push(...table(
  ["Kuartal", "Proyek Nalar Studio", "Klien pemeliharaan (akhir kuartal)", "Pelanggan Nalar Care (akhir kuartal)", "Pendapatan (Rp juta)"],
  [
    ["Q1", "3", "3", "3", "19,3"],
    ["Q2", "6", "8", "12", "47,8"],
    ["Q3", "7", "14", "28", "75,8"],
    ["Q4", "8", "20", "45", "108,9"],
    [{ text: "Total", bold: true }, { text: "24", bold: true }, { text: "20", bold: true }, { text: "45", bold: true }, { text: "251,8", bold: true }]
  ],
  [1200, 2100, 2300, 2300, 1126],
  { aligns: [AlignmentType.CENTER, AlignmentType.CENTER, AlignmentType.CENTER, AlignmentType.CENTER, AlignmentType.RIGHT], size: 18 }
));

children.push(p("Pendapatan pemeliharaan dihitung dari rata-rata klien aktif selama kuartal, bukan dari jumlah klien di akhir kuartal. Pendapatan Nalar Care dihitung dengan harga rata-rata Rp 350 ribu per pelanggan per bulan, karena sebagian besar pelanggan tahun pertama memilih paket Basic. Asumsi ini sengaja konservatif agar target tidak bergantung pada konversi ke paket yang lebih mahal."));

children.push(h2("4.7  Pengendalian Pemasaran"));
children.push(p("Pemasaran dikendalikan melalui lima indikator mingguan dan tiga indikator bulanan. Rapat mingguan membahas jumlah lead, sumber lead, dan jadwal konsultasi. Rapat bulanan membahas biaya akuisisi, retensi, dan pendapatan berulang. Jika satu indikator menyimpang lebih dari 20% dari target selama dua bulan berturut-turut, anggaran dan pesan pemasaran dievaluasi."));

children.push(caption("Tabel 4.5  Indikator Kendali Pemasaran"));
children.push(...table(
  ["Indikator", "Target", "Frekuensi"],
  [
    ["Lead baru", "25 sampai 30 per bulan", "Mingguan"],
    ["Konversi lead menjadi proyek", "Minimal 8%", "Bulanan"],
    ["Biaya akuisisi pelanggan (CAC)", "Maksimal Rp 1.500.000", "Bulanan"],
    ["Tingkat churn Nalar Care", "Kurang dari 5% per bulan", "Bulanan"],
    ["Pendapatan berulang bulanan (MRR)", "Rp 27,8 juta pada akhir 2027", "Bulanan"],
    ["Nilai kepuasan pelanggan (NPS)", "Lebih dari 40", "Kuartalan"],
    ["Waktu tanggap chatbot", "Kurang dari 5 detik", "Mingguan"]
  ],
  [4200, 3000, 1826],
  { aligns: [AlignmentType.LEFT, AlignmentType.LEFT, AlignmentType.CENTER] }
));
