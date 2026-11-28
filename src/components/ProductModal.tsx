import React from 'react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  React.useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [product]);

  if (!product) return null;

  const handleWhatsAppOrder = () => {
    const text = encodeURIComponent(`Hello Odisha Tea Corporation, I would like to place an order/enquiry for ${product.name} (${product.weight}).`);
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="max-w-3xl w-full bg-[#FAF7F2] rounded-3xl overflow-hidden border border-[#C7A45B]/40 shadow-2xl relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/80 border border-[#C7A45B]/30 flex items-center justify-center text-[#123B2A] hover:bg-[#123B2A] hover:text-[#F7F1E5] transition-colors shadow-md"
          aria-label="Close modal"
        >
          ✕
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          
          {/* Left Column Image */}
          <div className="md:col-span-5 bg-gradient-to-b from-[#F7F1E5] to-[#E9DCC5] p-8 flex items-center justify-center relative min-h-[300px]">
            <span className="absolute top-5 left-5 px-3 py-1 rounded-full bg-[#123B2A] text-[#E5C77A] text-[9px] font-sans font-bold uppercase tracking-widest">
              {product.badge}
            </span>
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[300px] w-auto object-contain drop-shadow-2xl"
            />
          </div>

          {/* Right Column Details */}
          <div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-between text-[#25251F]">
            <div>
              <span className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#C7A45B] font-bold block mb-1">
                {product.subtitle}
              </span>
              <h3 className="font-serif text-3xl font-bold text-[#123B2A] mb-2">
                {product.name}
              </h3>
              <p className="text-xs font-sans text-[#123B2A]/70 mb-4 font-medium">
                Package Format: <strong className="text-[#123B2A]">{product.weight}</strong>
              </p>

              <p className="font-sans text-xs sm:text-sm text-[#25251F]/80 leading-relaxed font-light mb-6">
                {product.description}
              </p>

              {/* Tasting Profile */}
              <div className="mb-6">
                <span className="text-[10px] uppercase tracking-wider text-[#123B2A] font-bold font-sans block mb-2">
                  Cupping & Aroma Notes:
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.tastingNotes.map((note) => (
                    <span
                      key={note}
                      className="px-3 py-1 rounded-full bg-white text-[#123B2A] text-xs font-sans font-medium border border-[#C7A45B]/30 shadow-sm"
                    >
                      {note}
                    </span>
                  ))}
                </div>
              </div>

              {/* Brewing Guidelines Box */}
              <div className="p-4 rounded-xl bg-white border border-[#C7A45B]/20 mb-6 shadow-sm">
                <span className="text-[10px] uppercase tracking-wider text-[#C7A45B] font-bold font-sans block mb-2">
                  Recommended Preparation:
                </span>
                <div className="grid grid-cols-3 gap-2 text-center text-xs font-sans">
                  <div className="p-2 rounded-lg bg-[#FAF7F2]">
                    <span className="text-[10px] text-gray-500 block">Water Temp</span>
                    <strong className="text-[#123B2A]">{product.brewing.temp}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-[#FAF7F2]">
                    <span className="text-[10px] text-gray-500 block">Steep Time</span>
                    <strong className="text-[#123B2A]">{product.brewing.time}</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-[#FAF7F2]">
                    <span className="text-[10px] text-gray-500 block">Portion</span>
                    <strong className="text-[#123B2A]">{product.brewing.amount}</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-[#C7A45B]/20 flex items-center gap-4">
              <button
                onClick={handleWhatsAppOrder}
                className="flex-1 py-3.5 px-6 rounded-full bg-[#123B2A] hover:bg-[#09291E] text-[#F7F1E5] font-sans text-xs font-bold uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#123B2A]/30"
              >
                <span>Enquire On WhatsApp</span>
                <span className="text-[#E5C77A]">→</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
