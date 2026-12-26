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
