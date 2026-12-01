import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { FAQS, PRICING_INCLUDED, WHATSAPP_URL } from '../data/akuntanData';

export const PricingAndFaqSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number>(0);

  return (
    <>
      {/* Pricing Section */}
      <section id="harga" className="py-20 sm:py-26 bg-gradient-to-b from-[#FFF8F2] to-[#FFFDFB] border-t border-[#171412]/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#D94E0F]">
              Harga Transparan
            </span>
            <h2 className="mt-2.5 text-[32px] sm:text-[44px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#171412]">
              Pilih paket yang sesuai dengan{' '}
              <span className="text-brand-gradient">kebutuhan bisnis Anda.</span>
            </h2>
            <p className="mt-3.5 text-[15.5px] text-[#57534E]">
              Fitur aplikasinya sama di semua paket — yang berbeda harganya. Tanyakan rinciannya
              lewat WhatsApp.
            </p>
          </div>

          {/* 3 Pricing Tiers */}
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* Essentials */}
            <div className="rounded-3xl bg-white border border-[#171412]/[0.09] p-7 sm:p-8 shadow-card flex flex-col justify-between">
              <div>
                <h3 className="text-[22px] font-bold text-[#171412]">Essentials</h3>
                <p className="mt-1.5 text-[14px] text-[#57534E]">
                  Untuk usaha kecil hingga menengah.
                </p>

                <div className="mt-6 flex items-center gap-2.5">
                  <span className="text-[14px] line-through text-[#78716C] tabular-nums">
                    Rp399.000
                  </span>
                  <span className="rounded-full bg-[#FFF2E6] border border-[#F26B1D]/25 px-2.5 py-0.5 text-[11.5px] font-bold text-[#D94E0F]">
                    Diskon 10%
                  </span>
                </div>
                <div className="mt-1.5 flex items-baseline gap-1">
                  <span className="text-[36px] font-extrabold tracking-tight text-[#171412] tabular-nums">
                    Rp359.100
                  </span>
                  <span className="text-[14px] text-[#78716C]">/bulan*</span>
                </div>

                <div className="mt-6 pt-5 border-t border-[#171412]/[0.07] flex items-start gap-2.5 text-[14px] text-[#57534E]">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>Semua fitur akuntan.app — lihat daftar di bawah</span>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-[14.5px] font-semibold text-[#171412] bg-[#FAF8F6] border border-[#171412]/12 hover:border-[#F26B1D]/45 hover:bg-[#FFF3E8] transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#F26B1D]" />
                  <span>WhatsApp sales</span>
                </a>
                <a
                  href="#termasuk"
                  className="block text-center text-[13.5px] font-semibold text-[#D94E0F] hover:underline"
                >
                  Pelajari selengkapnya →
                </a>
              </div>
            </div>

            {/* Plus (Highlighted) */}
            <div className="relative rounded-3xl p-[2px] bg-brand-gradient shadow-[0_24px_48px_-16px_rgba(242,107,29,0.38)] flex">
              <div className="w-full rounded-[22px] warm-mesh-card p-7 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[22px] font-bold text-[#171412]">Plus</h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-brand-gradient px-3 py-1 text-[11px] font-bold text-white shadow-xs">
                      <Sparkles className="w-3 h-3" />
                      Paling banyak dipilih
                    </span>
                  </div>
                  <p className="mt-1.5 text-[14px] text-[#57534E]">
                    Untuk usaha yang sedang berkembang.
                  </p>

                  <div className="mt-6 flex items-center gap-2.5">
                    <span className="text-[14px] line-through text-[#78716C] tabular-nums">
                      Rp899.000
                    </span>
                    <span className="rounded-full bg-brand-gradient px-2.5 py-0.5 text-[11.5px] font-bold text-white">
                      Diskon 10%
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-baseline gap-1">
                    <span className="text-[38px] font-extrabold tracking-tight text-brand-gradient tabular-nums">
                      Rp809.100
                    </span>
                    <span className="text-[14px] text-[#78716C]">/bulan*</span>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#F26B1D]/20 flex items-start gap-2.5 text-[14px] text-[#44403C]">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                    <span>Semua fitur akuntan.app — lihat daftar di bawah</span>
                  </div>
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-[14.5px] font-semibold text-white bg-brand-gradient bg-brand-gradient-hover shadow-brand transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp sales</span>
                  </a>
                  <a
                    href="#termasuk"
                    className="block text-center text-[13.5px] font-semibold text-[#D94E0F] hover:underline"
                  >
                    Pelajari selengkapnya →
                  </a>
                </div>
              </div>
            </div>

            {/* Enterprise */}
            <div className="rounded-3xl bg-white border border-[#171412]/[0.09] p-7 sm:p-8 shadow-card flex flex-col justify-between">
              <div>
                <h3 className="text-[22px] font-bold text-[#171412]">Enterprise</h3>
                <p className="mt-1.5 text-[14px] text-[#57534E]">
                  Harga dibicarakan sesuai kebutuhan usaha Anda.
                </p>

                <div className="mt-8">
                  <span className="text-[30px] sm:text-[32px] font-extrabold tracking-tight text-[#171412]">
                    Diskusi dengan kami
                  </span>
                </div>

                <div className="mt-6 pt-5 border-t border-[#171412]/[0.07] flex items-start gap-2.5 text-[14px] text-[#57534E]">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                  <span>Semua fitur akuntan.app — lihat daftar di bawah</span>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-[14.5px] font-semibold text-[#171412] bg-[#FAF8F6] border border-[#171412]/12 hover:border-[#F26B1D]/45 hover:bg-[#FFF3E8] transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-[#F26B1D]" />
                  <span>WhatsApp sales</span>
                </a>
                <a
                  href="#termasuk"
                  className="block text-center text-[13.5px] font-semibold text-[#D94E0F] hover:underline"
                >
                  Pelajari selengkapnya →
                </a>
              </div>
            </div>
          </div>

          {/* All Included Features Box */}
          <div
            id="termasuk"
            className="mt-10 rounded-3xl bg-white border border-[#171412]/[0.08] p-7 sm:p-9 shadow-card"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <h3 className="text-[19px] font-bold text-[#171412]">Termasuk di semua paket</h3>
              <span className="text-[12.5px] text-[#78716C]">*Harga belum termasuk PPN</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3.5 text-[14px] text-[#44403C]">
              {PRICING_INCLUDED.map((feat) => (
                <div key={feat} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-[#FFF2E6] text-[#F26B1D] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 sm:py-24 bg-[#FFFDFB] border-t border-[#171412]/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Sticky Left Intro & WhatsApp Support Card */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div>
                <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#D94E0F]">
                  Sebelum Mulai
                </span>
                <h2 className="mt-2.5 text-[32px] sm:text-[42px] font-extrabold tracking-[-0.025em] leading-[1.1] text-[#171412]">
                  Pertanyaan yang <span className="text-brand-gradient">Sering Diajukan.</span>
                </h2>
                <p className="mt-3 text-[15.5px] text-[#57534E]">
                  Hal yang paling sering ditanyakan tentang isi aplikasi, data, dan cara memulai.
                </p>
              </div>

              <div className="rounded-3xl peach-banner-gradient border border-[#F26B1D]/25 p-6 sm:p-7">
                <div className="w-10 h-10 rounded-2xl bg-brand-gradient text-white flex items-center justify-center shadow-sm">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <h3 className="mt-4 text-[20px] font-bold text-[#171412]">Perlu Dibahas Dulu?</h3>
                <p className="mt-1.5 text-[14.5px] text-[#57534E]">
                  Ceritakan jenis usaha dan cara pembukuan Anda sekarang.
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-semibold text-white bg-brand-gradient shadow-brand hover:opacity-95 transition-opacity"
                >
                  <span>Hubungi Kami</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Accordion */}
            <div className="lg:col-span-7 space-y-3">
              {FAQS.map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? 'bg-white border-[#F26B1D]/35 shadow-card'
                        : 'bg-[#FAF8F6] border-[#171412]/[0.07] hover:bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                      className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <span className="text-[15.5px] font-bold text-[#171412]">{item.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#F26B1D] transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-[14.5px] leading-relaxed text-[#57534E]">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
