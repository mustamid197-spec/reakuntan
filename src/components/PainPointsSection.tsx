import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COMPARISON_ROWS, PAIN_POINTS, WHATSAPP_URL } from '../data/akuntanData';

export const PainPointsSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(PAIN_POINTS[0].id);
  const [rentPosted, setRentPosted] = useState(false);

  const current = PAIN_POINTS.find((p) => p.id === selectedId) ?? PAIN_POINTS[0];

  return (
    <>
      {/* Editorial Opening Split */}
      <section className="py-16 sm:py-22 bg-[#FFFDFB] border-t border-[#171412]/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#D94E0F]">
                <span className="w-6 h-[2px] bg-brand-gradient rounded-full" />
                Ringkasan Langsung
              </span>
              <h2 className="mt-3 text-[34px] sm:text-[46px] font-extrabold tracking-[-0.025em] leading-[1.08] text-[#171412]">
                Angka Rapi. <br />
                <span className="text-brand-gradient">Bisnis Terarah.</span>
              </h2>
              <p className="mt-4 text-[16.5px] leading-relaxed text-[#57534E] max-w-xl">
                Dari transaksi harian sampai laporan bulanan, akuntan.app menata pembukuan usaha Anda —
                supaya Anda lebih leluasa mengelola usahanya.
              </p>
              <div className="mt-6">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-[14.5px] font-semibold text-white bg-brand-gradient bg-brand-gradient-hover shadow-brand transition-all"
                >
                  <span>Konsultasi Pembukuan</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Fresh Snapshot Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl warm-mesh-card border border-[#F26B1D]/20 p-5 shadow-card">
                <span className="text-[12px] font-semibold text-[#A93807]">Pendapatan · Nov 2026</span>
                <p className="mt-2 text-[28px] font-extrabold text-[#171412] tabular-nums">Rp 104,4 jt</p>
                <div className="mt-4 pt-3 border-t border-[#F26B1D]/15 flex items-center justify-between text-[12.5px]">
                  <span className="text-[#57534E]">Biaya · Nov 2026</span>
                  <span className="font-bold text-[#171412] tabular-nums">Rp 42,2 jt</span>
                </div>
              </div>

              <div className="rounded-2xl bg-white border border-[#171412]/[0.08] p-5 shadow-card flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-[#78716C]">Umur piutang</span>
                    <span className="text-[11px] font-semibold text-[#F26B1D] bg-[#FFF3E8] px-2 py-0.5 rounded-full">
                      Real-time
                    </span>
                  </div>
                  <p className="mt-2 text-[28px] font-extrabold text-[#171412] tabular-nums">Rp 125 jt</p>
                </div>
                <div className="mt-4 space-y-2">
                  <div className="h-2.5 w-full rounded-full bg-[#F3EFEA] overflow-hidden flex">
                    <div className="h-full bg-brand-gradient w-[70%]" />
                    <div className="h-full bg-amber-400 w-[30%]" />
                  </div>
                  <div className="flex items-center justify-between text-[12px] font-medium">
                    <span className="text-[#57534E]">Lancar: <strong className="text-[#171412]">88,1 jt</strong></span>
                    <span className="text-[#D94E0F]">&gt; 60 hari: <strong>36,4 jt</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Hidden Costs Interactive Comparison Studio */}
      <section id="perbandingan" className="py-18 sm:py-24 bg-gradient-to-b from-[#FFF9F4] via-[#FFFDFB] to-[#FFFDFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#D94E0F]">
              <Clock className="w-3.5 h-3.5" />
              Lima Wujud Ongkos Tersembunyi
            </span>
            <h2 className="mt-3 text-[30px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#171412]">
              Hal <span className="text-brand-gradient">termahal</span> dari pembukuan manual adalah
              waktu, tenaga, pikiran, dan kesempatan yang hilang.
            </h2>
            <p className="mt-4 text-[16px] leading-relaxed text-[#57534E]">
              Ongkos ini tak pernah muncul di laporan mana pun, tetapi dibayar setiap hari. Pilih lima
              skenario berikut untuk melihat perbedaannya dengan akuntan.app.
            </p>
          </div>

          {/* Interactive 5-Step Selector */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Step List */}
            <div className="lg:col-span-4 flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0">
              {PAIN_POINTS.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`shrink-0 lg:w-full text-left rounded-2xl p-4 border transition-all cursor-pointer ${
                      active
                        ? 'bg-white border-[#F26B1D]/45 shadow-[0_10px_28px_-12px_rgba(242,107,29,0.28)]'
                        : 'bg-white/60 border-[#171412]/[0.07] hover:bg-white hover:border-[#171412]/15'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 rounded-xl font-mono-num text-[12px] font-bold flex items-center justify-center shrink-0 transition-colors ${
                          active
                            ? 'bg-brand-gradient text-white'
                            : 'bg-[#F3EFEA] text-[#57534E]'
                        }`}
                      >
                        {item.num}
                      </span>
                      <div className="min-w-0">
                        <p className={`text-[14px] font-bold truncate ${active ? 'text-[#171412]' : 'text-[#57534E]'}`}>
                          {item.shortTitle}
                        </p>
                        <p className="text-[12px] text-[#78716C] truncate">{item.appTitle}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Comparison Card + Mini App Preview */}
            <div className="lg:col-span-8 rounded-3xl bg-white border border-[#171412]/[0.09] shadow-card overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#171412]/[0.08]">
                {/* Manual */}
                <div className="p-6 sm:p-7 bg-[#FAF8F6]">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#171412]/[0.07] px-3 py-1 text-[11.5px] font-bold uppercase tracking-wider text-[#57534E]">
                    <X className="w-3.5 h-3.5 text-rose-600" />
                    Pembukuan manual
                  </span>
                  <h3 className="mt-4 text-[20px] font-bold text-[#171412] leading-snug">
                    {current.manualTitle}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#57534E]">
                    {current.manualDesc}
                  </p>
                  <p className="mt-4 text-[13.5px] font-semibold italic text-[#78716C] border-l-2 border-[#171412]/15 pl-3">
                    {current.manualQuestion}
                  </p>
                </div>

                {/* With akuntan.app */}
                <div className="p-6 sm:p-7 warm-mesh-card">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-gradient px-3 py-1 text-[11.5px] font-bold uppercase tracking-wider text-white">
                    <Check className="w-3.5 h-3.5" />
                    Dengan akuntan.app
                  </span>
                  <h3 className="mt-4 text-[20px] font-bold text-[#171412] leading-snug">
                    {current.appTitle}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#44403C]">
                    {current.appDesc}
                  </p>
                </div>
              </div>

              {/* Dynamic Interactive Proof Widget */}
              <div className="border-t border-[#171412]/[0.08] bg-[#FFFDFB] p-5 sm:p-6">
                {selectedId === 'catat' && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-[13px] font-bold text-[#171412]">
                        Jadwal · Sewa kantor 12 bulan
                      </span>
                      <span className="text-[11.5px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        Berjalan
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#171412]/[0.08] overflow-hidden text-[12.5px]">
                      <div className="grid grid-cols-12 bg-[#FAF8F6] px-3.5 py-2 font-semibold text-[#78716C]">
                        <span className="col-span-1">#</span>
                        <span className="col-span-4">Tanggal</span>
                        <span className="col-span-4 text-right">Jumlah (Rp)</span>
                        <span className="col-span-3 text-right">Status</span>
                      </div>
                      {[
                        { no: 1, date: '1 Jan 2026', amt: '4.500.000,00', posted: true },
                        { no: 2, date: '1 Feb 2026', amt: '4.500.000,00', posted: true },
                        { no: 3, date: '1 Mar 2026', amt: '4.500.000,00', posted: rentPosted, interactive: true },
                      ].map((row) => (
                        <div
                          key={row.no}
                          className="grid grid-cols-12 px-3.5 py-2.5 border-t border-[#171412]/[0.06] items-center"
                        >
                          <span className="col-span-1 font-mono-num text-[#78716C]">{row.no}</span>
                          <span className="col-span-4 font-medium text-[#171412]">{row.date}</span>
                          <span className="col-span-4 text-right font-mono-num text-[#171412]">{row.amt}</span>
                          <span className="col-span-3 text-right">
                            {row.posted ? (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 text-emerald-700 px-2 py-0.5 text-[11px] font-semibold">
                                <CheckCircle2 className="w-3 h-3" /> Terposting
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setRentPosted(true)}
                                className="inline-flex items-center gap-1 rounded-lg bg-brand-gradient px-2.5 py-1 text-[11px] font-semibold text-white cursor-pointer hover:opacity-90"
                              >
                                <Play className="w-2.5 h-2.5" /> Jalankan
                              </button>
                            )}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedId === 'seimbang' && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-[13px] font-bold text-[#171412]">
                        Buku Besar · Bank Operasional
                      </span>
                      <span className="text-[12px] font-semibold text-[#C94407]">
                        Saldo Akhir: Rp 41.750.000,00
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2.5 mb-3 text-[12px]">
                      <div className="rounded-xl bg-[#FAF8F6] p-2.5 border border-[#171412]/[0.06]">
                        <span className="text-[#78716C]">Saldo Awal</span>
                        <p className="font-mono-num font-bold text-[#171412] mt-0.5">38.000.000,00</p>
                      </div>
                      <div className="rounded-xl bg-emerald-50/70 p-2.5 border border-emerald-200/60">
                        <span className="text-emerald-800">Mutasi Debit</span>
                        <p className="font-mono-num font-bold text-emerald-900 mt-0.5">+ 6.500.000,00</p>
                      </div>
                      <div className="rounded-xl bg-[#FFF4EC] p-2.5 border border-[#F26B1D]/20">
                        <span className="text-[#A93807]">Mutasi Kredit</span>
                        <p className="font-mono-num font-bold text-[#171412] mt-0.5">− 2.750.000,00</p>
                      </div>
                    </div>
                    <div className="space-y-1.5 text-[12px]">
                      {[
                        ['4 Mar', 'Pelunasan Pelanggan A', '+ 6.500.000,00', '44.500.000,00'],
                        ['11 Mar', 'Bayar listrik', '− 1.250.000,00', '43.250.000,00'],
                        ['19 Mar', 'Bayar pemasok', '− 1.500.000,00', '41.750.000,00'],
                      ].map(([d, desc, mut, sal]) => (
                        <div
                          key={d}
                          className="flex items-center justify-between rounded-lg bg-[#FAF8F6] px-3 py-1.5"
                        >
                          <span className="text-[#57534E]">
                            <strong className="text-[#171412]">{d}</strong> · {desc}
                          </span>
                          <span className="font-mono-num font-semibold text-[#171412]">
                            {mut} → {sal}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedId === 'pantau' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-bold text-[#171412]">
                        Umur piutang &amp; utang · Total Rp 33,5 jt
                      </span>
                      <span className="text-[11.5px] font-semibold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full">
                        Terlama: Pelanggan B (74 hari)
                      </span>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[12.5px]">
                      {[
                        { label: 'Lancar', val: '18,4 jt', pct: '55%', color: 'bg-emerald-500' },
                        { label: '1–30 hari', val: '9,2 jt', pct: '27%', color: 'bg-[#FF9647]' },
                        { label: '31–60 hari', val: '4,1 jt', pct: '12%', color: 'bg-[#F26B1D]' },
                        { label: '>60 hari', val: '1,8 jt', pct: '6%', color: 'bg-rose-600' },
                      ].map((bucket) => (
                        <div key={bucket.label} className="rounded-xl bg-[#FAF8F6] p-3 border border-[#171412]/[0.06]">
                          <span className="text-[#78716C] text-[11.5px]">{bucket.label}</span>
                          <p className="font-bold text-[#171412] text-[15px] mt-0.5 tabular-nums">{bucket.val}</p>
                          <div className="mt-2 h-1.5 rounded-full bg-[#E7E0DA] overflow-hidden">
                            <div className={`h-full ${bucket.color}`} style={{ width: bucket.pct }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedId === 'pajak' && (
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[13px] font-bold text-[#171412]">Impor Penjualan · Pratinjau Validasi PPN</span>
                      <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                        <AlertTriangle className="w-3 h-3" /> 1 selisih tarif PPN dikoreksi otomatis
                      </span>
                    </div>
                    <div className="rounded-xl border border-[#171412]/[0.08] overflow-hidden text-[12px]">
                      <div className="grid grid-cols-12 bg-[#FAF8F6] px-3 py-2 font-semibold text-[#78716C]">
                        <span className="col-span-3">Invoice</span>
                        <span className="col-span-3 text-right">DPP</span>
                        <span className="col-span-3 text-right">PPN</span>
                        <span className="col-span-3 text-right">Faktur Pajak</span>
                      </div>
                      <div className="grid grid-cols-12 px-3 py-2 border-t border-[#171412]/[0.06]">
                        <span className="col-span-3 font-medium text-[#171412]">INV-0312</span>
                        <span className="col-span-3 text-right font-mono-num">10.000.000</span>
                        <span className="col-span-3 text-right font-mono-num">1.100.000</span>
                        <span className="col-span-3 text-right font-mono-num text-[#78716C]">..0000312</span>
                      </div>
                      <div className="grid grid-cols-12 px-3 py-2 border-t border-[#171412]/[0.06] bg-amber-50/70">
                        <span className="col-span-3 font-semibold text-amber-950">INV-0321</span>
                        <span className="col-span-3 text-right font-mono-num">2.000.000</span>
                        <span className="col-span-3 text-right font-mono-num">
                          <s className="text-[#78716C] mr-1">230.000</s>
                          <strong className="text-amber-900">220.000</strong>
                        </span>
                        <span className="col-span-3 text-right font-mono-num text-amber-900">..0000321</span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedId === 'keputusan' && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12.5px]">
                    <div className="rounded-xl bg-[#FAF8F6] p-3.5 border border-[#171412]/[0.06]">
                      <span className="text-[#78716C]">Kas &amp; bank</span>
                      <p className="font-bold text-[16px] text-[#171412] mt-1 tabular-nums">Rp 41.750.000,00</p>
                      <span className="text-[11px] text-[#78716C]">48 transaksi Maret 2026</span>
                    </div>
                    <div className="rounded-xl bg-[#FAF8F6] p-3.5 border border-[#171412]/[0.06]">
                      <span className="text-[#78716C]">Piutang usaha</span>
                      <p className="font-bold text-[16px] text-[#171412] mt-1 tabular-nums">Rp 33.500.000,00</p>
                      <span className="text-[11px] text-[#78716C]">7 tagihan belum lunas</span>
                    </div>
                    <div className="rounded-xl warm-mesh-card p-3.5 border border-[#F26B1D]/25">
                      <span className="text-[#A93807] font-semibold">Laba berjalan</span>
                      <p className="font-bold text-[16px] text-[#171412] mt-1 tabular-nums">Rp 12.480.000,00</p>
                      <span className="text-[11px] text-[#57534E]">Rp 86,3 jt masuk · Rp 73,82 jt beban</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 12-Row Comparison Matrix */}
          <div className="mt-14 rounded-3xl bg-white border border-[#171412]/[0.09] shadow-card overflow-hidden">
            <div className="px-6 py-5 border-b border-[#171412]/[0.08] flex flex-wrap items-center justify-between gap-3 bg-[#FAF8F6]">
              <div>
                <h3 className="text-[20px] font-bold text-[#171412]">
                  Bandingkan sendiri: pembukuan manual dan akuntan.app
                </h3>
                <p className="text-[13.5px] text-[#78716C]">
                  Dua belas proses inti dari pencatatan harian sampai kunci periode audit.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3E8] border border-[#F26B1D]/25 px-3 py-1 text-[12px] font-semibold text-[#C94407]">
                <ShieldCheck className="w-3.5 h-3.5" />
                Standar Kontrol Pembukuan
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-[#171412]/[0.08] text-[12px] font-bold uppercase tracking-wider text-[#78716C]">
                    <th className="py-3.5 px-6 w-[24%]">Hal</th>
                    <th className="py-3.5 px-6 w-[34%]">Pembukuan manual</th>
                    <th className="py-3.5 px-6 w-[42%] bg-gradient-to-r from-[#FFF5ED] to-[#FFF9F4] text-[#C94407]">
                      akuntan.app
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171412]/[0.06] text-[14px]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.aspect} className="hover:bg-[#FAF8F6]/60 transition-colors">
                      <td className="py-3.5 px-6 font-semibold text-[#171412]">{row.aspect}</td>
                      <td className="py-3.5 px-6 text-[#78716C]">
                        <span className="inline-flex items-start gap-2">
                          <X className="w-4 h-4 text-[#A8A29E] shrink-0 mt-0.5" />
                          <span>{row.manual}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-6 bg-gradient-to-r from-[#FFF8F2]/80 to-[#FFFDFB] text-[#171412] font-medium">
                        <span className="inline-flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#F26B1D] shrink-0 mt-0.5" />
                          <span>{row.app}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
