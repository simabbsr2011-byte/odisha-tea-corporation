import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#about' },
    { label: 'Our Tea', href: '#collection' },
    { label: 'Our Process', href: '#process' },
    { label: 'Our Story', href: '#story' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#09291E]/95 backdrop-blur-md shadow-2xl py-3 border-b border-[#C7A45B]/20'
          : 'bg-gradient-to-b from-black/80 via-black/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Logo Branding */}
        <a href="#hero" className="flex items-center gap-3.5 group">
          <img
            src="images/otc-logo.png"
            alt="Odisha Tea Corporation Official Logo"
            className="w-12 h-12 object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-serif text-lg sm:text-xl font-bold tracking-[0.2em] text-[#F7F1E5] uppercase leading-none">
              Odisha Tea
            </span>
            <span className="font-serif text-xs font-semibold tracking-[0.35em] text-[#C7A45B] uppercase leading-tight mt-0.5">
              Corporation
            </span>
            <span className="text-[9px] tracking-[0.25em] text-[#E9DCC5]/70 uppercase font-sans mt-0.5 hidden sm:block">
              The Healthy Life Style
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#F7F1E5]/80 hover:text-[#C7A45B] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#C7A45B] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button & Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C7A45B] bg-[#C7A45B]/10 hover:bg-[#C7A45B] text-[#F7F1E5] hover:text-[#09291E] text-xs font-sans font-semibold tracking-[0.15em] uppercase transition-all duration-300 hover:shadow-lg hover:shadow-[#C7A45B]/20 active:scale-95"
          >
            <span>For Distributor Enquiry</span>
          </a>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#F7F1E5] hover:text-[#C7A45B] transition-colors"
            aria-label="Toggle navigation menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`h-0.5 w-full bg-current transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`h-0.5 w-full bg-current transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`h-0.5 w-full bg-current transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-[70px] bg-[#09291E]/98 backdrop-blur-xl transition-all duration-500 z-40 flex flex-col justify-between px-8 py-10 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto translate-x-0' : 'opacity-0 pointer-events-none translate-x-full'
        }`}
      >
        <div className="flex flex-col gap-6">
          <div className="text-xs uppercase tracking-[0.3em] text-[#C7A45B] border-b border-[#C7A45B]/20 pb-3">
            Menu Navigation
          </div>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-serif text-2xl text-[#F7F1E5] hover:text-[#C7A45B] transition-colors tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="pt-6 border-t border-[#C7A45B]/20 flex flex-col gap-4">
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full text-center py-3.5 rounded-full bg-[#C7A45B] text-[#09291E] font-sans text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#E5C77A] transition-colors"
          >
            For Distributor Enquiry
          </a>
          <p className="text-center text-[10px] uppercase tracking-[0.25em] text-[#E9DCC5]/60 font-sans">
            The Healthy Life Style
          </p>
        </div>
      </div>
    </header>
  );
};
