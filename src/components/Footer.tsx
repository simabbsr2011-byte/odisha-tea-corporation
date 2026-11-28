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

            {/* Social Icons */}
            <div className="flex items-center gap-4 text-[#C7A45B]">
              <a href="#hero" className="w-9 h-9 rounded-full bg-[#123B2A] border border-[#C7A45B]/30 flex items-center justify-center hover:bg-[#C7A45B] hover:text-[#09291E] transition-colors" title="Instagram">
                📷
              </a>
              <a href="#hero" className="w-9 h-9 rounded-full bg-[#123B2A] border border-[#C7A45B]/30 flex items-center justify-center hover:bg-[#C7A45B] hover:text-[#09291E] transition-colors" title="Facebook">
                📘
              </a>
              <a href="#hero" className="w-9 h-9 rounded-full bg-[#123B2A] border border-[#C7A45B]/30 flex items-center justify-center hover:bg-[#C7A45B] hover:text-[#09291E] transition-colors" title="WhatsApp">
                💬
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
