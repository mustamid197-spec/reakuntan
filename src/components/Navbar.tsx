import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { LOGIN_URL, WHATSAPP_URL } from '../data/akuntanData';

const NAV_LINKS = [
  { label: 'Manfaat', href: '#manfaat' },
  { label: 'Perbandingan', href: '#perbandingan' },
  { label: '8 Buku', href: '#buku' },
  { label: 'Laporan', href: '#hasil' },
  { label: 'Harga', href: '#harga' },
  { label: 'FAQ', href: '#faq' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFDFB]/85 backdrop-blur-xl border-b border-[#171412]/[0.08] shadow-[0_6px_24px_-12px_rgba(23,20,18,0.12)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
        <a href="#" aria-label="akuntan.app beranda" className="shrink-0">
          <BrandLogo size={29} />
        </a>

        <nav className="hidden lg:flex items-center gap-1 rounded-full bg-white/75 backdrop-blur-md border border-[#171412]/[0.07] px-2 py-1 shadow-xs">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3.5 py-1.5 rounded-full text-[13.5px] font-medium text-[#57534E] hover:text-[#171412] hover:bg-[#FFF3E8]/80 transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={LOGIN_URL}
            className="hidden sm:inline-flex items-center px-3.5 py-2 rounded-xl text-[14px] font-semibold text-[#171412] hover:bg-[#171412]/[0.05] transition-colors"
          >
            Masuk
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-xl text-[12.5px] sm:text-[13.5px] font-semibold text-white whitespace-nowrap bg-brand-gradient bg-brand-gradient-hover shadow-brand transition-all active:scale-[0.98]"
          >
            <span>Hubungi Kami</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#171412]/10 bg-white/80 text-[#171412] hover:bg-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFDFB]/95 backdrop-blur-xl border-b border-[#171412]/10 px-4 pb-5 pt-2 shadow-lg">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-xl text-[15px] font-medium text-[#171412] hover:bg-[#FFF3E8]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={LOGIN_URL}
              onClick={() => setMobileOpen(false)}
              className="mt-2 px-3 py-2.5 rounded-xl text-[15px] font-semibold text-[#171412] border border-[#171412]/10 text-center hover:bg-[#171412]/[0.03]"
            >
              Masuk ke Akun
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
