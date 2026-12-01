export const WHATSAPP_URL =
  'https://wa.me/62811458898?text=Halo%2C%20saya%20ingin%20tahu%20lebih%20lanjut%20tentang%20akuntan.app.';

export const LOGIN_URL = 'https://akuntan.app/login';

export interface PainPointItem {
  id: string;
  num: string;
  shortTitle: string;
  manualTitle: string;
  manualDesc: string;
  manualQuestion: string;
  appTitle: string;
  appDesc: string;
}

export const PAIN_POINTS: PainPointItem[] = [
  {
    id: 'catat',
    num: '01',
    shortTitle: 'Catat & Jadwal Otomatis',
    manualTitle: 'Waktu habis untuk mencatat',
    manualDesc:
      'Transaksi dicatat satu per satu. Nota dikumpulkan, angka dicocokkan kembali. Pekerjaan yang sama terus berulang setiap hari dan setiap bulan.',
    manualQuestion:
      'Bayangkan jika waktu itu kembali untuk mengurus dan mengembangkan bisnis.',
    appTitle: 'Sekali dicatat, tak perlu diketik ulang',
    appDesc:
      'Isi formulirnya; debit-kreditnya disusun aplikasi. Catatan di lembar kerja bisa diimpor sekaligus dan ditinjau sebelum disimpan. Sewa, angsuran, dan penyusutan dijadwalkan sekali; tiap periode tinggal Anda jalankan.',
  },
  {
    id: 'seimbang',
    num: '02',
    shortTitle: 'Jurnal Seimbang & Audit Trail',
    manualTitle: 'Pembukuan manual tidak selalu mencerminkan kenyataan',
    manualDesc:
      'Nota hilang. Bukti transaksi tercecer. Transaksi terlambat dicatat atau bahkan terlewat. Akibatnya, angka di pembukuan bisa berbeda dengan kondisi sebenarnya.',
    manualQuestion:
      'Setiap koreksi tanpa jejak membuat pemeriksaan akhir bulan penuh tanda tanya.',
    appTitle: 'Catatan selalu seimbang, koreksi meninggalkan jejak',
    appDesc:
      'Jurnal yang tak seimbang ditolak saat disimpan. Transaksi yang keliru dibatalkan dengan jurnal pembalik; catatan aslinya tetap ada. Saldo berjalan tiap rekening tersaji, siap Anda bandingkan dengan rekening koran.',
  },
  {
    id: 'pantau',
    num: '03',
    shortTitle: 'Pantau Kas & Umur Piutang',
    manualTitle: 'Masalah sering terlihat ketika sudah terlambat',
    manualDesc:
      'Arus kas tidak terpantau. Piutang menumpuk. Biaya terus bertambah. Tetapi semuanya baru terlihat setelah laporan selesai.',
    manualQuestion:
      'Kalau laporan baru selesai setelah masalah terjadi, untuk apa laporan itu?',
    appTitle: 'Terbaca hari ini, bukan bulan depan',
    appDesc:
      'Laba rugi dan neraca tersusun begitu transaksi masuk buku. Beranda menampilkan saldo kas dua belas bulan, umur piutang dan utang, serta tagihan yang paling lama terlambat.',
  },
  {
    id: 'pajak',
    num: '04',
    shortTitle: 'Validasi PPN & Pajak',
    manualTitle: 'Data tidak rapi, pajak menjadi lebih rumit',
    manualDesc:
      'Ketika waktunya menghitung dan melaporkan pajak, data harus dicari kembali. Bukti dikumpulkan, pencatatan diperiksa, data direkonsiliasi.',
    manualQuestion:
      'Yang seharusnya menjadi proses rutin berubah menjadi pekerjaan mendesak.',
    appTitle: 'Data pajak ikut tercatat saat penjualan diimpor',
    appDesc:
      'Penjualan yang diimpor membawa DPP, PPN, dan nomor faktur pajaknya. PPN yang tak cocok dengan DPP dan tarifnya ditandai sebelum disimpan. Batas lapor SPT Masa tertera di Beranda.',
  },
  {
    id: 'keputusan',
    num: '05',
    shortTitle: 'Angka Siap Saat Ditanya',
    manualTitle: 'Pembukuan selesai, tetapi keputusan masih berdasarkan perkiraan',
    manualDesc:
      'Laporan sudah dibuat. Tetapi ketika pemilik bertanya, jawabannya masih “Saya cek dulu.”',
    manualQuestion:
      'Pembukuan seharusnya membantu Anda memahami apa yang sedang terjadi — sehingga keputusan bisnis tidak lagi hanya berdasarkan perkiraan.',
    appTitle: 'Angkanya sudah ada saat ditanya',
    appDesc:
      'Laba bulan ini, saldo kas, dan piutang yang belum tertagih terbaca tanpa menunggu laporan disusun, dari komputer maupun ponsel. Dari laporan, tiap akun bisa dibuka sampai rincian mutasinya.',
  },
];

export const COMPARISON_ROWS = [
  {
    aspect: 'Mencatat transaksi',
    manual: 'Ditulis satu per satu, lalu disalin ke buku besar',
    app: 'Isi formulir; debit-kredit disusun aplikasi',
  },
  {
    aspect: 'Catatan di lembar kerja',
    manual: 'Diketik ulang baris demi baris',
    app: 'Diimpor sekaligus; semua baris ditinjau sebelum disimpan',
  },
  {
    aspect: 'Sewa, angsuran, penyusutan',
    manual: 'Dihitung dan dicatat ulang tiap periode',
    app: 'Dijadwalkan sekali; tiap periode tinggal Anda jalankan',
  },
  {
    aspect: 'Keseimbangan debit dan kredit',
    manual: 'Dicek dengan tangan; selisih bisa lolos',
    app: 'Jurnal tak seimbang ditolak saat disimpan',
  },
  {
    aspect: 'Membetulkan salah catat',
    manual: 'Dicoret atau ditimpa',
    app: 'Dibatalkan dengan jurnal pembalik; catatan asli tetap ada',
  },
  {
    aspect: 'Saldo kas dan bank',
    manual: 'Dihitung ulang di akhir bulan',
    app: 'Saldo berjalan per rekening',
  },
  {
    aspect: 'Piutang per pelanggan',
    manual: 'Dicari di catatan masing-masing',
    app: 'Saldo per kontak; umur piutang di Beranda',
  },
  {
    aspect: 'Laporan keuangan',
    manual: 'Disusun sesudah akhir bulan',
    app: 'Neraca saldo, neraca, laba rugi, dan buku besar untuk periode mana pun; bisa dicetak atau PDF',
  },
  {
    aspect: 'Data pajak penjualan',
    manual: 'Dikumpulkan menjelang lapor',
    app: 'DPP, PPN, dan nomor faktur pajak tercatat per penjualan yang diimpor',
  },
  {
    aspect: 'Mencocokkan PPN',
    manual: 'Dihitung ulang dengan kalkulator',
    app: 'PPN yang tak cocok dengan DPP dan tarifnya ditandai sebelum disimpan',
  },
  {
    aspect: 'Batas lapor SPT',
    manual: 'Diingat sendiri',
    app: 'Tertera untuk SPT Masa PPh 21, PPh 23, PPh Final, dan PPN',
  },
  {
    aspect: 'Periode yang sudah diperiksa',
    manual: 'Masih bisa berubah sesudah diperiksa',
    app: 'Bisa dikunci; transaksi bertanggal sebelumnya ditolak',
  },
];

export interface BookModule {
  code: string;
  name: string;
  tagline: string;
  description: string;
  excelImport: boolean;
  sampleTitle: string;
  sampleNumber: string;
  entries: { account: string; debit: string; credit: string }[];
}

export const EIGHT_BOOKS: BookModule[] = [
  {
    code: 'KB',
    name: 'Kas & Bank',
    tagline: 'Saldo berjalan & rekonsiliasi mutasi',
    description:
      'Catat penerimaan, pengeluaran, transfer antar rekening, hingga rekonsiliasi mutasi bank. Saldo berjalan selalu siap dibandingkan dengan rekening koran.',
    excelImport: true,
    sampleTitle: 'Penerimaan pelunasan INV-0392',
    sampleNumber: 'BKM-2608-041',
    entries: [
      { account: '1-1102 Bank BCA Operasional', debit: '8.400.000', credit: '—' },
      { account: '1-1200 Piutang Usaha', debit: '—', credit: '8.400.000' },
    ],
  },
  {
    code: 'PJ',
    name: 'Penjualan',
    tagline: 'Invoice tunai/tempo & faktur pajak',
    description:
      'Terbitkan invoice penjualan tunai maupun tempo, catat DPP, PPN, dan nomor faktur pajak secara otomatis. Pantau umur piutang tiap pelanggan langsung di Beranda.',
    excelImport: true,
    sampleTitle: 'Penjualan 120 sak semen + PPN 11%',
    sampleNumber: 'FPJ-2608-018',
    entries: [
      { account: '1-1200 Piutang Usaha', debit: '14.760.000', credit: '—' },
      { account: '4-1000 Pendapatan Penjualan', debit: '—', credit: '13.297.297' },
      { account: '2-1310 PPN Keluaran', debit: '—', credit: '1.462.703' },
    ],
  },
  {
    code: 'PB',
    name: 'Pembelian',
    tagline: 'Tagihan pemasok & utang usaha',
    description:
      'Catat pembelian barang dagang atau jasa dari pemasok, pantau jatuh tempo utang usaha, dan hubungkan langsung ke persediaan maupun pajak masukan.',
    excelImport: true,
    sampleTitle: 'Pembelian persediaan semen 500 sak',
    sampleNumber: 'FPB-2608-009',
    entries: [
      { account: '1-1400 Persediaan Barang', debit: '37.540.541', credit: '—' },
      { account: '1-1610 PPN Masukan', debit: '4.129.459', credit: '—' },
      { account: '2-1100 Utang Usaha', debit: '—', credit: '41.670.000' },
    ],
  },
  {
    code: 'BY',
    name: 'Biaya',
    tagline: 'Beban operasional & dibayar di muka',
    description:
      'Catat biaya operasional harian seperti BBM, tol, listrik, hingga beban sewa dibayar di muka yang terjadwal amortisasinya setiap bulan.',
    excelImport: false,
    sampleTitle: 'Biaya BBM & tol operasional armada',
    sampleNumber: 'BY-2608-103',
    entries: [
      { account: '6-1200 Beban Transportasi & BBM', debit: '1.250.000', credit: '—' },
      { account: '1-1101 Kas Kecil Operasional', debit: '—', credit: '1.250.000' },
    ],
  },
  {
    code: 'PS',
    name: 'Persediaan',
    tagline: 'Mutasi stok & harga pokok penjualan',
    description:
      'Pantau keluar-masuk stok barang secara real-time, terhubung dengan proses produksi maupun penjualan sehingga HPP tercatat rapi di buku besar.',
    excelImport: false,
    sampleTitle: 'Pengakuan HPP pengiriman 120 sak',
    sampleNumber: 'PS-2608-088',
    entries: [
      { account: '5-1000 Beban Pokok Penjualan', debit: '9.000.000', credit: '—' },
      { account: '1-1400 Persediaan Barang', debit: '—', credit: '9.000.000' },
    ],
  },
  {
    code: 'PY',
    name: 'Payroll',
    tagline: 'Penggajian tim & PPh 21 terstruktur',
    description:
      'Kelola gaji, tunjangan, potongan, dan kewajiban PPh 21 karyawan dengan jurnal penggajian yang otomatis masuk ke utang gaji dan beban SDM.',
    excelImport: false,
    sampleTitle: 'Pengakuan gaji karyawan periode Agustus',
    sampleNumber: 'PY-2608-001',
    entries: [
      { account: '6-2100 Beban Gaji & Tunjangan', debit: '72.000.000', credit: '—' },
      { account: '2-1320 Utang PPh 21', debit: '—', credit: '3.580.000' },
      { account: '2-1400 Utang Gaji', debit: '—', credit: '68.420.000' },
    ],
  },
  {
    code: 'AT',
    name: 'Aset Tetap',
    tagline: 'Daftar aset & penyusutan terjadwal',
    description:
      'Daftarkan aset tetap perusahaan dengan nilai perolehan dan masa manfaat. Jurnal penyusutan bulanan dijadwalkan sekali dan tinggal dijalankan.',
    excelImport: true,
    sampleTitle: 'Penyusutan aset tetap Juli 2026',
    sampleNumber: 'JU-2608-014',
    entries: [
      { account: '6-3100 Beban Penyusutan Aset', debit: '2.020.000', credit: '—' },
      { account: '1-6200 Akumulasi Penyusutan', debit: '—', credit: '2.020.000' },
    ],
  },
  {
    code: 'JM',
    name: 'Jurnal Mandiri',
    tagline: 'Penyesuaian & pelunasan via nomor invoice',
    description:
      'Buat jurnal penyesuaian atau impor mutasi dari Excel. Pembayaran di Jurnal Mandiri bisa langsung melunasi invoice cukup dengan menyebut nomornya.',
    excelImport: true,
    sampleTitle: 'Amortisasi sewa kantor bulan ke-3',
    sampleNumber: 'JM-2608-022',
    entries: [
      { account: '6-1100 Beban Sewa Kantor', debit: '4.500.000', credit: '—' },
      { account: '1-1500 Sewa Dibayar di Muka', debit: '—', credit: '4.500.000' },
    ],
  },
];

export const INDUSTRIES = [
  { name: 'Manufaktur', desc: 'Produksi & Biaya', icon: 'Factory' },
  { name: 'Dagang', desc: 'Penjualan & Persediaan', icon: 'Store' },
  { name: 'F & B', desc: 'Restoran, Kafe & Kuliner', icon: 'UtensilsCrossed' },
  { name: 'Konstruksi', desc: 'Tagihan & Biaya Pekerjaan', icon: 'HardHat' },
  { name: 'Real Estate', desc: 'Perumahan & Pengembangan Kawasan', icon: 'Building2' },
  { name: 'Distribusi', desc: 'Stok & Rantai Pasok', icon: 'Truck' },
  { name: 'Pertambangan', desc: 'Operasional & Aset', icon: 'Pickaxe' },
  { name: 'Perkebunan', desc: 'Budidaya & Hasil Panen', icon: 'Sprout' },
  { name: 'Minyak & Gas', desc: 'Energi & Operasional', icon: 'Flame' },
  { name: 'UMKM', desc: 'Usaha Mikro, Kecil & Menengah', icon: 'Sparkles' },
  { name: 'Nirlaba', desc: 'Organisasi & Program', icon: 'HeartHandshake' },
  { name: 'Kesehatan', desc: 'Klinik & Layanan Kesehatan', icon: 'Stethoscope' },
  { name: 'Keuangan', desc: 'Jasa & Lembaga Keuangan', icon: 'Landmark' },
  { name: 'Profesional', desc: 'Konsultan & Jasa Profesional', icon: 'Briefcase' },
  { name: 'Pendidikan', desc: 'Sekolah, Kursus & Pelatihan', icon: 'GraduationCap' },
];

export const PRICING_INCLUDED = [
  'Delapan buku dalam satu buku besar',
  'Invoice penjualan, tunai maupun tempo',
  'Laba Rugi, Posisi Keuangan, dan Arus Kas',
  'Rasio Keuangan dan Laporan Fiskal (nilai komersial)',
  'Impor Excel dengan pratinjau',
  'Pelunasan invoice lewat nomornya',
  'Tutup buku dengan kunci periode',
  'Pencatatan per cabang',
  'Izin anggota sesuai peran',
  'Banyak entitas dalam satu akun — entitas baru ditambahkan tim akuntan.app',
  'Web dan ponsel',
];

export const FAQS = [
  {
    q: 'Apa saja yang bisa dicatat di akuntan.app?',
    a: 'Ada delapan buku: Kas & Bank, Penjualan, Pembelian, Biaya, Persediaan, Payroll, Aset Tetap, dan Jurnal Mandiri. Semuanya bermuara ke satu buku besar, lalu tersaji sebagai Laba Rugi, Posisi Keuangan, Arus Kas, Rasio Keuangan, dan Laporan Fiskal.',
  },
  {
    q: 'Apakah cocok untuk usaha kecil?',
    a: 'Cocok. Anda bisa mulai dari yang paling sering dipakai, misalnya Kas & Bank dan Penjualan. Buku lain tetap tersedia saat usaha Anda membutuhkannya.',
  },
  {
    q: 'Data apa yang perlu disiapkan untuk mulai?',
    a: 'Daftar rekening kas dan bank, saldo awal per tanggal mulai, serta daftar pelanggan dan pemasok bila ada. Bagan akun bawaan sudah tersedia dan bisa disesuaikan.',
  },
  {
    q: 'Catatan saya ada di Excel. Bisa dipindahkan?',
    a: 'Bisa. Kas & Bank, Penjualan, Pembelian, Aset Tetap, dan Jurnal Mandiri punya impor Excel dengan pratinjau sebelum disimpan. Pembayaran di Jurnal Mandiri bisa melunasi invoice lewat nomornya.',
  },
  {
    q: 'Siapa saja yang bisa melihat pembukuan saya?',
    a: 'Hanya anggota yang Anda undang. Tiap anggota diberi peran dan hanya melihat yang diizinkan perannya.',
  },
  {
    q: 'Apakah akuntan.app melaporkan pajak saya?',
    a: 'Tidak. akuntan.app menyusun Laporan Fiskal berbentuk Lampiran 1 SPT Tahunan PPh Badan (Coretax) berisi nilai komersial. Koreksi fiskal dan pelaporannya tetap dikerjakan Anda atau konsultan pajak Anda. akuntan.app juga bukan jasa audit.',
  },
  {
    q: 'Bagaimana cara mulai?',
    a: 'Tekan Hubungi Kami untuk bertanya lewat WhatsApp. Bila sudah punya akses, tekan Masuk.',
  },
];
