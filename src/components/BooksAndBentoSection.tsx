import React, { useState } from 'react';
import {
  ArrowRight,
  Building,
  CheckCircle2,
  FileSpreadsheet,
  Layers,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { EIGHT_BOOKS, WHATSAPP_URL } from '../data/akuntanData';

export const BooksAndBentoSection: React.FC = () => {
  const [activeCode, setActiveCode] = useState<string>('PJ');
  const activeBook = EIGHT_BOOKS.find((b) => b.code === activeCode) ?? EIGHT_BOOKS[0];

  return (
    <>
      {/* 4 Core Benefits Section */}
      <section id="manfaat" className="py-18 sm:py-24 bg-[#FFFDFB] border-t border-[#171412]/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#D94E0F]">
              <span className="w-6 h-[2px] bg-brand-gradient rounded-full" />
              Keunggulan Utama
            </span>
            <h2 className="mt-3 text-[32px] sm:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#171412]">
              Pembukuan Tertib. <br />
              <span className="text-brand-gradient">Keputusan Lebih Jelas.</span>
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#57534E]">
              akuntan.app mencatat setiap transaksi ke bukunya, menyusun jurnalnya, dan menyajikan
              laporan yang mudah dibaca — dari komputer maupun ponsel.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Layers,
                title: 'Delapan Buku, Satu Buku Besar',
                desc: 'Kas & Bank, Penjualan, Pembelian, Biaya, Persediaan, Payroll, Aset Tetap, dan Jurnal Mandiri bermuara ke buku besar yang sama.',
              },
              {
                icon: Smartphone,
                title: 'Web dan Ponsel',
                desc: 'Catat dari komputer di kantor atau dari ponsel di lapangan. Bukunya tetap satu dan selalu tersinkron.',
              },
              {
                icon: TrendingUp,
                title: 'Laporan Keuangan PSAK',
                desc: 'Laba Rugi dan Posisi Keuangan bersusunan PSAK, Arus Kas, dan Rasio Keuangan, langsung dari jurnal.',
              },
              {
                icon: Building,
                title: 'Banyak Usaha, Satu Akun',
                desc: 'Tiap entitas punya bukunya sendiri, dan tiap anggota tim bekerja sesuai perannya masing-masing.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="group relative rounded-3xl bg-white border border-[#171412]/[0.08] p-6 shadow-card hover:border-[#F26B1D]/35 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFF1E5] to-[#FFE1C7] border border-[#F26B1D]/20 flex items-center justify-center text-[#D94E0F] group-hover:bg-brand-gradient group-hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-5 text-[18px] font-bold text-[#171412] leading-snug">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#57534E]">{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Executive 8-Books Interactive Explorer */}
      <section id="buku" className="relative py-20 sm:py-26 dark-mesh text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] border border-white/10 px-3.5 py-1 text-[12px] font-semibold text-[#FFA360]">
                Satu aplikasi untuk seluruh pembukuan
              </span>
              <h2 className="mt-4 text-[34px] sm:text-[48px] font-extrabold tracking-[-0.03em] leading-[1.06]">
                Setiap Angka, <span className="text-brand-gradient-light">Punya Arah.</span>
              </h2>
              <p className="mt-3 text-[16px] text-stone-300 max-w-xl">
                Bukan sekadar mencatat transaksi. Setiap angka masuk ke bukunya, dan setiap buku
                bermuara ke laporan. Pilih kartu untuk mengenal tiap buku.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[14px] font-semibold text-white bg-brand-gradient bg-brand-gradient-hover shadow-brand transition-all"
              >
                <span>Hubungi Kami</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#proses"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[14px] font-semibold text-white bg-white/[0.08] border border-white/15 hover:bg-white/[0.14] transition-colors"
              >
                Lihat Alurnya
              </a>
            </div>
          </div>

          {/* Interactive 8 Books Grid + Live Journal Preview */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 8 Selectable Module Pills */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {EIGHT_BOOKS.map((book) => {
                const isSelected = book.code === activeCode;
                return (
                  <button
                    key={book.code}
                    type="button"
                    onClick={() => setActiveCode(book.code)}
                    className={`text-left rounded-2xl p-4 border transition-all cursor-pointer flex flex-col justify-between min-h-[126px] ${
                      isSelected
                        ? 'bg-gradient-to-br from-[#F26B1D] via-[#E85B10] to-[#C84207] border-[#FFA360] shadow-[0_14px_34px_-10px_rgba(242,107,29,0.6)]'
                        : 'bg-white/[0.04] border-white/10 hover:bg-white/[0.08] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono-num text-[12px] font-bold px-2 py-0.5 rounded-md ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-[#F26B1D]/15 text-[#FFA360]'
                        }`}
                      >
                        {book.code}
                      </span>
                      {book.excelImport && (
                        <FileSpreadsheet
                          className={`w-4 h-4 ${isSelected ? 'text-white/90' : 'text-stone-400'}`}
                        />
                      )}
                    </div>

                    <div className="mt-4">
                      <p className="text-[15px] font-bold text-white leading-tight">{book.name}</p>
                      <p
                        className={`mt-1 text-[11.5px] leading-snug ${
                          isSelected ? 'text-orange-100' : 'text-stone-400'
                        }`}
                      >
                        {book.tagline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Book Details & Live Double-Entry Output */}
            <div className="lg:col-span-5 rounded-3xl bg-white/[0.05] backdrop-blur-md border border-white/12 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-10 h-10 rounded-xl bg-brand-gradient font-mono-num text-[14px] font-bold flex items-center justify-center text-white">
                      {activeBook.code}
                    </span>
                    <div>
                      <h3 className="text-[20px] font-bold text-white">{activeBook.name}</h3>
                      <p className="text-[12.5px] text-[#FFA360]">{activeBook.tagline}</p>
                    </div>
                  </div>
                  {activeBook.excelImport && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                      Impor Excel
                    </span>
                  )}
                </div>

                <p className="mt-4 text-[14.5px] leading-relaxed text-stone-300">
                  {activeBook.description}
                </p>
              </div>

              {/* Automated Journal Preview */}
              <div className="mt-6 rounded-2xl bg-[#0E0B0A]/90 border border-white/10 overflow-hidden">
                <div className="px-4 py-2.5 bg-white/[0.04] border-b border-white/10 flex items-center justify-between text-[12px]">
                  <span className="font-medium text-stone-200 truncate">{activeBook.sampleTitle}</span>
                  <span className="font-mono-num text-[#FFA360] shrink-0 ml-2">
                    {activeBook.sampleNumber}
                  </span>
                </div>
                <div className="p-4 space-y-2 text-[12.5px]">
                  <div className="grid grid-cols-12 text-[11px] uppercase tracking-wider text-stone-400 pb-1 border-b border-white/10">
                    <span className="col-span-6">Akun</span>
                    <span className="col-span-3 text-right">Debit</span>
                    <span className="col-span-3 text-right">Kredit</span>
                  </div>
                  {activeBook.entries.map((entry) => (
                    <div key={entry.account} className="grid grid-cols-12 items-center py-0.5">
                      <span className="col-span-6 text-stone-200 truncate pr-2">{entry.account}</span>
                      <span className="col-span-3 text-right font-mono-num text-emerald-300">
                        {entry.debit}
                      </span>
                      <span className="col-span-3 text-right font-mono-num text-orange-300">
                        {entry.credit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Catatan Lebih Rapi. Angka Lebih Berarti. */}
      <section id="proses" className="py-20 sm:py-26 bg-gradient-to-b from-[#FFFDFB] to-[#FFF7F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#D94E0F]">
                Lebih Tertib dari Awal Hingga Akhir
              </span>
              <h2 className="mt-3 text-[34px] sm:text-[46px] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#171412]">
                Catatan Lebih Rapi. <br />
                Angka Lebih <span className="text-brand-gradient">Berarti.</span>
              </h2>
            </div>

            <div className="max-w-md space-y-4">
              <p className="text-[15.5px] leading-relaxed text-[#57534E]">
                Transaksi masuk ke bukunya, jurnal tersusun dari formulir, dan laporan terbaca kapan
                saja — tanpa menunggu tutup bulan.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-[13.5px] font-semibold text-white bg-brand-gradient shadow-brand"
                >
                  Hubungi Kami
                </a>
                <a
                  href="#pembukuan"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#171412] underline decoration-[#F26B1D] underline-offset-4 hover:text-[#D94E0F]"
                >
                  Lihat Pembukuan Harian
                </a>
              </div>
            </div>
          </div>

          {/* 5-Card Bento Layout */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Tall Left Card: Kenali Arus Kas */}
            <div className="md:col-span-4 rounded-3xl bg-white border border-[#171412]/[0.08] p-6 shadow-card flex flex-col justify-between min-h-[380px]">
              <div>
                <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#D94E0F]">
                  Ringkasan Keuangan
                </span>
                <h3 className="mt-2 text-[22px] font-bold text-[#171412]">Kenali Arus Kas.</h3>
                <p className="mt-1.5 text-[14px] text-[#57534E]">
                  Baca pola kas masuk dan kas keluar usaha Anda.
                </p>
              </div>

              <div className="mt-6">
                <div className="flex justify-center mb-2">
                  <span className="rounded-full bg-[#FFF2E6] border border-[#F26B1D]/25 px-3 py-0.5 text-[11.5px] font-semibold text-[#C94407]">
                    Kas masuk tertinggi
                  </span>
                </div>
                <div className="h-44 flex items-end gap-2 pt-2">
                  {[38, 56, 48, 72, 52, 66, 98, 68, 58, 78, 69, 54].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`flex-1 rounded-t-xl transition-all ${
                        i === 6
                          ? 'bg-brand-gradient shadow-[0_8px_20px_-4px_rgba(242,107,29,0.55)]'
                          : 'bg-gradient-to-t from-[#FDE5D2] to-[#FFC89B]'
                      }`}
                    />
                  ))}
                </div>
                <p className="mt-3 text-[11.5px] text-[#78716C]">Contoh grafik · data rekaan</p>
              </div>
            </div>

            {/* Right 8-col Bento */}
            <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Buku Terhubung */}
              <div className="rounded-3xl bg-[#F5F1ED] border border-[#171412]/[0.07] p-6 flex flex-col justify-between">
                <div className="grid grid-cols-4 gap-2">
                  {['KB', 'PJ', 'PB', 'BY', 'PS', 'PY', 'AT', 'JM'].map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setActiveCode(code)}
                      className="rounded-xl bg-white py-2.5 text-center font-mono-num text-[13px] font-bold text-[#D94E0F] shadow-xs border border-[#171412]/[0.05] hover:border-[#F26B1D]/40 hover:scale-105 transition-all cursor-pointer"
                    >
                      {code}
                    </button>
                  ))}
                </div>
                <div className="mt-6">
                  <h3 className="text-[20px] font-bold text-[#171412]">Buku Terhubung.</h3>
                  <p className="mt-1 text-[14px] text-[#57534E]">
                    Delapan buku pembantu. Satu buku besar.
                  </p>
                  <span className="mt-3 inline-block text-[11px] font-bold uppercase tracking-wider text-[#78716C]">
                    Dasar Pencatatan
                  </span>
                </div>
              </div>

              {/* Lihat Trennya */}
              <div className="rounded-3xl bg-white border border-[#171412]/[0.08] p-6 shadow-card flex flex-col justify-between overflow-hidden">
                <div>
                  <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#D94E0F]">
                    Pemantauan Usaha
                  </span>
                  <h3 className="mt-1.5 text-[20px] font-bold text-[#171412]">Lihat Trennya.</h3>
                  <p className="mt-1 text-[14px] text-[#57534E]">
                    Laba bersih dan saldo kas dari bulan ke bulan.
                  </p>
                </div>
                <div className="mt-4">
                  <svg viewBox="0 0 320 110" className="w-full h-24 overflow-visible">
                    <defs>
                      <linearGradient id="trendArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F26B1D" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#F26B1D" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 95 C45 88, 70 72, 110 66 C145 60, 175 74, 210 42 C245 14, 280 28, 320 8 L320 110 L0 110 Z"
                      fill="url(#trendArea)"
                    />
                    <path
                      d="M0 95 C45 88, 70 72, 110 66 C145 60, 175 74, 210 42 C245 14, 280 28, 320 8"
                      fill="none"
                      stroke="#F26B1D"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="210" cy="42" r="5" fill="#FFFDFB" stroke="#F26B1D" strokeWidth="3" />
                  </svg>
                  <p className="text-[11.5px] text-[#78716C]">Contoh grafik · bukan proyeksi</p>
                </div>
              </div>

              {/* Bisa Ditelusuri */}
              <div className="rounded-3xl bg-white border border-[#171412]/[0.08] p-6 shadow-card flex flex-col justify-between">
                <div>
                  <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#D94E0F]">
                    Bisa Ditelusuri
                  </span>
                  <h3 className="mt-1.5 text-[20px] font-bold text-[#171412]">
                    Laporan sampai ke Rinciannya.
                  </h3>
                  <p className="mt-1 text-[14px] text-[#57534E]">
                    Dari laporan, tiap akun bisa dibuka sampai mutasinya.
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-2 text-[12px] font-mono-num">
                  <span className="rounded-lg bg-[#FFF3E8] text-[#C94407] px-2.5 py-1.5 font-semibold">
                    Laba Rugi
                  </span>
                  <span className="text-[#A8A29E]">→</span>
                  <span className="rounded-lg bg-[#FAF8F6] border border-[#171412]/10 px-2.5 py-1.5 text-[#171412]">
                    4-1000
                  </span>
                  <span className="text-[#A8A29E]">→</span>
                  <span className="rounded-lg bg-emerald-50 text-emerald-800 px-2.5 py-1.5 font-semibold">
                    Mutasi
                  </span>
                </div>
              </div>

              {/* Satu Alur Lebih Tertib */}
              <div className="rounded-3xl peach-banner-gradient border border-[#F26B1D]/20 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-[22px] font-extrabold text-[#171412] leading-tight">
                    Satu Alur. <br />
                    <span className="text-brand-gradient">Lebih Tertib.</span>
                  </h3>
                  <p className="mt-2 text-[14px] font-medium text-[#57534E]">
                    Catat. Periksa. Pahami.
                  </p>
                </div>
                <div className="mt-5 space-y-2 text-[12.5px] font-semibold text-[#171412]">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F26B1D]" />
                    <span>Transaksi Tercatat — Tiap buku, satu daftar</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F26B1D]" />
                    <span>Laporan Tersusun — Siap dibaca kapan saja</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
