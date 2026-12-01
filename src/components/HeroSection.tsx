import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Building2,
  CheckCircle2,
  ChevronRight,
  FileText,
  FolderOpen,
  Home,
  Layers,
  Lock,
  Plus,
  Search,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { WHATSAPP_URL } from '../data/akuntanData';

type PreviewTab = 'beranda' | 'pembukuan' | 'laporan';
type EntityKey = 'maju' | 'sinar';

const ENTITY_DATA: Record<
  EntityKey,
  {
    name: string;
    initial: string;
    kas: string;
    kasDelta: string;
    piutang: string;
    piutangSub: string;
    utang: string;
    utangSub: string;
    laba: string;
    labaMargin: string;
    totalAset: string;
    cashflow: { m: string; inVal: number; outVal: number }[];
  }
> = {
  maju: {
    name: 'PT Maju Bersama',
    initial: 'M',
    kas: 'Rp 184.250.000',
    kasDelta: '+4,2% vs 31 Jul',
    piutang: 'Rp 42.600.000',
    piutangSub: '3 lewat tempo',
    utang: 'Rp 18.900.000',
    utangSub: '4 tagihan · terdekat 12 Agu',
    laba: 'Rp 23.480.000',
    labaMargin: 'margin 18,6% · +1,9 pp',
    totalAset: '1.507.294.000',
    cashflow: [
      { m: 'Mar', inVal: 58, outVal: 36 },
      { m: 'Apr', inVal: 72, outVal: 44 },
      { m: 'Mei', inVal: 64, outVal: 48 },
      { m: 'Jun', inVal: 86, outVal: 52 },
      { m: 'Jul', inVal: 78, outVal: 46 },
      { m: 'Agu', inVal: 96, outVal: 55 },
    ],
  },
  sinar: {
    name: 'CV Sinar Niaga',
    initial: 'S',
    kas: 'Rp 96.420.000',
    kasDelta: '+6,8% vs 31 Jul',
    piutang: 'Rp 21.300.000',
    piutangSub: '1 lewat tempo',
    utang: 'Rp 9.450.000',
    utangSub: '2 tagihan · terdekat 18 Agu',
    laba: 'Rp 14.910.000',
    labaMargin: 'margin 21,4% · +2,3 pp',
    totalAset: '842.150.000',
    cashflow: [
      { m: 'Mar', inVal: 46, outVal: 28 },
      { m: 'Apr', inVal: 55, outVal: 33 },
      { m: 'Mei', inVal: 69, outVal: 40 },
      { m: 'Jun', inVal: 74, outVal: 41 },
      { m: 'Jul', inVal: 82, outVal: 44 },
      { m: 'Agu', inVal: 92, outVal: 47 },
    ],
  },
};

export const HeroSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('beranda');
  const [entityKey, setEntityKey] = useState<EntityKey>('maju');
  const entity = ENTITY_DATA[entityKey];

  return (
    <section className="relative overflow-hidden hero-mesh pt-28 pb-16 sm:pt-34 sm:pb-24">
      {/* Subtle architectural background grid */}
      <div className="pointer-events-none absolute inset-0 bg-subtle-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Announcement Badge */}
        <div className="flex justify-center">
          <a
            href="#hasil"
            className="group inline-flex items-center gap-2.5 rounded-full bg-white/90 backdrop-blur-md border border-[#F26B1D]/20 px-3 py-1.5 pr-4 shadow-[0_4px_20px_-6px_rgba(242,107,29,0.22)] hover:border-[#F26B1D]/45 transition-all"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#057A42] to-[#0E9F58] px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-white uppercase">
              Baru
            </span>
            <span className="text-[13px] font-medium text-[#171412]">
              Dukungan Sustainability Report &amp; Lampiran 1 Coretax
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-[#F26B1D] group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

        {/* Hero Copy */}
        <div className="mt-7 text-center max-w-4xl mx-auto">
          <h1 className="text-[36px] sm:text-[52px] lg:text-[64px] font-extrabold tracking-[-0.03em] leading-[1.06] text-[#171412]">
            Satu Aplikasi Pembukuan untuk{' '}
            <span className="text-brand-gradient">Semua Proses Bisnis</span> dari Hulu Ke Hilir
          </h1>
          <p className="mt-5 text-[16.5px] sm:text-[19px] leading-relaxed text-[#57534E] max-w-2xl mx-auto">
            Sayangi waktu Anda untuk fokus pada urusan strategis — digitalisasi proses bisnis
            sekarang dengan delapan buku terintegrasi yang langsung menjadi laporan PSAK.
          </p>

          {/* Dual CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-[15px] font-semibold text-white bg-brand-gradient bg-brand-gradient-hover shadow-brand transition-all hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <span>Hubungi Kami</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#buku"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-[15px] font-semibold text-[#171412] bg-white/90 border border-[#171412]/12 shadow-xs hover:border-[#F26B1D]/40 hover:bg-[#FFF5ED]/70 transition-all"
            >
              <span>Lihat Aplikasinya</span>
              <ArrowUpRight className="w-4 h-4 text-[#F26B1D]" />
            </a>
          </div>

          {/* Micro Trust Pills */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] font-medium text-[#78716C]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#F26B1D]" />
              Delapan buku, satu buku besar
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#F26B1D]" />
              Web &amp; ponsel sinkron otomatis
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#F26B1D]" />
              Aplikasi dibuat untuk kenyamanan
            </span>
          </div>
        </div>

        {/* Flagship Interactive App Frame */}
        <div className="mt-12 sm:mt-14 relative">
          {/* Ambient Glow Behind Browser Frame */}
          <div className="pointer-events-none absolute -inset-x-6 -top-6 h-48 rounded-full bg-gradient-to-r from-[#F26B1D]/20 via-[#FF9647]/20 to-[#F26B1D]/15 blur-3xl opacity-80" />

          <div className="relative rounded-2xl sm:rounded-3xl bg-white shadow-app-frame overflow-hidden border border-[#F26B1D]/18">
            {/* Browser Top Chrome */}
            <div className="bg-gradient-to-r from-[#FFF8F2] via-[#FAF8F6] to-[#FFF2E7] border-b border-[#171412]/[0.08] px-4 py-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>

              <div className="flex-1 max-w-md mx-auto flex items-center justify-center gap-2 rounded-lg bg-white/95 border border-[#171412]/[0.08] px-3 py-1 text-[12px] text-[#57534E] shadow-2xs">
                <Lock className="w-3 h-3 text-[#057A42]" />
                <span className="font-mono-num">
                  akuntan.app/{activeTab === 'beranda' ? 'beranda' : activeTab === 'pembukuan' ? 'buku-besar' : 'laporan-psak'}
                </span>
              </div>

              <div className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#F26B1D]/20 px-2.5 py-1 text-[11.5px] font-semibold text-[#C94407]">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Pratinjau Interaktif
              </div>
            </div>

            {/* Inside App Layout */}
            <div className="flex flex-col lg:flex-row min-h-[520px] bg-gradient-to-br from-[#FFFDFB] via-[#FFF9F4] to-[#FFF2E6]/70">
              {/* App Sidebar */}
              <aside className="hidden lg:flex lg:w-[236px] shrink-0 flex-col justify-between bg-gradient-to-b from-white via-white to-[#FFF8F2] border-r border-[#171412]/[0.07] p-4">
                <div>
                  <div className="px-1 pb-4">
                    <BrandLogo size={22} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('pembukuan')}
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-gradient bg-brand-gradient-hover px-3 py-2.5 text-[13px] font-semibold text-white shadow-brand transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4 shrink-0" />
                    <span>Transaksi baru</span>
                  </button>

                  <div className="mt-5 space-y-1 text-[13px]">
                    {[
                      { id: 'beranda', label: 'Beranda', icon: Home, tab: 'beranda' as PreviewTab },
                      { id: 'pembukuan', label: 'Pembukuan', icon: BookOpen, tab: 'pembukuan' as PreviewTab },
                      { id: 'laporan', label: 'Laporan Keuangan', icon: FileText, tab: 'laporan' as PreviewTab },
                    ].map((nav) => {
                      const Icon = nav.icon;
                      const isActive = activeTab === nav.tab;
                      return (
                        <button
                          key={nav.id}
                          type="button"
                          onClick={() => setActiveTab(nav.tab)}
                          className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-left font-medium whitespace-nowrap transition-all cursor-pointer ${
                            isActive
                              ? 'bg-gradient-to-r from-[#FFEDE0] via-[#FFF4EC] to-[#FFFDFB] text-[#C94407] font-semibold border border-[#F26B1D]/25 shadow-2xs'
                              : 'text-[#57534E] hover:bg-[#FFF5ED]/70 hover:text-[#171412]'
                          }`}
                        >
                          <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#F26B1D]' : 'text-[#78716C]'}`} />
                          <span className="truncate">{nav.label}</span>
                        </button>
                      );
                    })}

                    <div className="pt-2.5 mt-2.5 border-t border-[#171412]/[0.06] space-y-0.5 text-[#78716C]">
                      {[
                        { label: 'Kontak', icon: Users },
                        { label: 'Item & Layanan', icon: Layers },
                        { label: 'Laporan Keberlanjutan', icon: Sparkles },
                        { label: 'Pajak', icon: BarChart3 },
                        { label: 'Pusat Dokumen', icon: FolderOpen },
                      ].map((item) => {
                        const Icon = item.icon;
                        return (
                          <div
                            key={item.label}
                            className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-[12.5px] whitespace-nowrap"
                          >
                            <Icon className="w-3.5 h-3.5 text-[#A8A29E] shrink-0" />
                            <span className="truncate">{item.label}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* User Footer */}
                <div className="pt-3 border-t border-[#171412]/[0.07] flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-brand-gradient text-white text-[11px] font-bold flex items-center justify-center shrink-0 shadow-xs">
                    DL
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-semibold text-[#171412] truncate">Dewi Lestari</p>
                    <p className="text-[11px] text-[#78716C]">Pemilik usaha</p>
                  </div>
                </div>
              </aside>

              {/* Main App Canvas */}
              <div className="flex-1 min-w-0 flex flex-col">
                {/* App Top Bar */}
                <div className="bg-white/80 border-b border-[#171412]/[0.07] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {/* Mobile / Quick Tab Switcher */}
                    <div className="inline-flex rounded-xl bg-[#F5F1ED] p-1 border border-[#171412]/[0.05]">
                      {(
                        [
                          { id: 'beranda', label: 'Beranda' },
                          { id: 'pembukuan', label: '8 Buku & Jurnal' },
                          { id: 'laporan', label: 'Laporan PSAK' },
                        ] as { id: PreviewTab; label: string }[]
                      ).map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveTab(t.id)}
                          className={`px-3 py-1 rounded-lg text-[12px] font-semibold transition-all cursor-pointer ${
                            activeTab === t.id
                              ? 'bg-white text-[#171412] shadow-xs'
                              : 'text-[#78716C] hover:text-[#171412]'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="hidden sm:flex items-center gap-1.5 rounded-xl bg-[#FAF8F6] border border-[#171412]/[0.08] px-3 py-1.5 text-[12px] text-[#78716C]">
                      <Search className="w-3.5 h-3.5" />
                      <span>Cari akun atau faktur...</span>
                    </div>
                    <div className="hidden md:flex items-center gap-1.5 rounded-xl bg-[#FFF4EC] border border-[#F26B1D]/25 px-3 py-1.5 text-[12px] font-semibold text-[#C94407]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Asisten AI</span>
                    </div>

                    {/* Interactive Entity Switcher */}
                    <button
                      type="button"
                      onClick={() => setEntityKey((k) => (k === 'maju' ? 'sinar' : 'maju'))}
                      title="Klik untuk ganti entitas usaha"
                      className="inline-flex items-center gap-2 rounded-xl bg-white border border-[#171412]/12 hover:border-[#F26B1D]/50 px-2.5 py-1.5 text-[12px] font-semibold text-[#171412] transition-colors cursor-pointer"
                    >
                      <span className="w-5 h-5 rounded-md bg-brand-gradient text-white text-[10px] font-bold flex items-center justify-center">
                        {entity.initial}
                      </span>
                      <span>{entity.name}</span>
                      <Building2 className="w-3.5 h-3.5 text-[#F26B1D]" />
                    </button>
                  </div>
                </div>

                {/* Tab Content */}
                <div className="p-4 sm:p-6 space-y-5 flex-1">
                  {activeTab === 'beranda' && (
                    <>
                      {/* Header Row */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <h2 className="text-[20px] sm:text-[22px] font-bold text-[#171412] tracking-tight">
                            Beranda · {entity.name}
                          </h2>
                          <p className="text-[12.5px] text-[#78716C]">
                            September 2026 · buku belum ditutup · Klik nama PT di kanan atas untuk simulasi ganti entitas
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FFF3E8] border border-[#F26B1D]/25 px-3 py-1.5 text-[12.5px] font-semibold text-[#C94407]">
                          <Wallet className="w-3.5 h-3.5" />
                          + Catat transaksi
                        </span>
                      </div>

                      {/* 4 KPI Cards with cohesive gradient surfaces */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
                        <div className="rounded-2xl bg-gradient-to-br from-white via-[#FFF9F4] to-[#FFEFE2] border border-[#F26B1D]/20 p-4 shadow-xs hover:border-[#F26B1D]/40 transition-colors flex flex-col justify-between">
                          <span className="text-[12px] font-semibold text-[#A93807] flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#F26B1D]" />
                            Kas &amp; bank
                          </span>
                          <p className="mt-2 text-[19px] font-bold text-[#171412] tabular-nums">
                            {entity.kas}
                          </p>
                          <span className="mt-2 inline-flex self-start text-[11px] font-semibold text-emerald-700 bg-emerald-50/90 border border-emerald-200/70 px-2 py-0.5 rounded-full">
                            {entity.kasDelta}
                          </span>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-white via-[#FAFCFF] to-[#EEF4FF] border border-blue-200/70 p-4 shadow-xs hover:border-blue-300 transition-colors flex flex-col justify-between">
                          <span className="text-[12px] font-semibold text-blue-900/80 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-blue-600" />
                            Piutang usaha
                          </span>
                          <p className="mt-2 text-[19px] font-bold text-[#171412] tabular-nums">
                            {entity.piutang}
                          </p>
                          <span className="mt-2 inline-flex self-start text-[11px] font-semibold text-amber-800 bg-amber-50 border border-amber-200/70 px-2 py-0.5 rounded-full">
                            {entity.piutangSub}
                          </span>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-white via-[#FFFBF8] to-[#FFF2E8] border border-[#F26B1D]/15 p-4 shadow-xs hover:border-[#F26B1D]/35 transition-colors flex flex-col justify-between">
                          <span className="text-[12px] font-semibold text-[#78716C] flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#C94407]" />
                            Utang usaha
                          </span>
                          <p className="mt-2 text-[19px] font-bold text-[#171412] tabular-nums">
                            {entity.utang}
                          </p>
                          <span className="mt-2 text-[11px] font-medium text-[#78716C]">
                            {entity.utangSub}
                          </span>
                        </div>

                        <div className="rounded-2xl bg-gradient-to-br from-[#F26B1D] via-[#FF883A] to-[#D94E0F] p-4 shadow-brand text-white flex flex-col justify-between">
                          <span className="text-[12px] font-semibold text-orange-50 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-white" />
                            Laba berjalan
                          </span>
                          <p className="mt-2 text-[19px] font-bold text-white tabular-nums">
                            {entity.laba}
                          </p>
                          <span className="mt-2 inline-flex self-start text-[11px] font-semibold text-white bg-white/20 backdrop-blur-xs px-2 py-0.5 rounded-full">
                            {entity.labaMargin}
                          </span>
                        </div>
                      </div>

                      {/* Middle Grid: Action Needed + Cashflow Gradient Chart */}
                      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
                        <div className="xl:col-span-6 rounded-2xl bg-gradient-to-b from-white to-[#FFF9F4] border border-[#171412]/[0.08] p-4 shadow-2xs">
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="text-[14px] font-bold text-[#171412]">Perlu tindakan</h3>
                            <span className="rounded-full bg-gradient-to-r from-[#FFE8D6] to-[#FFF4EC] border border-[#F26B1D]/20 text-[#C94407] px-2.5 py-0.5 text-[11px] font-semibold">
                              5 item
                            </span>
                          </div>
                          <div className="space-y-2 text-[12.5px]">
                            {[
                              {
                                title: '7 transaksi hasil AI menunggu persetujuan',
                                sub: 'Belum masuk buku besar · Rp 31.200.000',
                                tone: 'border-l-[#F26B1D]',
                              },
                              {
                                title: 'Rekonsiliasi BCA 1234: 12 baris belum cocok',
                                sub: 'Selisih Rp 2.480.000 · terakhir dicocokkan 28 Jul',
                                tone: 'border-l-amber-500',
                              },
                              {
                                title: '3 faktur penjualan lewat jatuh tempo',
                                sub: 'Rp 11.750.000 · umur rata-rata 27 hari',
                                tone: 'border-l-rose-500',
                              },
                            ].map((item) => (
                              <div
                                key={item.title}
                                className={`rounded-xl bg-white/90 border border-[#171412]/[0.06] border-l-4 ${item.tone} px-3 py-2 shadow-2xs`}
                              >
                                <p className="font-semibold text-[#171412]">{item.title}</p>
                                <p className="text-[11.5px] text-[#78716C]">{item.sub}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Arus Kas Gradient Chart */}
                        <div className="xl:col-span-6 rounded-2xl bg-gradient-to-b from-white to-[#FFF7EF] border border-[#F26B1D]/15 p-4 flex flex-col justify-between shadow-2xs">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-[14px] font-bold text-[#171412]">Arus kas 6 bulan</h3>
                              <p className="text-[11.5px] text-[#78716C]">Pola kas masuk &amp; keluar usaha</p>
                            </div>
                            <div className="flex items-center gap-3 text-[11.5px] font-medium">
                              <span className="inline-flex items-center gap-1.5 text-[#171412]">
                                <span className="w-2.5 h-2.5 rounded-sm bg-brand-gradient" />
                                Masuk
                              </span>
                              <span className="inline-flex items-center gap-1.5 text-[#78716C]">
                                <span className="w-2.5 h-2.5 rounded-sm bg-[#E7E0DA]" />
                                Keluar
                              </span>
                            </div>
                          </div>

                          <div className="mt-4 h-36 flex items-end justify-between gap-3 px-2 pt-2">
                            {entity.cashflow.map((bar, idx) => (
                              <div key={bar.m} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                                <div className="w-full flex items-end justify-center gap-1.5 h-28">
                                  <div
                                    style={{ height: `${bar.inVal}%` }}
                                    className={`w-3.5 sm:w-4 rounded-t-lg transition-all duration-500 ${
                                      idx === entity.cashflow.length - 1
                                        ? 'bg-gradient-to-t from-[#D94E0F] via-[#F26B1D] to-[#FFA764] shadow-[0_8px_18px_-4px_rgba(242,107,29,0.55)]'
                                        : 'bg-gradient-to-t from-[#F26B1D]/80 via-[#FF8E3C]/85 to-[#FFC491]'
                                    }`}
                                  />
                                  <div
                                    style={{ height: `${bar.outVal}%` }}
                                    className="w-3.5 sm:w-4 rounded-t-lg bg-gradient-to-t from-[#E5DDD5] to-[#F2ECE6] transition-all duration-500"
                                  />
                                </div>
                                <span className="text-[11px] font-medium text-[#78716C]">{bar.m}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Bottom Row: Recent Transactions */}
                      <div className="rounded-2xl bg-gradient-to-r from-white via-[#FFFBF7] to-[#FFF4EC] border border-[#171412]/[0.08] p-4 shadow-2xs">
                        <div className="flex items-center justify-between mb-2.5">
                          <h3 className="text-[14px] font-bold text-[#171412]">Transaksi terakhir</h3>
                          <span className="text-[12px] font-semibold text-[#D94E0F]">Total aset Rp {entity.totalAset}</span>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[12px]">
                          {[
                            { tgl: '04 Agu', code: 'BKM-2608-041', desc: 'Pelunasan INV-0392', amt: '+ Rp 8.400.000', pos: true },
                            { tgl: '04 Agu', code: 'FPJ-2608-018', desc: 'Penjualan 120 sak semen', amt: '+ Rp 14.760.000', pos: true },
                            { tgl: '03 Agu', code: 'FPB-2608-009', desc: 'Stok semen 500 sak', amt: '− Rp 41.670.000', pos: false },
                          ].map((tx) => (
                            <div
                              key={tx.code}
                              className="rounded-xl bg-white/90 border border-[#171412]/[0.06] px-3 py-2.5 flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <p className="font-mono-num text-[10.5px] text-[#78716C]">
                                  {tx.tgl} · {tx.code}
                                </p>
                                <p className="font-semibold text-[#171412] truncate">{tx.desc}</p>
                              </div>
                              <span
                                className={`font-mono-num text-[11.5px] font-bold shrink-0 ${
                                  tx.pos ? 'text-emerald-700' : 'text-[#171412]'
                                }`}
                              >
                                {tx.amt}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {activeTab === 'pembukuan' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-[19px] font-bold text-[#171412]">Delapan Buku dalam Satu Buku Besar</h3>
                          <p className="text-[12.5px] text-[#78716C]">
                            Setiap formulir otomatis menyusun jurnal debit-kredit seimbang ke Buku Besar.
                          </p>
                        </div>
                        <span className="rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 text-[12px] font-semibold">
                          Debit = Kredit Terverifikasi
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        {[
                          { c: 'KB', n: 'Kas & Bank', v: 'Rp 184,2 jt' },
                          { c: 'PJ', n: 'Penjualan', v: '48 invoice' },
                          { c: 'PB', n: 'Pembelian', v: '19 tagihan' },
                          { c: 'BY', n: 'Biaya', v: 'Rp 14,8 jt' },
                          { c: 'PS', n: 'Persediaan', v: '312,5 jt' },
                          { c: 'PY', n: 'Payroll', v: '18 staf' },
                          { c: 'AT', n: 'Aset Tetap', v: 'Rp 1,28 M' },
                          { c: 'JM', n: 'Jurnal Mandiri', v: '12 jurnal' },
                        ].map((b) => (
                          <div
                            key={b.c}
                            className="rounded-xl bg-white border border-[#171412]/[0.08] p-3 flex items-center gap-3"
                          >
                            <span className="w-9 h-9 rounded-lg bg-brand-gradient text-white font-mono-num text-[12px] font-bold flex items-center justify-center shrink-0">
                              {b.c}
                            </span>
                            <div className="min-w-0">
                              <p className="text-[13px] font-bold text-[#171412] truncate">{b.n}</p>
                              <p className="text-[11.5px] text-[#78716C] tabular-nums">{b.v}</p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="rounded-2xl bg-white border border-[#171412]/[0.08] overflow-hidden">
                        <div className="px-4 py-2.5 bg-[#FAF8F6] border-b border-[#171412]/[0.06] flex items-center justify-between text-[12px] font-semibold text-[#57534E]">
                          <span>Jurnal Otomatis · FPJ-2608-018</span>
                          <span className="font-mono-num text-[#F26B1D]">Otomatis dari Formulir Penjualan</span>
                        </div>
                        <div className="p-4 space-y-2 text-[13px]">
                          <div className="grid grid-cols-12 font-semibold text-[#78716C] text-[11.5px] uppercase tracking-wider pb-1 border-b border-[#171412]/[0.06]">
                            <span className="col-span-6">Akun Buku Besar</span>
                            <span className="col-span-3 text-right">Debit</span>
                            <span className="col-span-3 text-right">Kredit</span>
                          </div>
                          <div className="grid grid-cols-12 items-center py-1">
                            <span className="col-span-6 font-medium text-[#171412]">1-1200 Piutang Usaha</span>
                            <span className="col-span-3 text-right font-mono-num text-[#171412]">14.760.000</span>
                            <span className="col-span-3 text-right font-mono-num text-[#A8A29E]">—</span>
                          </div>
                          <div className="grid grid-cols-12 items-center py-1">
                            <span className="col-span-6 font-medium text-[#171412]">4-1000 Pendapatan Penjualan</span>
                            <span className="col-span-3 text-right font-mono-num text-[#A8A29E]">—</span>
                            <span className="col-span-3 text-right font-mono-num text-[#171412]">13.297.297</span>
                          </div>
                          <div className="grid grid-cols-12 items-center py-1">
                            <span className="col-span-6 font-medium text-[#171412]">2-1310 PPN Keluaran</span>
                            <span className="col-span-3 text-right font-mono-num text-[#A8A29E]">—</span>
                            <span className="col-span-3 text-right font-mono-num text-[#171412]">1.462.703</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'laporan' && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h3 className="text-[19px] font-bold text-[#171412]">Posisi Keuangan · {entity.name}</h3>
                          <p className="text-[12.5px] text-[#78716C]">
                            Disusun otomatis bersusunan PSAK langsung dari jurnal yang sama.
                          </p>
                        </div>
                        <span className="rounded-full bg-[#FFF3E8] text-[#C94407] border border-[#F26B1D]/20 px-3 py-1 text-[12px] font-semibold">
                          Siap Cetak / PDF
                        </span>
                      </div>

                      <div className="rounded-2xl bg-gradient-to-b from-white to-[#FFFBF7] border border-[#F26B1D]/15 overflow-hidden shadow-xs">
                        <div className="grid grid-cols-12 px-4 py-2.5 bg-gradient-to-r from-[#FFF5ED] via-[#FAF8F6] to-[#FFF5ED] border-b border-[#171412]/[0.06] text-[11.5px] font-semibold uppercase tracking-wider text-[#78716C]">
                          <span className="col-span-3">Kode</span>
                          <span className="col-span-5">Nama Akun</span>
                          <span className="col-span-4 text-right">Saldo (Rp)</span>
                        </div>
                        <div className="divide-y divide-[#171412]/[0.05] text-[13px]">
                          <div className="px-4 py-1.5 bg-[#FAF8F6]/70 text-[11px] font-bold uppercase tracking-wider text-[#D94E0F]">
                            Aset
                          </div>
                          {[
                            ['1-1100', 'Kas & Bank', '248.750.000'],
                            ['1-1200', 'Piutang Usaha', '42.600.000'],
                            ['1-1400', 'Persediaan', '312.584.000'],
                            ['1-1500', 'Sewa Dibayar di Muka', '5.000.000'],
                            ['1-6100', 'Harga Perolehan Aset', '1.284.500.000'],
                            ['1-6200', 'Akumulasi Penyusutan', '(386.140.000)'],
                          ].map(([code, name, bal]) => (
                            <div key={code} className="grid grid-cols-12 px-4 py-2 items-center hover:bg-[#FFF5ED]/60 transition-colors">
                              <span className="col-span-3 font-mono-num text-[12px] text-[#78716C]">{code}</span>
                              <span className="col-span-5 font-medium text-[#171412]">{name}</span>
                              <span className="col-span-4 text-right font-mono-num font-semibold text-[#171412]">
                                {bal}
                              </span>
                            </div>
                          ))}
                          <div className="grid grid-cols-12 px-4 py-2.5 bg-gradient-to-r from-[#FFEAD8] via-[#FFF4EC] to-[#FFFDFB] font-bold text-[#171412]">
                            <span className="col-span-8">Total Aset</span>
                            <span className="col-span-4 text-right font-mono-num text-[#C94407]">
                              Rp {entity.totalAset}
                            </span>
                          </div>
                          <div className="px-4 py-1.5 bg-[#FAF8F6]/70 text-[11px] font-bold uppercase tracking-wider text-[#57534E]">
                            Liabilitas
                          </div>
                          {[
                            ['2-1100', 'Utang Usaha', '18.900.000'],
                            ['2-1400', 'Utang Gaji', '68.420.000'],
                          ].map(([code, name, bal]) => (
                            <div key={code} className="grid grid-cols-12 px-4 py-2 items-center hover:bg-[#FFF5ED]/60 transition-colors">
                              <span className="col-span-3 font-mono-num text-[12px] text-[#78716C]">{code}</span>
                              <span className="col-span-5 font-medium text-[#171412]">{name}</span>
                              <span className="col-span-4 text-right font-mono-num font-semibold text-[#171412]">
                                {bal}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
