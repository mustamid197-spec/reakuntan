import React, { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Factory,
  FileCheck2,
  Flame,
  GraduationCap,
  HardHat,
  HeartHandshake,
  Landmark,
  Lock,
  Pickaxe,
  Sparkles,
  Sprout,
  Stethoscope,
  Store,
  Truck,
  Unlock,
  UtensilsCrossed,
} from 'lucide-react';
import { INDUSTRIES, WHATSAPP_URL } from '../data/akuntanData';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Factory,
  Store,
  UtensilsCrossed,
  HardHat,
  Building2,
  Truck,
  Pickaxe,
  Sprout,
  Flame,
  Sparkles,
  HeartHandshake,
  Stethoscope,
  Landmark,
  Briefcase,
  GraduationCap,
};

type ReportView = 'psak' | 'fiskal';

export const ClosingAndReportsSection: React.FC = () => {
  const [periodLocked, setPeriodLocked] = useState(true);
  const [selectedEntity, setSelectedEntity] = useState('PT Contoh Rekaan');
  const [reportView, setReportView] = useState<ReportView>('psak');

  return (
    <>
      {/* Pembukuan Harian & Tutup Buku */}
      <section id="pembukuan" className="py-20 sm:py-24 bg-[#FFFDFB] border-t border-[#171412]/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Row 1: Pembukuan Harian */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#D94E0F]">
                Pembukuan Harian
              </span>
              <h2 className="mt-3 text-[32px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#171412]">
                Dari Transaksi, <span className="text-brand-gradient">Menjadi Informasi.</span>
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-[#57534E]">
                Catat lewat formulir — debit dan kreditnya disusun aplikasi. Punya catatan di
                Excel? Impor sekaligus dan tinjau dulu sebelum disimpan.
              </p>

              <ul className="mt-6 space-y-3 text-[14.5px] text-[#171412]">
                {[
                  'Jurnal tersusun dari formulir Kas & Bank, Penjualan, Pembelian, dan Biaya',
                  'Impor Excel untuk Kas & Bank, Penjualan, Pembelian, Aset Tetap, dan Jurnal Mandiri',
                  'Pembayaran di Jurnal Mandiri melunasi invoice lewat nomornya',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-[#F26B1D] shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <a
                  href="#hasil"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[14px] font-semibold text-[#171412] bg-[#FFF3E8] border border-[#F26B1D]/25 hover:bg-[#FFE6D1] transition-colors"
                >
                  <span>Lihat Contoh Laporan</span>
                  <ArrowUpRight className="w-4 h-4 text-[#D94E0F]" />
                </a>
              </div>
            </div>

            {/* Interactive Tutup Buku Card */}
            <div className="lg:col-span-6 rounded-3xl warm-mesh-card border border-[#F26B1D]/25 p-6 sm:p-8 shadow-card">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11.5px] font-bold uppercase tracking-wider text-[#A93807]">
                    Tutup Buku Oktober 2026
                  </span>
                  <h3 className="mt-1 text-[22px] font-extrabold text-[#171412]">
                    Buku Ditutup. Angka Bisa Ditelusuri.
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPeriodLocked((v) => !v)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[12.5px] font-bold transition-all cursor-pointer ${
                    periodLocked
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-white text-[#D94E0F] border border-[#F26B1D]/40'
                  }`}
                >
                  {periodLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                  {periodLocked ? 'Periode Terkunci' : 'Klik untuk Kunci'}
                </button>
              </div>

              <p className="mt-3 text-[14px] leading-relaxed text-[#57534E]">
                Begitu periode dikunci, transaksi di dalamnya tak bisa diubah lagi. Hanya PIC yang
                bisa membukanya kembali — dan alasannya tercatat di jejak audit.
              </p>

              {/* JS -> BB -> LK Steps */}
              <div className="mt-6 space-y-2.5">
                {[
                  {
                    code: 'JS',
                    title: 'Jurnal Seimbang',
                    desc: 'Debit dan kredit selalu sama besar',
                  },
                  {
                    code: 'BB',
                    title: 'Buku Besar',
                    desc: 'Saldo tiap akun bisa ditelusuri',
                  },
                  {
                    code: 'LK',
                    title: 'Laporan Keuangan',
                    desc: 'Laba Rugi dan Posisi Keuangan tersusun',
                  },
                ].map((step) => (
                  <div
                    key={step.code}
                    className="rounded-2xl bg-white/90 border border-[#171412]/[0.08] p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-brand-gradient text-white font-mono-num text-[13px] font-bold flex items-center justify-center shrink-0">
                        {step.code}
                      </span>
                      <div>
                        <p className="text-[14px] font-bold text-[#171412]">{step.title}</p>
                        <p className="text-[12.5px] text-[#57534E]">{step.desc}</p>
                      </div>
                    </div>
                    <CheckCircle2
                      className={`w-5 h-5 shrink-0 ${
                        periodLocked ? 'text-emerald-600' : 'text-[#F26B1D]'
                      }`}
                    />
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[#F26B1D]/20 flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-[#57534E]">
                <span>
                  {periodLocked
                    ? 'Periode terkunci, angka tetap. Lebih tenang saat diperiksa.'
                    : 'Mode terbuka: transaksi masih dapat dicatat pada periode ini.'}
                </span>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#D94E0F] hover:underline"
                >
                  Tanya fitur audit ↗
                </a>
              </div>
            </div>
          </div>

          {/* Row 2: Multi-Entity */}
          <div className="rounded-3xl bg-[#F6F2EE] border border-[#171412]/[0.08] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#D94E0F]">
                Sesuai Kebutuhan Usaha
              </span>
              <h2 className="mt-2.5 text-[30px] sm:text-[40px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#171412]">
                Usaha Berjalan. <br />
                Pembukuan <span className="text-brand-gradient">Ikut Tertata.</span>
              </h2>
              <p className="mt-3.5 text-[15.5px] leading-relaxed text-[#57534E]">
                Usaha jasa, dagang, atau yang sudah punya beberapa badan usaha dan cabang: tiap
                entitas punya bukunya sendiri, transaksi bisa dicatat per cabang, dan berpindah buku
                cukup dari satu pemilih.
              </p>
              <div className="mt-6">
                <a
                  href="#hasil"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[14px] font-semibold text-white bg-brand-gradient shadow-brand"
                >
                  <span>Lihat Contoh Laporan</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl bg-white border border-[#171412]/[0.08] p-5 shadow-card space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#78716C]">
                  AKUNTAN.APP · SATU AKUN, BANYAK BUKU
                </p>
                {['PT Contoh Rekaan', 'PT Maju Bersama · Cabang Surabaya', 'CV Karya Mandiri'].map(
                  (ent) => {
                    const active = selectedEntity === ent;
                    return (
                      <button
                        key={ent}
                        type="button"
                        onClick={() => setSelectedEntity(ent)}
                        className={`w-full rounded-xl p-3.5 border flex items-center justify-between transition-all cursor-pointer ${
                          active
                            ? 'warm-mesh-card border-[#F26B1D]/45 shadow-xs'
                            : 'bg-[#FAF8F6] border-[#171412]/[0.06] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-[13px] ${
                              active ? 'bg-brand-gradient text-white' : 'bg-[#EAE3DC] text-[#57534E]'
                            }`}
                          >
                            {ent.slice(0, 2).toUpperCase()}
                          </span>
                          <span className="font-bold text-[14px] text-[#171412] text-left">{ent}</span>
                        </div>
                        <span
                          className={`text-[12px] font-semibold ${
                            active ? 'text-[#D94E0F]' : 'text-[#78716C]'
                          }`}
                        >
                          {active ? 'Aktif ↗' : 'Buka buku'}
                        </span>
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contoh Laporan (PSAK & Coretax Fiskal) */}
      <section id="hasil" className="py-20 sm:py-26 bg-gradient-to-b from-[#FFFDFB] to-[#FFF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#D94E0F]">
                Contoh Laporan
              </span>
              <h2 className="mt-2.5 text-[32px] sm:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#171412]">
                Laporan Jelas. <span className="text-brand-gradient">Mudah Dibahas.</span>
              </h2>
              <p className="mt-3 text-[16px] text-[#57534E] max-w-2xl">
                Semua laporan disusun dari jurnal yang sama, jadi angka di Laba Rugi, Posisi
                Keuangan, dan Arus Kas saling terhubung. Seluruh contoh memakai data rekaan.
              </p>
            </div>

            <div className="inline-flex rounded-2xl bg-white border border-[#171412]/10 p-1.5 shadow-xs self-start">
              <button
                type="button"
                onClick={() => setReportView('psak')}
                className={`px-4 py-2 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
                  reportView === 'psak'
                    ? 'bg-brand-gradient text-white shadow-sm'
                    : 'text-[#57534E] hover:text-[#171412]'
                }`}
              >
                Laporan Keuangan (PSAK)
              </button>
              <button
                type="button"
                onClick={() => setReportView('fiskal')}
                className={`px-4 py-2 rounded-xl text-[13.5px] font-bold transition-all cursor-pointer ${
                  reportView === 'fiskal'
                    ? 'bg-brand-gradient text-white shadow-sm'
                    : 'text-[#57534E] hover:text-[#171412]'
                }`}
              >
                Laporan Fiskal (Coretax)
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Description Card */}
            <div className="lg:col-span-5 rounded-3xl warm-mesh-card border border-[#F26B1D]/25 p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#F26B1D]/25 px-3 py-1 text-[11.5px] font-bold uppercase tracking-wider text-[#C94407]">
                  <FileCheck2 className="w-3.5 h-3.5" />
                  {reportView === 'psak' ? 'Bersusunan PSAK' : 'Untuk SPT Tahunan PPh Badan'}
                </span>
                <h3 className="mt-5 text-[28px] font-extrabold text-[#171412] leading-tight">
                  {reportView === 'psak' ? (
                    <>
                      Kenali Angka. <br />
                      Pahami Usaha.
                    </>
                  ) : (
                    <>
                      Nilai Komersial. <br />
                      Bentuk Coretax.
                    </>
                  )}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#57534E]">
                  {reportView === 'psak'
                    ? 'Laba Rugi, Posisi Keuangan, dan Arus Kas tersusun otomatis dari transaksi harian dan dapat dibuka sampai rincian mutasinya atau diekspor ke PDF.'
                    : 'Lampiran 1 SPT Tahunan PPh Badan dalam format nilai komersial sesuai struktur Coretax, mempermudah Anda atau konsultan pajak saat rekonsiliasi fiskal.'}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#F26B1D]/20 flex items-center justify-between text-[13px] font-semibold">
                <span className="text-[#57534E]">
                  {reportView === 'psak'
                    ? 'Laba Rugi · Posisi Keuangan · Arus Kas'
                    : 'Lampiran 1 · Rasio Keuangan'}
                </span>
                <a href="#cakupan" className="text-[#D94E0F] hover:underline">
                  Lihat Semua Industri →
                </a>
              </div>
            </div>

            {/* Live Tabular Report Card */}
            <div className="lg:col-span-7 rounded-3xl bg-gradient-to-b from-white to-[#FFFBF7] border border-[#F26B1D]/18 shadow-card overflow-hidden">
              <div className="px-6 py-4 bg-gradient-to-r from-[#FFF5ED] via-[#FAF8F6] to-[#FFF5ED] border-b border-[#171412]/[0.07] flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#D94E0F]">
                    {reportView === 'psak' ? 'LAPORAN KEUANGAN · PSAK' : 'LAPORAN FISKAL · CORETAX'}
                  </p>
                  <p className="text-[15px] font-bold text-[#171412]">
                    {reportView === 'psak'
                      ? `${selectedEntity} — Laba Rugi (Contoh Layar)`
                      : `${selectedEntity} — Lampiran 1 Nilai Komersial`}
                  </p>
                </div>
                <span className="rounded-lg bg-white border border-[#171412]/10 px-3 py-1 text-[12px] font-mono-num text-[#57534E]">
                  Periode: Jan – Okt 2026
                </span>
              </div>

              <div className="p-6 divide-y divide-[#171412]/[0.06] text-[14px]">
                {(reportView === 'psak'
                  ? [
                      { label: 'Pendapatan Usaha', val: '1.264.800.000', bold: false },
                      { label: 'Beban Pokok Pendapatan', val: '(782.400.000)', bold: false },
                      { label: 'Laba Bruto', val: '482.400.000', bold: true },
                      { label: 'Beban Operasional & Gaji', val: '(247.600.000)', bold: false },
                      { label: 'Laba Usaha', val: '234.800.000', bold: true, highlight: true },
                    ]
                  : [
                      { label: '4001 · Peredaran Usaha Bruto', val: '1.264.800.000', bold: false },
                      { label: '5001 · Harga Pokok Penjualan', val: '(782.400.000)', bold: false },
                      { label: '6001 · Biaya Usaha Lainnya (Komersial)', val: '(247.600.000)', bold: false },
                      { label: '7001 · Penghasilan Neto Komersial', val: '234.800.000', bold: true, highlight: true },
                    ]
                ).map((r) => (
                  <div
                    key={r.label}
                    className={`py-3 flex items-center justify-between gap-4 ${
                      r.highlight
                        ? 'px-3 -mx-3 rounded-xl bg-gradient-to-r from-[#FFF3E8] to-[#FFFDFB] font-bold text-[#171412]'
                        : r.bold
                          ? 'font-bold text-[#171412]'
                          : 'text-[#57534E]'
                    }`}
                  >
                    <span>{r.label}</span>
                    <span
                      className={`font-mono-num ${
                        r.highlight ? 'text-[#C94407] text-[15px]' : 'text-[#171412]'
                      }`}
                    >
                      Rp {r.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 15 Industries Grid */}
      <section id="cakupan" className="py-20 sm:py-24 bg-[#FFFDFB] border-t border-[#171412]/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#D94E0F]">
              Untuk Berbagai Jenis Usaha
            </span>
            <h2 className="mt-2.5 text-[32px] sm:text-[42px] font-extrabold tracking-[-0.025em] text-[#171412]">
              Berbagai <span className="text-brand-gradient">Industri Usaha.</span>
            </h2>
            <p className="mt-3 text-[15.5px] text-[#57534E]">
              Bagan akun bawaan siap pakai dan fleksibel disesuaikan untuk karakter operasional setiap
              sektor bisnis di Indonesia.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
            {INDUSTRIES.map((ind) => {
              const Icon = ICON_MAP[ind.icon] ?? Briefcase;
              return (
                <div
                  key={ind.name}
                  className="group rounded-2xl bg-white border border-[#171412]/[0.08] p-4 hover:border-[#F26B1D]/40 hover:bg-[#FFF9F4] transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FFF3E8] text-[#D94E0F] flex items-center justify-center group-hover:bg-brand-gradient group-hover:text-white transition-all">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="mt-3 text-[15px] font-bold text-[#171412]">{ind.name}</h3>
                  <p className="mt-0.5 text-[12.5px] text-[#78716C]">{ind.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
