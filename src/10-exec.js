// ================= RINGKASAN EKSEKUTIF =================
children.push(...chapter("BAGIAN 1", "RINGKASAN EKSEKUTIF"));

children.push(p("PT Nalar Cerdas Nusantara, beroperasi dengan merek Nalar AI, adalah perusahaan teknologi di Surakarta yang membantu usaha mikro, kecil, dan menengah memakai kecerdasan artifisial untuk tiga pekerjaan yang paling sering menyita waktu: menjawab pelanggan, membuat konten, dan menyusun laporan. Perusahaan menjalankan dua lini usaha yang saling menopang. Nalar Studio adalah unit jasa yang merancang dan memasang sistem AI sesuai kebutuhan klien. Nalar Care adalah produk perangkat lunak berlangganan berupa asisten layanan pelanggan berbasis AI untuk WhatsApp."));

children.push(p("Bisnis ini berdiri di atas ketimpangan yang lebar. Indonesia memiliki sekitar 64 juta UMKM yang menyumbang 61,07% produk domestik bruto dan menyerap sekitar 97% tenaga kerja (Kementerian Koperasi dan UKM). Namun lebih dari 90% UMKM belum memanfaatkan AI secara sistematis (Kementerian Ekonomi Kreatif, 2025). Hambatannya bukan hanya harga alat. Survei dan pemberitaan menunjukkan tiga hambatan utama: persepsi bahwa AI terlalu rumit, literasi digital yang rendah, dan tidak adanya pendampingan setelah alat dibeli. Nalar AI mengambil posisi di celah itu. Perusahaan tidak menjual alat lalu pergi, tetapi memasang, melatih, dan mendampingi."));

children.push(p("Model pendapatan terdiri atas tiga aliran. Pertama, biaya proyek dari Nalar Studio untuk audit, pemasangan chatbot, otomasi konten, dan pelatihan. Kedua, biaya pemeliharaan bulanan dari klien proyek yang melanjutkan pendampingan. Ketiga, langganan Nalar Care yang memberi pendapatan berulang tanpa bergantung pada proyek baru. Pada tahun pertama, proyek jasa menyumbang 47,7% pendapatan, pemeliharaan 25,0%, dan langganan SaaS 27,3%."));

children.push(p("Ada empat alasan Nalar AI berbeda dari agensi digital biasa. Pertama, fokus pada satu kategori klien, yaitu UMKM, sehingga materi penjualan, harga, dan alur implementasi dapat distandarkan. Kedua, kehadiran lokal di Solo Raya: klien dapat bertemu tim, pelatihan dilakukan di tempat, dan pendampingan tidak bergantung pada panggilan video. Ketiga, kombinasi jasa dan produk membuat perusahaan tidak kehilangan pendapatan ketika satu proyek selesai. Keempat, sistem dibangun di atas lapisan abstraksi multi-model, sehingga produk tidak terikat pada satu penyedia model bahasa dan dapat menyesuaikan biaya serta kualitas."));

children.push(p("Tim pendiri terdiri atas tiga orang dengan pembagian peran yang jelas: Direktur Utama untuk strategi, penjualan, dan kemitraan; Chief Technology Officer untuk produk, rekayasa, dan keamanan data; Chief Marketing Officer yang merangkap Chief Operating Officer untuk pemasaran, operasi, dan keberhasilan pelanggan. Ketiganya memiliki latar belakang Teknik Informatika dan pengalaman magang di bidang pengembangan perangkat lunak, analisis data, dan pemasaran digital. Struktur ini sengaja ramping agar biaya tetap rendah pada tahun pertama."));

children.push(caption("Tabel 0.1  Sorotan Keuangan Nalar AI"));
children.push(...table(
  ["Indikator", "Tahun 2027", "Tahun 2029"],
  [
    ["Pendapatan", "Rp 251,8 juta", "Rp 820,0 juta"],
    ["EBITDA", "Rp 93,7 juta", "Rp 230,0 juta"],
    ["Laba bersih", "Rp 81,6 juta", "Rp 180,0 juta"],
    ["Margin bersih", "32,4%", "22,0%"],
    ["Titik impas (BEP)", "Bulan ke-5", "Tercapai"],
    ["Kebutuhan modal awal", "Rp 60,0 juta", "Tidak ada tambahan"],
    ["Return on investment tahun 1", "136%", "Tidak berlaku"]
  ],
  [3600, 2713, 2713],
  { aligns: [AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.CENTER] }
));

children.push(p("Target operasional tahun pertama disusun per kuartal. Pada kuartal pertama, perusahaan menyelesaikan legalitas, menyiapkan kantor, dan menutup tiga proyek percontohan. Kuartal kedua menjadi titik balik: Nalar Care versi komersial diluncurkan, dua belas pelanggan berlangganan, dan operasi mencapai titik impas. Kuartal ketiga dan keempat dipakai untuk menambah klien pemeliharaan dan pelanggan SaaS tanpa menambah biaya tetap secara berarti."));

children.push(caption("Tabel 0.2  Tonggak Operasional Tahun 2027"));
children.push(...table(
  ["Kuartal", "Fokus", "Target terukur"],
  [
    ["Q1", "Legalitas, kantor, dan proyek percontohan", "PT berdiri, NIB dan NPWP terbit, 3 proyek selesai, 3 klien pemeliharaan"],
    ["Q2", "Peluncuran Nalar Care dan efisiensi operasi", "12 pelanggan SaaS, 8 klien pemeliharaan, BEP tercapai"],
    ["Q3", "Ekspansi pemasaran dan kemitraan komunitas", "28 pelanggan SaaS, 14 klien pemeliharaan, 2 kemitraan komunitas"],
    ["Q4", "Penguatan pendapatan berulang", "45 pelanggan SaaS, 20 klien pemeliharaan, MRR Rp 27,8 juta"]
  ],
  [1200, 3400, 4426],
  { aligns: [AlignmentType.CENTER, AlignmentType.LEFT, AlignmentType.LEFT] }
));

children.push(p("Perusahaan membutuhkan dana awal Rp 60 juta, terdiri atas modal sendiri Rp 30 juta dari tiga pendiri dan KUR Rp 30 juta dengan bunga 6% per tahun. Dana dipakai untuk peralatan kerja, pengembangan produk Nalar Care, sewa kantor, dan modal kerja. Dengan proyeksi pendapatan Rp 251,8 juta dan laba bersih Rp 81,6 juta pada tahun pertama, investasi awal diperkirakan kembali dalam sekitar sebelas bulan operasional."));

// ================= BAB 1 =================
children.push(...chapter("BAB 1", "ANALISIS LINGKUNGAN DAN INDUSTRI"));

children.push(h2("1.1  Gambaran Umum Industri"));
children.push(p("Industri yang dimasuki Nalar AI berada di persimpangan tiga sektor: teknologi informasi, jasa konsultasi bisnis, dan perdagangan digital. Nilai ekonominya berasal dari penghematan biaya dan tambahan penjualan yang diperoleh klien setelah pekerjaan berulang diambil alih oleh sistem. Karena itu, pasar yang dilayani bukan pasar perangkat lunak semata, melainkan pasar jasa yang hasilnya diukur dari waktu respons, jumlah percakapan yang tertangani, dan konversi penjualan."));
children.push(p("Di tingkat nasional, UMKM adalah tulang punggung ekonomi. Kementerian Koperasi dan UKM mencatat sekitar 64 juta unit usaha dengan kontribusi 61,07% terhadap PDB dan penyerapan sekitar 97% tenaga kerja. Data SIDT-UMKM per 31 Desember 2025 mencatat 30,21 juta UMKM non-pertanian, dan Jawa Tengah mencatat 4,45 juta unit atau 14,73% dari total nasional. Solo Raya, sebagai bagian dari Jawa Tengah, memiliki basis UMKM yang padat di sektor perdagangan, kuliner, kerajinan, dan jasa."));
children.push(p("Di sisi teknologi, adopsi AI masyarakat Indonesia sudah tinggi, tetapi belum merata di dunia usaha. PwC mencatat 69% responden Indonesia pernah menggunakan AI dalam satu tahun terakhir, di atas rata-rata global 54%. Survei UKM Indonesia bersama ICCI pada 2025 terhadap 204 pelaku UMKM menemukan 67,65% responden sudah menggunakan AI, terutama untuk diskusi dan ideasi, sementara penggunaan untuk otomasi administrasi baru 33,3% dan pengolahan data 32,8%. Artinya, minat sudah ada, tetapi pemakaian masih dangkal dan belum terhubung ke operasi bisnis."));

children.push(caption("Tabel 1.1  Indikator Pasar Utama"));
children.push(...table(
  ["Indikator", "Angka", "Sumber"],
  [
    ["Jumlah UMKM nasional", "Sekitar 64 juta unit", "Kementerian Koperasi dan UKM"],
    ["UMKM non-pertanian", "30,21 juta unit", "SIDT-UMKM, 31 Desember 2025"],
    ["Kontribusi UMKM terhadap PDB", "61,07%", "Kementerian Koperasi dan UKM"],
    ["Penyerapan tenaga kerja UMKM", "Sekitar 97%", "Kementerian Koperasi dan UKM"],
    ["UMKM Jawa Tengah", "4,45 juta unit (14,73% nasional)", "SIDT-UMKM, 31 Desember 2025"],
    ["UMKM yang belum memakai AI secara optimal", "Lebih dari 90%", "Kementerian Ekonomi Kreatif, 2025"],
    ["Penduduk yang mengakses internet", "72,78%", "BPS, 2024"],
    ["Responden UMKM yang sudah memakai AI", "67,65% dari 204 responden", "Survei UKM Indonesia dan ICCI, 2025"]
  ],
  [3500, 2900, 2626],
  { aligns: [AlignmentType.LEFT, AlignmentType.CENTER, AlignmentType.LEFT] }
));

children.push(p("Struktur industri terdiri atas empat lapis. Lapis pertama adalah penyedia model bahasa dan infrastruktur komputasi, seperti OpenAI, Anthropic, Google, dan penyedia cloud. Lapis kedua adalah platform aplikasi vertical dan omnichannel, seperti Kata.ai, Mekari Qontak, dan WATI. Lapis ketiga adalah agensi dan integrator yang menyesuaikan teknologi dengan proses bisnis klien. Lapis keempat adalah freelancer dan solusi mandiri, termasuk pemakaian chatbot gratis tanpa integrasi. Nalar AI bermain di lapis ketiga dan sebagian lapis kedua melalui Nalar Care. Posisi ini memungkinkan perusahaan menangkap kebutuhan yang tidak terjawab oleh platform besar maupun freelancer."));

children.push(h2("1.2  Tren dan Prospek Masa Depan"));
children.push(p("Tren pertama adalah pergeseran dari chatbot berbasis aturan ke agen AI yang mampu menjalankan tugas bertahap. Model bahasa kini dapat membaca katalog, mengecek stok, membuat pesanan, dan meneruskan percakapan ke manusia ketika diperlukan. Bagi UMKM, nilai utamanya bukan jawaban otomatis semata, melainkan berkurangnya pekerjaan manual pada jam sibuk dan di luar jam operasional."));
children.push(p("Tren kedua adalah penurunan biaya inferensi. Harga model bahasa per token cenderung turun dari tahun ke tahun, sementara kualitas model kecil meningkat. Penurunan ini membuka ruang bagi layanan berlangganan dengan harga di bawah Rp 1 juta per bulan, yang sebelumnya tidak ekonomis untuk UMKM. Nalar AI merancang produk agar dapat berpindah antar model tanpa menulis ulang aplikasi."));
children.push(p("Tren ketiga adalah dominasi WhatsApp sebagai kanal komunikasi bisnis. Bagi sebagian besar UMKM, WhatsApp bukan pelengkap, melainkan etalase dan meja layanan utama. Integrasi melalui WhatsApp Business Platform memungkinkan pesan masuk ditangani otomatis, katalog ditampilkan, dan riwayat percakapan tersimpan. Kanal ini menjadi pintu masuk produk Nalar Care."));
children.push(p("Tren keempat adalah dorongan pemerintah terhadap digitalisasi UMKM. Program pelatihan, fasilitasi sertifikasi, dan pembiayaan KUR memperbesar jumlah UMKM yang siap membeli layanan digital. Nalar AI memposisikan diri sebagai mitra implementasi yang dapat menjembatani program tersebut dengan kebutuhan operasional harian."));
children.push(p("Tren kelima adalah penguatan regulasi pelindungan data. Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi mewajibkan pengendali data menjaga kerahasiaan dan memberikan hak kepada subjek data. Bagi penyedia layanan AI, kepatuhan bukan beban tambahan, melainkan syarat masuk pasar yang serius. Nalar AI menjadikan keamanan data sebagai bagian dari proposisi nilai, bukan sebagai lampiran kontrak."));
children.push(p("Prospek jangka menengah tetap positif. Selama biaya model turun dan kebutuhan layanan pelanggan meningkat, permintaan implementasi AI di UMKM akan tumbuh. Risiko utamanya bukan penurunan minat, melainkan ketidakmampuan penyedia layanan membuktikan hasil. Karena itu, Nalar AI menetapkan indikator hasil sejak awal proyek: waktu respons, persentase percakapan yang selesai tanpa manusia, dan penghematan jam kerja per minggu."));

children.push(h2("1.3  Segmentasi Pasar"));
children.push(p("Nalar AI membagi pasar berdasarkan jenis usaha dan tingkat kesiapan digital. Prioritas diberikan kepada segmen dengan volume percakapan tinggi, proses berulang, dan pemilik yang sudah terbiasa memakai aplikasi digital. Segmen yang belum siap tetap dilayani melalui workshop dan audit, tetapi tidak menjadi target utama tahun pertama."));

children.push(caption("Tabel 1.2  Segmentasi Pasar dan Prioritas"));
children.push(...table(
  ["Segmen", "Kebutuhan utama", "Contoh penggunaan", "Prioritas"],
  [
    ["Retail dan F&B", "Menjawab pertanyaan menu, stok, harga, dan pesanan", "Chatbot katalog, balasan otomatis jam sibuk, pengingat pesanan", "Tinggi"],
    ["Klinik dan layanan kesehatan", "Menjadwalkan kunjungan dan menjawab pertanyaan layanan", "Booking otomatis, pengingat jadwal, FAQ layanan", "Tinggi"],
    ["Pendidikan dan kursus", "Menangani pendaftaran dan pertanyaan calon siswa", "Chatbot pendaftaran, pengiriman brosur, tindak lanjut prospek", "Sedang"],
    ["Jasa profesional", "Menyaring prospek dan menjawab pertanyaan awal", "Kualifikasi lead, jadwal konsultasi, FAQ harga", "Sedang"],
    ["Kerajinan dan manufaktur kecil", "Menjawab pertanyaan produk dan pengiriman", "Katalog otomatis, status pesanan, permintaan sampel", "Rendah"]
  ],
  [2300, 2800, 2426, 1500],
  { aligns: [AlignmentType.LEFT, AlignmentType.LEFT, AlignmentType.LEFT, AlignmentType.CENTER] }
));

children.push(p("Secara geografis, pasar awal difokuskan pada Solo Raya: Surakarta, Sukoharjo, Karanganyar, Boyolali, Klaten, Wonogiri, dan Sragen. Wilayah ini dapat dijangkau dalam satu hingga dua jam perjalanan darat, sehingga kunjungan klien dan pelatihan tatap muka masih ekonomis. Setelah model operasi stabil, ekspansi diarahkan ke Semarang dan Yogyakarta melalui kemitraan komunitas. Produk Nalar Care dapat dijual ke seluruh Indonesia tanpa kehadiran fisik, tetapi prioritas tetap diberikan kepada wilayah yang memiliki mitra pendamping."));

children.push(h2("1.4  Analisis Pesaing"));
children.push(p("Pesaing Nalar AI dapat dibagi menjadi empat kelompok: platform besar, agensi digital umum, freelancer, dan solusi mandiri. Setiap kelompok memiliki kekuatan yang berbeda, tetapi juga meninggalkan celah yang dapat diisi oleh penyedia spesialis dengan harga menengah dan pendampingan lokal."));

children.push(caption("Tabel 1.3  Peta Pesaing"));
children.push(...table(
  ["Pesaing", "Model", "Kekuatan", "Keterbatasan", "Posisi Nalar AI"],
  [
    ["Kata.ai", "Platform NLP dan chatbot enterprise", "Teknologi matang, klien korporasi besar", "Harga dan proses implementasi berat untuk UMKM", "Melayani segmen yang tidak terjangkau platform enterprise"],
    ["Mekari Qontak", "CRM dan omnichannel", "Ekosistem produk luas, integrasi kuat", "Biaya per pengguna, implementasi cenderung mandiri", "Pendampingan langsung dan harga rupiah yang lebih sederhana"],
    ["WATI", "WhatsApp CRM global", "Fitur lengkap, integrasi WhatsApp matang", "Dukungan lokal terbatas, harga dalam dolar", "Dukungan bahasa Indonesia dan kunjungan lokal"],
    ["Agensi digital lokal", "Jasa pembuatan website dan aplikasi", "Harga fleksibel, hubungan klien dekat", "Tidak spesialis AI, tidak ada produk berulang", "Spesialisasi AI dengan hasil terukur"],
    ["Freelancer dan chatbot gratis", "Proyek lepas atau alat gratis", "Biaya rendah, cepat", "Tanpa integrasi, tanpa pemeliharaan, rawan jawaban salah", "Sistem terkelola, pemantauan, dan garansi perbaikan"]
  ],
  [1600, 1900, 1900, 1800, 1826],
  { size: 18 }
));

children.push(p("Celah utama yang diambil Nalar AI adalah kombinasi harga menengah, pendampingan lokal, dan hasil yang dapat diukur. Platform besar unggul dalam fitur, tetapi kurang fleksibel untuk proses UMKM yang tidak standar. Agensi lokal unggul dalam kedekatan, tetapi jarang memiliki kemampuan teknis AI dan pemeliharaan berkelanjutan. Freelancer unggul dalam biaya, tetapi tidak memberikan jaminan mutu. Nalar AI menggabungkan kedekatan agensi lokal dengan disiplin produk perangkat lunak."));
children.push(p("Strategi bersaing tidak dibangun di atas perang harga. Menurunkan harga di bawah biaya hanya akan menghabiskan modal kerja. Sebagai gantinya, Nalar AI menjual hasil yang spesifik: waktu respons turun, percakapan di luar jam kerja tertangani, dan staf dapat fokus pada pelanggan yang membutuhkan perhatian manusia. Setiap klien menerima laporan bulanan yang menunjukkan angka sebelum dan sesudah implementasi."));

children.push(h2("1.5  Prakiraan Pasar dan Pangsa"));
children.push(p("Perhitungan pasar disusun bertingkat untuk menghindari klaim yang terlalu besar. TAM dihitung dari populasi UMKM digital nasional, SAM dari UMKM di Jawa Tengah yang berada di sektor prioritas dan mampu membayar layanan, sedangkan SOM adalah pendapatan yang realistis diraih Nalar AI pada tahun ketiga. Seluruh angka merupakan ilustrasi perencanaan, bukan ramalan pasar."));

children.push(caption("Tabel 1.4  Perhitungan TAM, SAM, dan SOM"));
children.push(...table(
  ["Tingkat", "Definisi", "Perhitungan", "Nilai per tahun"],
  [
    ["TAM", "UMKM digital nasional yang mampu membeli layanan digital", "27 juta unit x Rp 1,8 juta", "Rp 48,6 triliun"],
    ["SAM", "UMKM sektor prioritas di Solo Raya yang siap membayar layanan", "35.600 unit x Rp 7,2 juta", "Rp 256,3 miliar"],
    ["SOM", "Pendapatan Nalar AI tahun ketiga", "Proyeksi pendapatan tahun 2029", "Rp 820 juta (0,32% SAM)"]
  ],
  [900, 3900, 2700, 1526],
  { aligns: [AlignmentType.CENTER, AlignmentType.LEFT, AlignmentType.LEFT, AlignmentType.CENTER] }
));

children.push(p("Asumsi SAM disusun dari data yang tersedia. Jawa Tengah memiliki 4,45 juta UMKM. Dengan perkiraan 20% berada di Solo Raya, wilayah ini memiliki sekitar 890 ribu UMKM. Sekitar 4% di antaranya sudah aktif digital dan memiliki kemampuan membayar layanan senilai Rp 600 ribu per bulan, sehingga tersedia sekitar 35.600 calon pelanggan. Jika rata-rata pelanggan membeli kombinasi layanan senilai Rp 7,2 juta per tahun, nilai SAM mencapai Rp 256,3 miliar."));
children.push(p("Pangsa tahun ketiga sebesar 0,32% SAM terlihat kecil, tetapi cukup untuk menghasilkan pendapatan Rp 820 juta dengan tim berjumlah sembilan orang. Pertumbuhan tidak bergantung pada penguasaan pasar yang besar, melainkan pada kedalaman layanan dan retensi pelanggan. Strategi ini sengaja konservatif agar target tetap dapat dicapai tanpa asumsi pertumbuhan yang tidak realistis."));

children.push(h2("1.6  Analisis SWOT"));
children.push(p("Analisis SWOT berikut merangkum posisi Nalar AI pada saat masuk pasar. Kekuatan dan kelemahan berasal dari kondisi internal perusahaan, sedangkan peluang dan ancaman berasal dari lingkungan industri."));

children.push(caption("Tabel 1.5  Matriks SWOT"));
children.push(...table(
  ["Kekuatan (Strengths)", "Kelemahan (Weaknesses)"],
  [
    [
      ["Kehadiran lokal di Solo dan jaringan kampus Universitas Muhammadiyah Surakarta.", "Spesialisasi AI untuk UMKM dengan alur implementasi yang distandarkan.", "Model bisnis ganda: jasa memberi kas awal, SaaS memberi pendapatan berulang.", "Tim teknis dengan latar Teknik Informatika dan pengalaman magang.", "Harga dalam rupiah yang terjangkau untuk segmen UMKM."],
      ["Merek baru dan belum memiliki portofolio publik.", "Kapasitas tim kecil, sehingga jumlah proyek per bulan terbatas.", "Ketergantungan pada API model bahasa pihak ketiga.", "Pengalaman penjualan business to business masih terbatas.", "Belum memiliki sertifikasi atau kemitraan resmi dengan penyedia cloud."]
    ]
  ],
  [4513, 4513],
  { firstColBold: false, zebra: false, size: 18, topAlign: true }
));
children.push(new Paragraph({ spacing: { after: 120 }, children: [new TextRun({ text: "", size: 12 })] }));
children.push(...table(
  ["Peluang (Opportunities)", "Ancaman (Threats)"],
  [
    [
      ["Lebih dari 90% UMKM belum memakai AI secara sistematis.", "Program digitalisasi pemerintah dan pembiayaan KUR memperbesar kesiapan belanja.", "Pertumbuhan perdagangan melalui WhatsApp.", "Biaya model AI menurun sehingga harga layanan dapat ditekan.", "Kebutuhan otomasi layanan pelanggan meningkat di sektor retail, F&B, dan klinik."],
      ["Pesaing besar menurunkan harga atau membuat paket khusus UMKM.", "Perubahan kebijakan dan harga penyedia model bahasa.", "Regulasi pelindungan data yang lebih ketat.", "Perlambatan ekonomi yang menekan belanja digital UMKM.", "Teknologi baru yang menggantikan model chatbot saat ini."]
    ]
  ],
  [4513, 4513],
  { firstColBold: false, zebra: false, size: 18, topAlign: true }
));

children.push(p("Strategi yang dipilih adalah memakai kekuatan untuk menangkap peluang, sambil menutup kelemahan yang paling berisiko. Empat arah kerja ditetapkan sebagai berikut."));
children.push(bullet("Peluang dan kekuatan: memakai jaringan kampus dan komunitas UMKM untuk mengadakan workshop rutin, lalu mengubah peserta menjadi klien proyek percontohan."));
children.push(bullet("Peluang dan kelemahan: membangun portofolio melalui tiga proyek percontohan dengan harga khusus, dengan syarat klien bersedia menjadi studi kasus dan memberikan testimoni tertulis."));
children.push(bullet("Ancaman dan kekuatan: mempertajam spesialisasi vertikal agar tidak bersaing langsung dengan platform murah berbasis fitur."));
children.push(bullet("Ancaman dan kelemahan: menjaga biaya tetap rendah, mengutamakan kontrak pemeliharaan, dan membangun lapisan abstraksi agar dapat berpindah penyedia model."));
