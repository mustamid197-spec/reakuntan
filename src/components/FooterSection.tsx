import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Check, Download, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { LOGIN_URL, WHATSAPP_URL } from '../data/akuntanData';

const CHECKLIST_TEXT = `CHECKLIST TUTUP BUKU BULANAN — akuntan.app
=============================================

[ ] 1. Pastikan seluruh transaksi Kas & Bank sudah diinput dan direkonsiliasi dengan rekening koran.
[ ] 2. Periksa daftar faktur penjualan & piutang usaha yang lewat jatuh tempo.
[ ] 3. Tinjau tagihan pemasok (Utang Usaha) dan pastikan nomor faktur pajak tercatat rapi.
[ ] 4. Jalankan jadwal otomatis bulanan (sewa dibayar di muka, angsuran, dan penyusutan aset tetap).
[ ] 5. Periksa mutasi Persediaan & Harga Pokok Penjualan (HPP).
[ ] 6. Verifikasi pengakuan Payroll dan utang pajak terkait (PPh 21, PPh 23, PPh Final, PPN).
[ ] 7. Tinjau Neraca Saldo, Laba Rugi, dan Posisi Keuangan (PSAK).
[ ] 8. Kunci periode akuntansi di Pengaturan agar angka tidak berubah setelah diperiksa.

Catatan: Checklist umum dalam format teks. Tak ada data yang dikirim.
https://akuntan.app/
`;

export const FooterSection: React.FC = () => {
  const [downloaded, setDownloaded] = useState(false);
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFab(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleDownloadChecklist = () => {
    const blob = new Blob([CHECKLIST_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'checklist-tutup-buku-bulanan-akuntan-app.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <>
      {/* Bottom CTA Banner */}
      <section className="py-12 sm:py-16 bg-[#FFFDFB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden dark-mesh text-white p-8 sm:p-14 text-center shadow-[0_24px_60px_-20px_rgba(23,20,18,0.4)]">
            <div className="relative max-w-2xl mx-auto">
              <span className="inline-flex items-center rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-[12px] font-semibold text-[#FFA360]">
                Mulai dari pembukuan Anda hari ini
              </span>
              <h2 className="mt-4 text-[32px] sm:text-[46px] font-extrabold tracking-[-0.025em] leading-[1.08]">
                Siap Merapikan <span className="text-brand-gradient-light">Pembukuan?</span>
              </h2>
              <p className="mt-3 text-[16px] text-stone-300">
                Tanyakan apa saja tentang akuntan.app sebelum memulai.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-[15px] font-semibold text-white bg-brand-gradient bg-brand-gradient-hover shadow-brand transition-all"
                >
                  <span>Hubungi Kami</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={LOGIN_URL}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-[15px] font-semibold text-white bg-white/10 border border-white/15 hover:bg-white/15 transition-colors"
                >
                  Masuk
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <footer className="bg-gradient-to-b from-[#FFFDFB] to-[#F6F1EC] border-t border-[#171412]/[0.08] pt-14 pb-20 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Checklist Download Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-12 border-b border-[#171412]/[0.08]">
            <div>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em] leading-[1.15] text-[#171412]">
                Tutup Buku Lebih Tertib. <br />
                Mulai dari Checklist.
              </h2>

              <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-2xl bg-white border border-[#171412]/10 p-1.5 pl-4 shadow-xs">
                <span className="text-[13.5px] font-medium text-[#57534E] pr-2">
                  Checklist tutup buku bulanan
                </span>
                <button
                  type="button"
                  onClick={handleDownloadChecklist}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-gradient px-4 py-2 text-[13px] font-semibold text-white hover:opacity-95 transition-opacity cursor-pointer"
                >
                  {downloaded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Terunduh</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" />
                      <span>Unduh</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2.5 text-[12px] text-[#78716C]">
                Checklist umum dalam format teks. Tak ada data yang dikirim.
              </p>
            </div>

            <div className="lg:text-right">
              <BrandLogo size={34} />
              <p className="mt-3 text-[14.5px] font-semibold text-[#171412]">
                Pembukuan lebih tertib. <br />
                <span className="text-[#78716C] font-normal">Usaha lebih mudah dipahami.</span>
              </p>
            </div>
          </div>

          {/* Links Row */}
          <div className="py-10 grid grid-cols-2 sm:grid-cols-4 gap-8 text-[14px]">
            <div>
              <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#D94E0F]">
                Jelajahi
              </span>
              <ul className="mt-3 space-y-2 text-[#57534E]">
                <li>
                  <a href="#" className="hover:text-[#171412]">Beranda</a>
                </li>
                <li>
                  <a href="#manfaat" className="hover:text-[#171412]">Manfaat</a>
                </li>
                <li>
                  <a href="#proses" className="hover:text-[#171412]">Alur</a>
                </li>
                <li>
                  <a href="#hasil" className="hover:text-[#171412]">Contoh Laporan</a>
                </li>
                <li>
                  <a href="#cakupan" className="hover:text-[#171412]">Industri</a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-[#171412]">Tanya Jawab</a>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#D94E0F]">
                Akun
              </span>
              <ul className="mt-3 space-y-2 text-[#57534E]">
                <li>
                  <a href={LOGIN_URL} className="hover:text-[#171412]">Masuk</a>
                </li>
                <li>
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-[#171412]">
                    Hubungi Kami
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#D94E0F]">
                Kebijakan
              </span>
              <ul className="mt-3 space-y-2 text-[#57534E]">
                <li>
                  <a href="https://akuntan.app/privasi" className="hover:text-[#171412]">
                    Kebijakan Privasi
                  </a>
                </li>
                <li>
                  <a href="https://akuntan.app/ketentuan" className="hover:text-[#171412]">
                    Syarat &amp; Ketentuan
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-[#171412]/[0.08] flex flex-wrap items-center justify-between gap-4 text-[13px] text-[#78716C]">
            <span>© 2026 akuntan.app · Gambar layar memakai data rekaan.</span>
            <a
              href="#"
              className="inline-flex items-center gap-1.5 font-semibold text-[#171412] hover:text-[#D94E0F] transition-colors"
            >
              <span>Kembali ke Atas</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Action Button (appears after hero scroll) */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hubungi kami di WhatsApp"
        className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-brand-gradient bg-brand-gradient-hover text-white px-4 py-3.5 shadow-brand hover:-translate-y-0.5 transition-all duration-300 ${
          showFab ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-[13.5px] font-semibold">WhatsApp Sales</span>
      </a>
    </>
  );
};
