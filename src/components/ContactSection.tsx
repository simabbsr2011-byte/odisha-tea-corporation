import React, { useState } from 'react';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Retail Purchase Enquiry',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please provide your full name.';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please provide a valid email address.';
    }
    if (!formData.phone.trim()) errs.phone = 'Please provide your contact phone number.';
    if (!formData.message.trim() || formData.message.length < 10) {
      errs.message = 'Please provide a message with at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Simulate client acknowledgement
      setSubmitted(true);
    }
  };

  const handleWhatsAppDirect = () => {
    const text = encodeURIComponent('Hello Odisha Tea Corporation, I would like to enquire about your tea products.');
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#123B2A] text-[#F7F1E5] relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C7A45B]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
            <span className="text-xs uppercase tracking-[0.3em] text-[#C7A45B] font-sans font-bold">
              Get In Touch
            </span>
            <span className="w-8 h-[1px] bg-[#C7A45B]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#F7F1E5] tracking-tight mb-4">
            Let's Talk Tea
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#E9DCC5]/80 font-light">
            We would love to hear from you. For retail purchases, bulk trade inquiries, or teatime conversations.
          </p>
        </div>

        {/* 2-Column Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column — Contact Information & WhatsApp */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-[#F7F1E5] mb-6">
                Corporate Headquarters & Inquiries
              </h3>
              <p className="text-sm text-[#E9DCC5]/80 font-light leading-relaxed mb-8">
                Reach out to our customer care team or connect with our distributors across Odisha and Eastern India.
              </p>

              {/* Info Items */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#09291E] border border-[#C7A45B]/40 flex items-center justify-center text-[#E5C77A] flex-shrink-0">
                    📍
                  </div>
                  <div>
                    <span className="text-[11px] font-sans uppercase tracking-wider text-[#C7A45B] block font-semibold">
                      Registered Address
                    </span>
                    <span className="text-sm text-[#F7F1E5] font-light">
                      Odisha Tea Corporation, At-Chatrapur, Dist- Ganjam, Odisha - 761020
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#09291E] border border-[#C7A45B]/40 flex items-center justify-center text-[#E5C77A] flex-shrink-0">
                    ✉️
                  </div>
                  <div>
                    <span className="text-[11px] font-sans uppercase tracking-wider text-[#C7A45B] block font-semibold">
                      Email Inquiries
                    </span>
                    <a
                      href="mailto:contact@odishateacorporation.com"
                      className="text-sm text-[#F7F1E5] hover:text-[#C7A45B] transition-colors font-light"
                    >
                      contact@odishateacorporation.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#09291E] border border-[#C7A45B]/40 flex items-center justify-center text-[#E5C77A] flex-shrink-0">
                    📞
                  </div>
                  <div>
                    <span className="text-[11px] font-sans uppercase tracking-wider text-[#C7A45B] block font-semibold">
                      Direct Telephony
                    </span>
                    <span className="text-sm text-[#F7F1E5] font-light">
                      +91 (Official Helpline)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout */}
            <div className="p-6 rounded-2xl bg-[#09291E] border border-[#C7A45B]/40 shadow-xl">
              <span className="text-xs font-sans uppercase tracking-[0.2em] text-[#C7A45B] font-bold block mb-2">
                Fastest Response
              </span>
              <p className="text-xs text-[#E9DCC5]/80 font-light mb-4 leading-relaxed">
                Need immediate pricing, sample inquiries, or bulk orders? Connect directly with our representative on WhatsApp.
              </p>
              <button
                onClick={handleWhatsAppDirect}
                className="w-full py-3 px-6 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-sans text-xs font-bold uppercase tracking-[0.15em] transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/30"
              >
                <span>Chat On WhatsApp</span>
                <span>↗</span>
              </button>
            </div>

          </div>

          {/* Right Column — Contact Form */}
          <div className="lg:col-span-7 bg-[#09291E]/80 backdrop-blur-md p-8 sm:p-10 rounded-2xl border border-[#C7A45B]/30 shadow-2xl">
            {submitted ? (
              <div className="py-16 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#C7A45B] text-[#09291E] flex items-center justify-center text-2xl font-bold mb-4">
                  ✓
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#F7F1E5] mb-2">
                  Thank You for Reaching Out
                </h3>
                <p className="text-sm text-[#E9DCC5]/80 font-light max-w-md mx-auto mb-6 leading-relaxed">
                  We have recorded your enquiry. Our tea hospitality team will contact you at <strong className="text-white">{formData.email}</strong> shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', subject: 'Retail Purchase Enquiry', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-full border border-[#C7A45B] text-[#C7A45B] hover:bg-[#C7A45B] hover:text-[#09291E] text-xs font-sans font-bold uppercase tracking-wider transition-colors"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-sans uppercase tracking-wider text-[#C7A45B] font-semibold mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-[#123B2A]/60 border border-[#C7A45B]/30 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#C7A45B] transition-colors"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-sans uppercase tracking-wider text-[#C7A45B] font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#123B2A]/60 border border-[#C7A45B]/30 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#C7A45B] transition-colors"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-sans uppercase tracking-wider text-[#C7A45B] font-semibold mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 00000 00000"
                      className="w-full px-4 py-3 rounded-xl bg-[#123B2A]/60 border border-[#C7A45B]/30 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#C7A45B] transition-colors"
                    />
                    {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-sans uppercase tracking-wider text-[#C7A45B] font-semibold mb-2">
                    Subject / Enquiry Type
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#123B2A] border border-[#C7A45B]/30 text-white text-sm focus:outline-none focus:border-[#C7A45B] transition-colors"
                  >
                    <option value="Retail Purchase Enquiry">Retail Purchase Enquiry (Darjeeling Tea / Himalayan Elixir)</option>
                    <option value="Bulk & Wholesale Distribution">Bulk & Wholesale Distribution</option>
                    <option value="Hospitality & Corporate Gifting">Hospitality & Corporate Gifting</option>
                    <option value="General Feedback & Compliments">General Feedback & Compliments</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-sans uppercase tracking-wider text-[#C7A45B] font-semibold mb-2">
                    Your Message *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your requirements or enquiry..."
                    className="w-full px-4 py-3 rounded-xl bg-[#123B2A]/60 border border-[#C7A45B]/30 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#C7A45B] transition-colors resize-none"
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-full bg-[#C7A45B] hover:bg-[#E5C77A] text-[#09291E] font-sans text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 shadow-xl shadow-black/40"
                >
                  Submit Official Enquiry
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
