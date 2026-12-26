// ================= PENUTUP =================
children.push(...chapter("BAGIAN AKHIR", "PENUTUP"));

children.push(p("Rencana bisnis ini menunjukkan bahwa Nalar AI dapat dijalankan dengan modal Rp 60 juta, mencapai titik impas pada bulan kelima, dan menutup tahun pertama dengan laba bersih Rp 81,6 juta. Kelayakan tersebut bergantung pada tiga target utama: menyelesaikan 24 proyek Nalar Studio, merawat 20 klien pemeliharaan, dan mengumpulkan 45 pelanggan Nalar Care."));
children.push(p("Perusahaan tidak menjanjikan pertumbuhan tanpa batas. Fokus tahun pertama adalah membuktikan model, membangun portofolio yang dapat diperiksa, dan menjaga retensi pelanggan. Ekspansi ke kota lain dan penambahan karyawan dilakukan setelah pendapatan berulang cukup untuk menutup biaya tetap. Pendekatan ini lebih lambat, tetapi mengurangi risiko kehabisan kas."));
children.push(p("Dana yang dibutuhkan sebesar Rp 60 juta akan dipakai untuk peralatan, pengembangan produk, sewa kantor, dan modal kerja. Dengan dukungan pembiayaan tersebut, PT Nalar Cerdas Nusantara siap memulai operasi pada Januari 2027 dan melayani UMKM di Solo Raya dengan layanan AI yang terjangkau, terukur, dan didampingi."));
children.push(p("Demikian rencana bisnis ini disusun. Penyusun terbuka terhadap kritik dan saran untuk perbaikan rencana sebelum pelaksanaan."));
children.push(new Paragraph({ spacing: { after: 500 }, children: [new TextRun({ text: "", size: 12 })] }));
children.push(new Paragraph({
  alignment: AlignmentType.RIGHT,
  spacing: { after: 0 },
  children: [new TextRun({ text: "Surakarta, Desember 2026", size: 23, font: BODY_FONT })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.RIGHT,
  spacing: { after: 600 },
  children: [new TextRun({ text: "Penyusun", size: 23, font: BODY_FONT })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.RIGHT,
  spacing: { after: 0 },
  children: [new TextRun({ text: "[Nama Mahasiswa]", bold: true, size: 23, font: BODY_FONT })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.RIGHT,
  children: [new TextRun({ text: "NIM [NIM]", size: 23, font: BODY_FONT })]
}));

// ================= LAMPIRAN =================
children.push(...chapter("LAMPIRAN", "LAMPIRAN"));

children.push(p("Lampiran memuat rincian harga, perhitungan proyeksi, dan sumber data yang dipakai dalam penyusunan rencana bisnis. Angka pada lampiran merupakan bagian tidak terpisahkan dari Bab 7."));

children.push(h2("Lampiran 1  Daftar Harga"));
children.push(caption("Tabel L1.1  Daftar Harga Lengkap"));
children.push(...table(
  ["Layanan", "Harga", "Satuan", "Keterangan"],
  [
    ["Audit dan peta jalan AI", "Rp 1.500.000", "per proyek", "Dipotong dari biaya proyek lanjutan"],
    ["Nalar Chatbot Starter", "Rp 3.500.000", "per proyek", "Ditambah pemeliharaan Rp 500.000 per bulan"],
    ["Nalar Chatbot Growth", "Rp 7.500.000", "per proyek", "Ditambah pemeliharaan Rp 1.000.000 per bulan"],
    ["Otomasi konten dan laporan", "Rp 4.500.000", "per proyek", "Termasuk pelatihan satu kali"],
    ["Workshop AI UMKM", "Rp 2.500.000", "per sesi", "Maksimal 20 peserta"],
    ["Nalar Care Basic", "Rp 299.000", "per bulan", "500 percakapan, satu nomor"],
    ["Nalar Care Pro", "Rp 599.000", "per bulan", "2.000 percakapan, dua nomor"],
    ["Nalar Care Business", "Rp 999.000", "per bulan", "5.000 percakapan, lima nomor"],
    ["Nomor WhatsApp tambahan", "Rp 150.000", "per bulan", "Maksimal dua nomor tambahan"],
    ["Paket 1.000 percakapan tambahan", "Rp 200.000", "per bulan", "Berlaku untuk semua paket"],
    ["Sesi pelatihan tambahan", "Rp 1.500.000", "per sesi", "Di luar paket proyek"],
    ["Paket 20 konten bulanan", "Rp 2.000.000", "per bulan", "Termasuk kalender dan desain dasar"]
  ],
  [2900, 1800, 1400, 2926],
  { size: 18, aligns: [AlignmentType.LEFT, AlignmentType.RIGHT, AlignmentType.CENTER, AlignmentType.LEFT] }
));
children.push(p("Ketentuan umum: pembayaran uang muka 50% sebelum pengerjaan, pelunasan saat serah terima, dan masa pemeliharaan minimal enam bulan untuk paket proyek. Harga belum termasuk biaya iklan berbayar yang dibelanjakan atas nama klien.", { size: 19 }));

children.push(h2("Lampiran 2  Asumsi dan Perhitungan"));
children.push(p("Tabel berikut menunjukkan pembentukan pendapatan per kuartal. Jumlah proyek dan pelanggan mengikuti rencana pada Bab 4. Pendapatan pemeliharaan dan langganan dihitung dari rata-rata pelanggan aktif selama kuartal, bukan dari jumlah di akhir kuartal."));

children.push(caption("Tabel L2.1  Pembentukan Pendapatan Tahun 2027"));
children.push(...table(
  ["Komponen", "Q1", "Q2", "Q3", "Q4", "Total"],
  [
    ["Jumlah proyek", "3", "6", "7", "8", "24"],
    ["Pendapatan proyek (Rp juta)", "15,0", "30,0", "35,0", "40,0", "120,0"],
    ["Klien pemeliharaan rata-rata", "1,5", "5,5", "11,0", "17,0", "35,5"],
    ["Pendapatan pemeliharaan (Rp juta)", "2,7", "9,9", "19,8", "30,6", "63,0"],
    ["Pelanggan SaaS rata-rata", "1,5", "7,5", "20,0", "36,5", "65,5"],
    ["Pendapatan SaaS (Rp juta)", "1,6", "7,9", "21,0", "38,3", "68,8"],
    [{ text: "Total pendapatan (Rp juta)", bold: true }, { text: "19,3", bold: true }, { text: "47,8", bold: true }, { text: "75,8", bold: true }, { text: "108,9", bold: true }, { text: "251,8", bold: true }]
  ],
  [3026, 1200, 1200, 1200, 1200, 1200],
  { size: 18, aligns: [AlignmentType.LEFT, AlignmentType.RIGHT, AlignmentType.RIGHT, AlignmentType.RIGHT, AlignmentType.RIGHT, AlignmentType.RIGHT] }
));

children.push(caption("Tabel L2.2  Perhitungan Titik Impas"));
children.push(...table(
  ["Komponen", "Nilai", "Catatan"],
  [
    ["Biaya tetap per kuartal", "Rp 38,7 juta", "Gaji, sewa, utilitas, pemasaran, penyusutan, amortisasi, bunga, lain-lain"],
    ["Biaya variabel", "8% pendapatan", "Model bahasa dan cloud"],
    ["Margin kontribusi", "92%", "1 dikurangi 8%"],
    ["BEP per kuartal", "Rp 42,1 juta", "38,7 dibagi 0,92"],
    ["BEP per bulan", "Rp 14,0 juta", "42,1 dibagi 3"],
    ["BEP tercapai", "Bulan ke-5", "Pendapatan Q2 Rp 47,8 juta"]
  ],
  [3400, 2400, 3226],
  { size: 18, aligns: [AlignmentType.LEFT, AlignmentType.LEFT, AlignmentType.LEFT] }
));

children.push(p("Perhitungan ROI memakai laba bersih tahun pertama dibagi modal awal: Rp 81,6 juta dibagi Rp 60 juta sama dengan 136%. Payback period dihitung dari arus kas kumulatif. Arus kas operasi kumulatif berubah positif pada kuartal ketiga, sekitar bulan kedelapan sejak operasi dimulai, sedangkan modal awal kembali sekitar bulan kesebelas."));
children.push(p("Proyeksi tiga tahun memakai asumsi pertumbuhan pendapatan 138% pada 2028 dan 37% pada 2029. Kenaikan biaya mengikuti penambahan enam karyawan dan kenaikan gaji pendiri. Tidak ada asumsi tambahan modal, perubahan kurs yang ekstrem, atau lonjakan harga model bahasa di luar skenario kontinjensi."));

children.push(h2("Lampiran 3  Sumber Data", { pageBreakBefore: true }));
children.push(p("Data yang dikutip dalam dokumen ini berasal dari sumber berikut. Angka proyeksi keuangan merupakan hasil perhitungan penyusun berdasarkan asumsi yang dijelaskan pada Bab 7 dan Lampiran 2."));
children.push(...numlist([
  "Kementerian Koperasi dan Usaha Kecil dan Menengah. Data perkembangan UMKM dan kontribusi terhadap PDB serta tenaga kerja. Jakarta: Kemenkop UKM.",
  "Kementerian Usaha Mikro, Kecil, dan Menengah. Laporan Basis Data Tunggal UMKM melalui SIDT-UMKM per 31 Desember 2025. Jakarta, 2026.",
  "Badan Pusat Statistik. Survei Angkatan Kerja Nasional (Sakernas) Agustus 2025. Jakarta: BPS.",
  "Badan Pusat Statistik. Statistik Telekomunikasi Indonesia 2024, penetrasi internet 72,78%. Jakarta: BPS.",
  "PwC. Workforce Hopes and Fears 2025: Indonesia. London: PwC, 2025.",
  "Kementerian Ekonomi Kreatif. Pernyataan mengenai adopsi AI UMKM, dikutip Detik.com, 2025.",
  "UKM Indonesia dan Indonesia Chamber of Commerce and Industry. Survei adopsi AI pada UMKM, 204 responden. 2025.",
  "Republik Indonesia. Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi. Jakarta, 2022.",
  "Republik Indonesia. Peraturan Pemerintah Nomor 55 Tahun 2022 tentang Penyesuaian Pengaturan di Bidang Pajak Penghasilan. Jakarta, 2022.",
  "Kementerian Koperasi dan UKM. Ketentuan Kredit Usaha Rakyat (KUR) 2026. Jakarta, 2026."
], "num3"));
children.push(p("Situs rujukan: kemenkopukm.go.id, sidt.umkm.go.id, bps.go.id, pwc.com, dan detik.com.", { size: 19, italics: true }));

// ================= ASSEMBLY =================
const doc = new Document({
  title: "Business Plan Nalar AI",
  creator: "Nalar AI",
  description: "Rencana bisnis agensi otomasi AI dan platform SaaS layanan pelanggan untuk UMKM",
  styles,
  numbering,
  sections: [
    {
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 }
        }
      },
      children: coverChildren
    },
    {
      properties: {
        page: {
          size: { width: 11906, height: 16838 },
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
          pageNumbers: { start: 1 }
        }
      },
      headers: {
        default: new Header({
          children: [new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { after: 0 },
            border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: "D0D7E2", space: 4 } },
            children: [
              new TextRun({ text: "Nalar AI", bold: true, size: 16, color: NAVY, font: "Arial" }),
              new TextRun({ text: "   |   Business Plan 2027", size: 16, color: GRAY, font: "Arial" })
            ]
          })]
        })
      },
      footers: {
        default: new Footer({
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({ text: "Halaman ", size: 18, color: GRAY, font: BODY_FONT }),
              new TextRun({ children: [PageNumber.CURRENT], size: 18, color: GRAY, font: BODY_FONT })
            ]
          })]
        })
      },
      children
    }
  ]
});

const out = "Business Plan Nalar AI.docx";
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync(out, buffer);
  fs.writeFileSync("toc.json", JSON.stringify(TOC_ITEMS, null, 2));
  console.log("written", out, buffer.length, "bytes");
});
