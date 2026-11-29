import React, { useState } from 'react';

export const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <footer className="bg-[#09291E] text-[#F7F1E5] pt-20 pb-12 border-t border-[#C7A45B]/20 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#C7A45B]/20">
          
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              {/* Logo Badge */}
              <div className="flex items-center gap-4 mb-6">
                <img
                  src="images/otc-logo.png"
                  alt="Odisha Tea Corporation Official Logo"
                  className="w-14 h-14 object-contain drop-shadow-lg"
                />
                <div>
                  <span className="font-serif text-xl font-bold tracking-[0.2em] text-[#F7F1E5] uppercase block leading-none">
                    Odisha Tea
                  </span>
                  <span className="font-serif text-xs font-semibold tracking-[0.35em] text-[#C7A45B] uppercase block mt-0.5">
                    Corporation
                  </span>
                </div>
              </div>

              <p className="font-serif italic text-base text-[#C7A45B] mb-4">
                "The Healthy Life Style"
              </p>

              <p className="font-sans text-xs sm:text-sm text-[#E9DCC5]/70 font-light leading-relaxed max-w-sm mb-6">
                Dedicated to bringing authentic orthodox whole-leaf tea from mist-laden slopes to every tea lover's cup. Celebrating health, tranquility, and natural purity.
              </p>
            </div>

            {/* Social Icons: Facebook, Instagram, YouTube, LinkedIn */}
            <div className="flex items-center gap-3 text-[#E9DCC5]">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#123B2A] border border-[#C7A45B]/30 flex items-center justify-center hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] active:scale-95 transition-all shadow-md group"
                title="Facebook"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#123B2A] border border-[#C7A45B]/30 flex items-center justify-center hover:bg-[#E4405F] hover:text-white hover:border-[#E4405F] active:scale-95 transition-all shadow-md group"
                title="Instagram"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#123B2A] border border-[#C7A45B]/30 flex items-center justify-center hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] active:scale-95 transition-all shadow-md group"
                title="YouTube"
                aria-label="YouTube"
              >
                <svg className="w-4 h-4 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-[#123B2A] border border-[#C7A45B]/30 flex items-center justify-center hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2] active:scale-95 transition-all shadow-md group"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4 fill-current transition-transform group-hover:scale-110" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-sm font-bold text-[#C7A45B] uppercase tracking-[0.2em] mb-6">
              Navigation
            </h4>
            <ul className="space-y-3 font-sans text-xs text-[#E9DCC5]/80 uppercase tracking-widest">
              <li><a href="#hero" className="hover:text-[#C7A45B] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#C7A45B] transition-colors">About Us</a></li>
              <li><a href="#collection" className="hover:text-[#C7A45B] transition-colors">Our Tea</a></li>
              <li><a href="#process" className="hover:text-[#C7A45B] transition-colors">Our Process</a></li>
              <li><a href="#story" className="hover:text-[#C7A45B] transition-colors">Our Story</a></li>
              <li><a href="#contact" className="hover:text-[#C7A45B] transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Product Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-sm font-bold text-[#C7A45B] uppercase tracking-[0.2em] mb-6">
              Collections
            </h4>
            <ul className="space-y-3 font-sans text-xs text-[#E9DCC5]/80 uppercase tracking-widest">
              <li><a href="#collection" className="hover:text-[#C7A45B] transition-colors">Darjeeling Tea</a></li>
              <li><a href="#collection" className="hover:text-[#C7A45B] transition-colors">Himalayan Elixir</a></li>
              <li><a href="#process" className="hover:text-[#C7A45B] transition-colors">Orthodox Leaves</a></li>
              <li><a href="#story" className="hover:text-[#C7A45B] transition-colors">Estate Selection</a></li>
            </ul>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-sm font-bold text-[#C7A45B] uppercase tracking-[0.2em] mb-6">
              Head Office
            </h4>
            <p className="font-sans text-xs text-[#E9DCC5]/80 font-light leading-relaxed mb-4">
              Odisha Tea Corporation<br />
              At-Chatrapur, Dist- Ganjam, Odisha - 761020
            </p>
            <p className="font-sans text-xs text-[#E9DCC5]/80 font-light leading-relaxed mb-6">
              Email: contact@odishateacorporation.com<br />
              Inquiries: Monday – Saturday
            </p>
            <div className="inline-block px-3 py-1.5 rounded-full bg-[#123B2A] border border-[#C7A45B]/30 text-[10px] uppercase font-sans tracking-widest text-[#E5C77A]">
              FSSAI Compliant Operations
            </div>
          </div>

        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-[#E9DCC5]/60 gap-4">
          <p>© {new Date().getFullYear()} Odisha Tea Corporation. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => setLegalModal('privacy')}
              className="hover:text-[#C7A45B] transition-colors"
            >
              Privacy Policy
            </button>
            <span className="text-[#C7A45B]/40">•</span>
            <button
              onClick={() => setLegalModal('terms')}
              className="hover:text-[#C7A45B] transition-colors"
            >
              Terms of Service
            </button>
          </div>
        </div>

      </div>

      {/* Legal Information Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-w-lg w-full bg-[#09291E] border border-[#C7A45B]/40 p-8 rounded-2xl text-[#F7F1E5] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLegalModal(null)}
              className="absolute top-4 right-4 text-white/70 hover:text-white"
            >
              ✕
            </button>
            <h3 className="font-serif text-2xl font-bold text-[#C7A45B] mb-4">
              {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </h3>
            <div className="text-xs text-[#E9DCC5]/80 font-light space-y-3 leading-relaxed max-h-60 overflow-y-auto pr-2">
              <p>
                Odisha Tea Corporation respects your privacy and is dedicated to securing any personal or transactional information shared via our website or direct customer channels.
              </p>
              <p>
                All customer inquiries, contact telephone numbers, and email addresses submitted through our official forms are used strictly for inquiry fulfillment, customer assistance, and order communications. We do not sell, distribute, or share private information with external third parties.
              </p>
              <p>
                For any questions regarding our operational standards or product packaging specifications, please connect directly with our support team.
              </p>
            </div>
            <button
              onClick={() => setLegalModal(null)}
              className="mt-6 w-full py-2.5 rounded-full bg-[#C7A45B] text-[#09291E] font-sans text-xs font-bold uppercase tracking-wider"
            >
              Understood
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
