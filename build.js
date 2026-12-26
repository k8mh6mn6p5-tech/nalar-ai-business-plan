const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, ImageRun,
  Header, Footer, AlignmentType, LevelFormat, BorderStyle, WidthType,
  ShadingType, VerticalAlign, PageNumber, PageBreak, HeadingLevel
} = require("docx");

const NAVY = "1F3864";
const TEAL = "0E7C7B";
const GRAY = "595959";
const LIGHT = "EAF1F8";
const ZEBRA = "F4F7FB";
const BODY_FONT = "Times New Roman";
const BODY_SIZE = 24;

function fmt(n, d = 1) {
  const neg = n < 0;
  n = Math.abs(n);
  const s = n.toFixed(d);
  const parts = s.split(".");
  let whole = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  let out = whole;
  if (d > 0) out += "," + parts[1];
  return (neg ? "-" : "") + out;
}
function rp(n, d = 1) { return "Rp " + fmt(n, d); }

function p(text, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.JUSTIFIED,
    spacing: { before: opts.before || 0, after: opts.after == null ? 120 : opts.after, line: opts.line || 300 },
    indent: opts.indent,
    children: [new TextRun({
      text, bold: opts.bold, italics: opts.italics,
      size: opts.size || BODY_SIZE, font: opts.font || BODY_FONT, color: opts.color
    })]
  });
}

function pr(runs, opts = {}) {
  return new Paragraph({
    alignment: opts.align || AlignmentType.JUSTIFIED,
    spacing: { before: opts.before || 0, after: opts.after == null ? 120 : opts.after, line: opts.line || 300 },
    indent: opts.indent,
    children: runs.map(r => new TextRun({
      text: r.text, bold: r.bold, italics: r.italics,
      size: r.size || opts.size || BODY_SIZE, font: r.font || BODY_FONT, color: r.color
    }))
  });
}

function h1(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun(text)] });
}
function h2(text, opts = {}) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    pageBreakBefore: opts.pageBreakBefore,
    children: [new TextRun(text)]
  });
}
function h3(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun(text)] });
}

function bullet(text, opts = {}) {
  return new Paragraph({
    numbering: { reference: opts.ref || "bullets", level: 0 },
    alignment: AlignmentType.LEFT,
    spacing: { after: 60, line: 280 },
    children: [new TextRun({ text, size: opts.size || 23, font: BODY_FONT })]
  });
}
function bullets(items) { return items.map(t => bullet(t)); }

function numlist(items, ref) {
  return items.map(t => new Paragraph({
    numbering: { reference: ref, level: 0 },
    alignment: AlignmentType.LEFT,
    spacing: { after: 60, line: 280 },
    children: [new TextRun({ text: t, size: 23, font: BODY_FONT })]
  }));
}

function caption(text) {
  return new Paragraph({
    spacing: { before: 160, after: 80 },
    keepNext: true,
    children: [new TextRun({ text, bold: true, size: 19, font: BODY_FONT, color: GRAY })]
  });
}

const BORDER = { style: BorderStyle.SINGLE, size: 4, color: "BFBFBF" };
const CELL_BORDERS = { top: BORDER, bottom: BORDER, left: BORDER, right: BORDER };

function cellContent(value, opts) {
  const { bold, size, color, align, font } = opts;
  if (Array.isArray(value)) {
    return value.map((line, i) => new Paragraph({
      alignment: align || AlignmentType.LEFT,
      spacing: { after: i === value.length - 1 ? 0 : 40, line: 240 },
      children: [new TextRun({ text: line, bold, size, color, font: font || BODY_FONT })]
    }));
  }
  return [new Paragraph({
    alignment: align || AlignmentType.LEFT,
    spacing: { after: 0, line: 240 },
    children: [new TextRun({ text: String(value), bold, size, color, font: font || BODY_FONT })]
  })];
}

function table(headers, rows, widths, opts = {}) {
  const size = opts.size || 19;
  const headerFill = opts.headerFill || NAVY;
  const aligns = opts.aligns || [];
  const firstColBold = opts.firstColBold !== false;
  const zebra = opts.zebra !== false;

  const headerRow = new TableRow({
    tableHeader: true,
    cantSplit: true,
    children: headers.map((h, i) => new TableCell({
      borders: CELL_BORDERS,
      width: { size: widths[i], type: WidthType.DXA },
      shading: { fill: headerFill, type: ShadingType.CLEAR },
      verticalAlign: VerticalAlign.CENTER,
      children: cellContent(h, {
        bold: true, size: size - 1, color: "FFFFFF",
        align: AlignmentType.CENTER, font: BODY_FONT
      })
    }))
  });

  const bodyRows = rows.map((row, ri) => {
    const rowObj = Array.isArray(row) ? { cells: row } : row;
    const cells = rowObj.cells;
    return new TableRow({
      cantSplit: true,
      children: cells.map((c, i) => {
        const cellObj = (c && typeof c === "object" && !Array.isArray(c)) ? c : { text: c };
        const isBold = rowObj.bold || cellObj.bold || (firstColBold && i === 0);
        const fill = cellObj.fill || (rowObj.fill) || (zebra && ri % 2 === 1 ? ZEBRA : "FFFFFF");
        return new TableCell({
          borders: CELL_BORDERS,
          width: { size: widths[i], type: WidthType.DXA },
          shading: { fill, type: ShadingType.CLEAR },
          verticalAlign: opts.topAlign ? VerticalAlign.TOP : VerticalAlign.CENTER,
          children: cellContent(cellObj.text != null ? cellObj.text : c, {
            bold: isBold, size, color: "000000",
            align: aligns[i] || AlignmentType.LEFT, font: BODY_FONT
          })
        });
      })
    });
  });

  return [new Table({
    columnWidths: widths,
    margins: { top: 60, bottom: 60, left: 100, right: 100 },
    rows: [headerRow, ...bodyRows]
  }), new Paragraph({
    spacing: { before: 0, after: 0, line: 140 },
    children: [new TextRun({ text: "", size: 4 })]
  })];
}

function callout(title, lines) {
  const content = [];
  if (title) content.push(new Paragraph({
    spacing: { after: 60 },
    children: [new TextRun({ text: title, bold: true, size: 21, color: NAVY, font: BODY_FONT })]
  }));
  lines.forEach(t => content.push(new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 40, line: 280 },
    children: [new TextRun({ text: t, size: 21, font: BODY_FONT })]
  })));
  return new Table({
    columnWidths: [9026],
    margins: { top: 140, bottom: 140, left: 200, right: 200 },
    rows: [new TableRow({
      children: [new TableCell({
        width: { size: 9026, type: WidthType.DXA },
        shading: { fill: LIGHT, type: ShadingType.CLEAR },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 4, color: NAVY },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: NAVY },
          left: { style: BorderStyle.SINGLE, size: 4, color: NAVY },
          right: { style: BorderStyle.SINGLE, size: 4, color: NAVY }
        },
        children: content
      })]
    })]
  });
}

function chapter(kicker, title) {
  return [
    new Paragraph({
      pageBreakBefore: true,
      spacing: { after: 40 },
      children: [new TextRun({ text: kicker, bold: true, size: 20, color: TEAL, font: "Arial" })]
    }),
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: NAVY, space: 6 } },
      children: [new TextRun({ text: title })]
    })
  ];
}

const styles = {
  default: { document: { run: { font: BODY_FONT, size: BODY_SIZE, color: "000000", language: { value: "id-ID" } } } },
  paragraphStyles: [
    {
      id: "Title", name: "Title", basedOn: "Normal",
      run: { size: 56, bold: true, color: NAVY, font: BODY_FONT },
      paragraph: { spacing: { before: 0, after: 120 }, alignment: AlignmentType.CENTER }
    },
    {
      id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
      run: { size: 30, bold: true, color: NAVY, font: BODY_FONT },
      paragraph: { spacing: { before: 0, after: 240 }, outlineLevel: 0, keepNext: true }
    },
    {
      id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
      run: { size: 25, bold: true, color: NAVY, font: BODY_FONT },
      paragraph: { spacing: { before: 220, after: 120 }, outlineLevel: 1, keepNext: true }
    },
    {
      id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
      run: { size: 24, bold: true, color: "000000", font: BODY_FONT },
      paragraph: { spacing: { before: 160, after: 80 }, outlineLevel: 2, keepNext: true }
    },
    {
      id: "FrontTitle", name: "Front Title", basedOn: "Normal",
      run: { size: 32, bold: true, color: NAVY, font: BODY_FONT },
      paragraph: { spacing: { before: 0, after: 240 } }
    }
  ]
};

const numbering = {
  config: [
    {
      reference: "bullets",
      levels: [{
        level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 567, hanging: 283 } } }
      }]
    },
    ...Array.from({ length: 8 }, (_, i) => ({
      reference: "num" + (i + 1),
      levels: [{
        level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT,
        style: { paragraph: { indent: { left: 567, hanging: 283 } } }
      }]
    }))
  ]
};

// ---- page map from pass 1 ----
let PAGES = {};
try { PAGES = JSON.parse(fs.readFileSync("pagemap.json", "utf8")); } catch (e) { PAGES = {}; }

const TOC_ITEMS = [
  { label: "Halaman Pengantar", search: "HALAMAN PENGANTAR", level: 0 },
  { label: "Ringkasan Eksekutif", search: "RINGKASAN EKSEKUTIF", level: 0 },
  { label: "BAB 1  Analisis Lingkungan dan Industri", search: "ANALISIS LINGKUNGAN DAN INDUSTRI", level: 0 },
  { label: "1.1  Gambaran Umum Industri", search: "1.1 Gambaran Umum Industri", level: 1 },
  { label: "1.2  Tren dan Prospek Masa Depan", search: "1.2 Tren dan Prospek Masa Depan", level: 1 },
  { label: "1.3  Segmentasi Pasar", search: "1.3 Segmentasi Pasar", level: 1 },
  { label: "1.4  Analisis Pesaing", search: "1.4 Analisis Pesaing", level: 1 },
  { label: "1.5  Prakiraan Pasar dan Pangsa", search: "1.5 Prakiraan Pasar dan Pangsa", level: 1 },
  { label: "1.6  Analisis SWOT", search: "1.6 Analisis SWOT", level: 1 },
  { label: "BAB 2  Deskripsi Usaha", search: "DESKRIPSI USAHA", level: 0 },
  { label: "2.1  Profil Perusahaan", search: "2.1 Profil Perusahaan", level: 1 },
  { label: "2.2  Visi dan Misi", search: "2.2 Visi dan Misi", level: 1 },
  { label: "2.3  Produk dan Layanan", search: "2.3 Produk dan Layanan", level: 1 },
  { label: "2.4  Ukuran Bisnis", search: "2.4 Ukuran Bisnis", level: 1 },
  { label: "2.5  Peralatan dan Personel Kantor", search: "2.5 Peralatan dan Personel Kantor", level: 1 },
  { label: "2.6  Latar Belakang Pengusaha", search: "2.6 Latar Belakang Pengusaha", level: 1 },
  { label: "BAB 3  Rencana Produksi dan Operasional", search: "RENCANA PRODUKSI DAN OPERASIONAL", level: 0 },
  { label: "3.1  Proses Layanan", search: "3.1 Proses Layanan", level: 1 },
  { label: "3.2  Teknologi yang Digunakan", search: "3.2 Teknologi yang Digunakan", level: 1 },
  { label: "3.3  Pemasok", search: "3.3 Pemasok", level: 1 },
  { label: "3.4  Aliran Pesanan", search: "3.4 Aliran Pesanan", level: 1 },
  { label: "3.5  Kapasitas dan Kendali Mutu", search: "3.5 Kapasitas dan Kendali Mutu", level: 1 },
  { label: "BAB 4  Rencana Pemasaran", search: "RENCANA PEMASARAN", level: 0 },
  { label: "4.1  Positioning dan Merek", search: "4.1 Positioning dan Merek", level: 1 },
  { label: "4.2  Strategi Produk", search: "4.2 Strategi Produk", level: 1 },
  { label: "4.3  Harga", search: "4.3 Harga", level: 1 },
  { label: "4.4  Distribusi", search: "4.4 Distribusi", level: 1 },
  { label: "4.5  Promosi", search: "4.5 Promosi", level: 1 },
  { label: "4.6  Perkiraan Penjualan", search: "4.6 Perkiraan Penjualan", level: 1 },
  { label: "4.7  Pengendalian Pemasaran", search: "4.7 Pengendalian Pemasaran", level: 1 },
  { label: "BAB 5  Rencana Organisasi", search: "RENCANA ORGANISASI", level: 0 },
  { label: "5.1  Bentuk Kepemilikan", search: "5.1 Bentuk Kepemilikan", level: 1 },
  { label: "5.2  Struktur dan Tanggung Jawab", search: "5.2 Struktur dan Tanggung Jawab", level: 1 },
  { label: "5.3  Wewenang Pimpinan", search: "5.3 Wewenang Pimpinan", level: 1 },
  { label: "5.4  Latar Belakang Tim Manajemen", search: "5.4 Latar Belakang Tim Manajemen", level: 1 },
  { label: "5.5  Rencana Sumber Daya Manusia", search: "5.5 Rencana Sumber Daya Manusia", level: 1 },
  { label: "BAB 6  Penilaian Risiko", search: "PENILAIAN RISIKO", level: 0 },
  { label: "6.1  Identifikasi Risiko", search: "6.1 Identifikasi Risiko", level: 1 },
  { label: "6.2  Rencana Kontinjensi", search: "6.2 Rencana Kontinjensi", level: 1 },
  { label: "BAB 7  Rencana Keuangan", search: "RENCANA KEUANGAN", level: 0 },
  { label: "7.1  Asumsi Keuangan", search: "7.1 Asumsi Keuangan", level: 1 },
  { label: "7.2  Sumber dan Penggunaan Dana", search: "7.2 Sumber dan Penggunaan Dana", level: 1 },
  { label: "7.3  Proyeksi Laba Rugi", search: "7.3 Proyeksi Laba Rugi", level: 1 },
  { label: "7.4  Proyeksi Arus Kas", search: "7.4 Proyeksi Arus Kas", level: 1 },
  { label: "7.5  Proyeksi Neraca", search: "7.5 Proyeksi Neraca", level: 1 },
  { label: "7.6  Analisis Kelayakan", search: "7.6 Analisis Kelayakan", level: 1 },
  { label: "7.7  Proyeksi Tiga Tahun", search: "7.7 Proyeksi Tiga Tahun", level: 1 },
  { label: "Penutup", search: "PENUTUP", level: 0 },
  { label: "Lampiran", search: "LAMPIRAN", level: 0 },
  { label: "Lampiran 1  Daftar Harga", search: "Lampiran 1 Daftar Harga", level: 1 },
  { label: "Lampiran 2  Asumsi dan Perhitungan", search: "Lampiran 2 Asumsi dan Perhitungan", level: 1 },
  { label: "Lampiran 3  Sumber Data", search: "Lampiran 3 Sumber Data", level: 1 }
];

function tocTable() {
  const rows = TOC_ITEMS.map(item => {
    const page = PAGES[item.search] != null ? String(PAGES[item.search]) : "0";
    const isChapter = item.level === 0;
    return new TableRow({
      children: [
        new TableCell({
          width: { size: 8300, type: WidthType.DXA },
          borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
          children: [new Paragraph({
            indent: item.level === 1 ? { left: 340 } : undefined,
            spacing: { after: isChapter ? 18 : 6, before: isChapter ? 46 : 0, line: 220 },
            children: [new TextRun({
              text: item.label,
              bold: isChapter,
              size: isChapter ? 20 : 19,
              color: isChapter ? NAVY : "000000",
              font: BODY_FONT
            })]
          })]
        }),
        new TableCell({
          width: { size: 726, type: WidthType.DXA },
          borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.NONE }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
          children: [new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { after: isChapter ? 18 : 6, before: isChapter ? 46 : 0, line: 220 },
            children: [new TextRun({
              text: page,
              bold: isChapter,
              size: isChapter ? 20 : 19,
              color: isChapter ? NAVY : "000000",
              font: BODY_FONT
            })]
          })]
        })
      ]
    });
  });
  return new Table({
    columnWidths: [8300, 726],
    rows
  });
}

// ================= COVER =================
const coverChildren = [
  new Paragraph({ spacing: { before: 900, after: 0 }, children: [new TextRun({ text: "", size: 24 })] }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 240 },
    children: [new ImageRun({
      type: "png",
      data: fs.readFileSync(process.cwd() + "/assets/logo.png"),
      transformation: { width: 110, height: 110 },
      altText: { title: "Logo Nalar AI", description: "Monogram N pada kotak biru", name: "Logo" }
    })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 100 },
    children: [new TextRun({ text: "B U S I N E S S   P L A N", bold: true, size: 22, color: TEAL, font: "Arial" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 120 },
    children: [new TextRun({ text: "NALAR AI", bold: true, size: 76, color: NAVY, font: BODY_FONT })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 80 },
    children: [new TextRun({ text: "Agensi Otomasi AI dan Platform SaaS Layanan Pelanggan untuk UMKM", size: 28, color: "333333", font: BODY_FONT })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 700 },
    children: [new TextRun({ text: "\u201COtak digital untuk UMKM\u201D", italics: true, size: 24, color: TEAL, font: BODY_FONT })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 40 },
    children: [new TextRun({ text: "Disusun oleh:", size: 22, font: BODY_FONT })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 0 },
    children: [new TextRun({ text: "[Nama Mahasiswa]", bold: true, size: 26, font: BODY_FONT })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 600 },
    children: [new TextRun({ text: "NIM [NIM]", size: 22, font: BODY_FONT })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 0 },
    children: [new TextRun({ text: "PROGRAM STUDI TEKNIK INFORMATIKA", bold: true, size: 20, color: NAVY, font: "Arial" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 0 },
    children: [new TextRun({ text: "FAKULTAS KOMUNIKASI DAN INFORMATIKA", bold: true, size: 20, color: NAVY, font: "Arial" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 60 },
    children: [new TextRun({ text: "UNIVERSITAS MUHAMMADIYAH SURAKARTA", bold: true, size: 20, color: NAVY, font: "Arial" })]
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [new TextRun({ text: "2026", bold: true, size: 24, color: GRAY, font: BODY_FONT })]
  })
];

const children = [];

// ================= HALAMAN PENGANTAR =================
children.push(new Paragraph({
  pageBreakBefore: true,
  spacing: { after: 60 },
  children: [new TextRun({ text: "HALAMAN PENGANTAR", bold: true, size: 30, color: NAVY, font: BODY_FONT })]
}));
children.push(new Paragraph({
  border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: NAVY, space: 6 } },
  spacing: { after: 240 },
  children: [new TextRun({ text: "", size: 2 })]
}));
children.push(p("Dokumen ini disusun sebagai rencana bisnis untuk pendirian dan pengoperasian PT Nalar Cerdas Nusantara, perusahaan teknologi yang beroperasi dengan merek Nalar AI. Rencana ini mencakup analisis pasar, strategi produk, rencana operasional, struktur organisasi, penilaian risiko, dan proyeksi keuangan untuk tiga tahun pertama."));
children.push(p("Dokumen ini juga disusun untuk memenuhi tugas mata kuliah Technopreneurship Program Studi Teknik Informatika, Fakultas Komunikasi dan Informatika, Universitas Muhammadiyah Surakarta."));
children.push(new Paragraph({ spacing: { after: 160 }, children: [new TextRun({ text: "", size: 12 })] }));
children.push(...table(
  ["Keterangan", "Uraian"],
  [
    ["Nama dan alamat bisnis", ["PT Nalar Cerdas Nusantara (Nalar AI)", "Solo Technopark, Jl. Ki Hajar Dewantara No. 19, Jebres, Surakarta, Jawa Tengah 57126"]],
    ["Nama dan alamat pimpinan", ["[Nama Mahasiswa], Direktur Utama", "[Alamat lengkap sesuai KTP], Surakarta, Jawa Tengah"]],
    ["Sifat bisnis", "Jasa konsultasi dan implementasi kecerdasan artifisial untuk UMKM, serta pengembangan dan penjualan perangkat lunak berlangganan (SaaS) layanan pelanggan berbasis AI"],
    ["Pembiayaan yang dibutuhkan", "Rp 60.000.000, terdiri atas modal sendiri Rp 30.000.000 dan Kredit Usaha Rakyat (KUR) Rp 30.000.000"],
    ["Bentuk badan usaha", "Perseroan Terbatas (PT) yang didirikan oleh tiga orang pendiri"],
    ["Masa berlaku rencana", "Januari 2027 sampai Desember 2029"]
  ],
  [2500, 6526],
  { firstColBold: true }
));
children.push(new Paragraph({ spacing: { after: 200 }, children: [new TextRun({ text: "", size: 12 })] }));
children.push(pr([
  { text: "Pernyataan kerahasiaan. ", bold: true },
  { text: "Dokumen ini memuat informasi strategi, harga, dan proyeksi keuangan yang bersifat rahasia. Dokumen diserahkan kepada dosen penilai, calon mitra, atau lembaga pembiayaan dengan tujuan terbatas untuk menilai kelayakan usaha. Penggandaan, kutipan, atau penyebaran isi dokumen di luar keperluan tersebut memerlukan izin tertulis dari penyusun." }
]));
children.push(new Paragraph({ spacing: { after: 400 }, children: [new TextRun({ text: "", size: 12 })] }));
children.push(new Paragraph({
  alignment: AlignmentType.RIGHT,
  spacing: { after: 0 },
  children: [new TextRun({ text: "Surakarta, Desember 2026", size: 23, font: BODY_FONT })]
}));
children.push(new Paragraph({
  alignment: AlignmentType.RIGHT,
  spacing: { after: 700 },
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

// ================= DAFTAR ISI =================
children.push(new Paragraph({
  pageBreakBefore: true,
  spacing: { after: 60 },
  children: [new TextRun({ text: "DAFTAR ISI", bold: true, size: 30, color: NAVY, font: BODY_FONT })]
}));
children.push(new Paragraph({
  border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: NAVY, space: 6 } },
  spacing: { after: 160 },
  children: [new TextRun({ text: "", size: 2 })]
}));
children.push(tocTable());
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
