import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, PhoneCall, CheckCircle, Calculator, FileCheck, Building, GraduationCap, PartyPopper } from 'lucide-react';
import { BulkQuoteRequest } from '../types';

export default function BulkScreen() {
  const [formData, setFormData] = useState<BulkQuoteRequest>({
    fullName: '',
    companyName: '',
    eventType: 'Corporate Gifting',
    quantity: 20,
    deliveryDate: '',
    specialRequirements: ''
  });

  const [quoteResponse, setQuoteResponse] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 20 : value
    }));
  };

  const calculateDemoQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate real calculations reflecting quantities
    setTimeout(() => {
      const basePerUnit = 29.99;
      const discountRatio = formData.quantity >= 100 ? 0.20 : formData.quantity >= 50 ? 0.10 : 0.05;
      const beforeDiscount = basePerUnit * formData.quantity;
      const discountValue = beforeDiscount * discountRatio;
      const finalPrice = beforeDiscount - discountValue;

      setQuoteResponse({
        unitPrice: (basePerUnit - (basePerUnit * discountRatio)).toFixed(2),
        beforeDiscount: beforeDiscount.toFixed(2),
        discountAmount: discountValue.toFixed(2),
        quoteId: `ZBQ-${Math.floor(100000 + Math.random() * 900000)}`,
        totalPrice: finalPrice.toFixed(2)
      });
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="w-full pb-16">
      {/* Hero Section */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-16 select-none">
        <div className="relative overflow-hidden rounded-[32px] bg-navy-deep p-8 md:p-16 text-white min-h-[460px] flex items-center shadow-xl">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-zenky-orange rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-hot-pink rounded-full blur-[80px]"></div>
          </div>
          
          <div className="relative z-10 max-w-2xl text-left">
            <span className="inline-block py-1.5 px-4 rounded-full bg-white/10 text-joy-yellow font-display font-extrabold text-xs mb-6 tracking-widest uppercase">
              Premium Solutions
            </span>
            <h1 className="font-display text-4xl md:text-5xl font-black leading-tight mb-4">
              Premium Gifts for Teams &amp; Schools
            </h1>
            <p className="font-sans text-base md:text-lg text-white/80 mb-8 max-w-lg">
              Scale the magic of unboxing. From corporate appreciation setups to kids' school contest return gifts, ZenkyBox handles the joy for groups of any size safely.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#quote-form-anchor"
                className="bg-zenky-orange text-white px-8 py-4 rounded-xl font-display font-bold text-sm text-center shadow-lg hover:scale-105 transition-all text-sm cursor-pointer"
              >
                Plan your Quote
              </a>
              <button 
                onClick={() => {
                  const anchor = document.getElementById('tailored-anchor');
                  anchor?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="border-2 border-white/20 text-white px-8 py-4 rounded-xl font-display font-bold text-sm hover:bg-white/10 transition-all cursor-pointer"
              >
                View Solutions
              </button>
            </div>
          </div>

          <div className="hidden lg:block absolute right-12 bottom-0 w-[420px]">
            <img 
              alt="Premium Gift Box mock" 
              className="rounded-t-3xl shadow-2xl transform rotate-2 translate-y-8" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOuL5Ufz5zHJvtFO3EWkNiFaXdgcBJJsT4g0in9lxzlr5yaU-4vTjXAZIsRNQKf5RT8our_xsdIipGCtsziW8wuGAk-lu7wLZnRaACKjYtNGBMTL3JZwSnSwJEAsqQos6f1LlsYX2VWO5he8H9C-wcPSDbvSdqC32BCo_Sjjc9th9uPAgnYLhYnm_RoT4-cSwUybSMvtGzdWDTkQt3tDqJK9JD8JruUBdd7ofbwYzCqp_QRFjKVxdDdZNTvfdHGwmKZfp0hz1rOFvB"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Bento Solutions */}
      <section id="tailored-anchor" className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-24">
        <div className="text-center mb-16 select-none">
          <h2 className="font-display text-2xl md:text-3xl font-black text-navy-deep mb-3 text-center">
            Tailored Gifting Solutions
          </h2>
          <div className="w-16 h-1 bg-zenky-orange mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Schools Return Gifts */}
          <div className="md:col-span-8 bg-white rounded-3xl p-6 sm:p-8 hover:-translate-y-1 transition-all shadow-sm border border-neutral-100 flex flex-col md:flex-row gap-8 items-center">
            <div className="w-full md:w-1/2 text-left">
              <span className="text-secondary font-display font-extrabold text-xs mb-1.5 block tracking-widest uppercase">
                For Schools
              </span>
              <h3 className="font-display text-2xl font-extrabold text-navy-deep mb-4 leading-tight">
                Magical Return Gifts
              </h3>
              <p className="font-sans text-sm text-on-surface-variant-custom mb-6">
                Make every student feel special with curated return gifts for contest events, graduations, school tests, and award ceremonies. Durable, educational, and pure fun.
              </p>
              <ul className="space-y-3 font-sans text-xs font-bold text-navy-deep/80">
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-zenky-orange" />
                  Bulk custom pricing starting at 20 units
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-zenky-orange" />
                  Custom logo school branding stickers included
                </li>
              </ul>
            </div>
            <div className="w-full md:w-1/2 aspect-square rounded-2xl overflow-hidden shadow-inner bg-surface-mist select-none">
              <img 
                alt="Magical return gifts visuals" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZNhRtZcMdXOQzh2hJ3fRK2rCp49uVuGrOz3M6SXbSuEPAV25iODjkEnplAlwQkBIuobQh8S4IzYEN2HTmdzKjgeRU1QyTxzUIfZAHA_ZHLJaF4RGcobFvw8GXhbXr-HQAMwL4wgqe9kCbYuwu1p485LMBaIZj4LEzyGFwEDsSGSn4fY36ClFC-0nI1sDLp2w1c4gLfn7-3s5rdCToFTLgZyKPKkof8DnL1M6EpEQxWwZGgz3hp3kA8tFElXekoT6ZOWiCHTKJy40A"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Birthday Parties */}
          <div className="md:col-span-4 bg-surface-container-high rounded-3xl p-6 sm:p-8 hover:-translate-y-1 transition-all shadow-sm border border-neutral-100 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-joy-yellow rounded-2xl flex items-center justify-center mb-5 shadow-sm transform hover:scale-110 duration-200 text-navy-deep">
              <span className="material-symbols-outlined text-4xl font-bold fill-current">cake</span>
            </div>
            <h3 className="font-display text-lg font-bold text-navy-deep mb-2">
              Birthday Parties
            </h3>
            <p className="font-sans text-xs text-on-surface-variant-custom mb-4 leading-relaxed">
              Whimsical boxes that make the host's life easy and the little guests' day unforgettable. Custom ribbons!
            </p>
            <span className="text-royal-purple font-display text-xs font-black tracking-widest uppercase">
              Explore Birthday Sets
            </span>
          </div>

          {/* Corporate Events */}
          <div className="md:col-span-4 bg-navy-deep text-white rounded-3xl p-6 sm:p-8 hover:-translate-y-1 transition-all shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-5 text-zenky-orange">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="font-display text-lg font-bold mb-2">Corporate Seminars</h3>
              <p className="font-sans text-xs text-white/70 leading-relaxed mb-6">
                Elevate your team onboarding, annual summits, and year-end client appreciation cards with premium custom boxes.
              </p>
            </div>
            
            <div className="flex -space-x-2 select-none items-center">
              <div className="w-7 h-7 rounded-full border-2 border-navy-deep bg-indigo-200"></div>
              <div className="w-7 h-7 rounded-full border-2 border-navy-deep bg-pink-200"></div>
              <div className="w-7 h-7 rounded-full border-2 border-navy-deep bg-emerald-200"></div>
              <div className="w-7 h-7 rounded-full border-2 border-navy-deep bg-zenky-orange flex items-center justify-center text-[9px] font-black font-display text-white">
                +120
              </div>
              <span className="text-[10px] text-white/50 text-xs font-sans pl-2">partners</span>
            </div>
          </div>

          {/* Laser Customization */}
          <div className="md:col-span-8 bg-white rounded-3xl p-6 sm:p-8 hover:-translate-y-1 transition-all shadow-sm border border-neutral-100 flex flex-col md:flex-row-reverse gap-8 items-center">
            <div className="w-full md:w-1/2 text-left">
              <span className="text-hot-pink font-display font-extrabold text-xs mb-1.5 block tracking-widest uppercase">
                Brand Customisation
              </span>
              <h3 className="font-display text-2xl font-extrabold text-navy-deep mb-4 leading-tight">
                Total Customization
              </h3>
              <p className="font-sans text-sm text-on-surface-variant-custom mb-6">
                From luxury laser-engraved wood boxes to beautifully textured customized cards, we ensure your specific brand identity is front and center of every unboxing experience.
              </p>
            </div>
            <div className="w-full md:w-1/2 aspect-video rounded-2xl overflow-hidden bg-surface-mist flex items-center justify-center border border-dashed border-neutral-200 shadow-inner select-none">
              <img 
                alt="laser engraving close up" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgczwnCISqxmfuwGbF05K8jBiK_c2Xubn4_Ulv9TS2u1O49pvnwfdP3tclGMjxFButsKH0XxlktYbJS9QQ7wc4oNiAHMe_Kwh9kQevDRJxb9eIDChGe1eQrir9Fk2WUgbD1IXDT1VQGMX0X1UmJpEXKbhL3fPf322_O-NE0TsMySQjhoMlN95mJSJDtZ15GPEwNl_EJyd6v4Ivq-PBDKWxQTY1KhVTdhS8lWf6ayVreUHuHPIaMnwGwSs6au5Mv_86G7yf584BhC5c"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Quoting Calculator Form Section */}
      <section id="quote-form-anchor" className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-24 scrolling-anchor">
        <div className="bg-white rounded-[40px] shadow-xl overflow-hidden flex flex-col lg:flex-row border border-neutral-100">
          <div className="lg:w-1/3 bg-zenky-orange p-8 md:p-12 text-white flex flex-col justify-center text-left select-none">
            <h2 className="font-display text-3xl font-black mb-4 leading-snug">
              Let's Plan Your Surprise
            </h2>
            <p className="font-sans text-sm text-white/90 mb-8 leading-relaxed">
              Fill out the custom brief details and Zenky's team will get back to your representatives with a formal digital proposal with samples.
            </p>
            
            <div className="space-y-5 font-sans text-xs">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-navy-deep font-bold bg-white/20 p-2 rounded-xl">mail</span>
                <span>bulk@zenkybox.in</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-navy-deep font-bold bg-white/20 p-2 rounded-xl">phone_in_talk</span>
                <span>+91 1800-ZENKY-BOX</span>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3 p-8 md:p-12 text-left">
            <form onSubmit={calculateDemoQuote} className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="font-display text-xs font-black text-navy-deep uppercase tracking-wider block">
                  Full Name
                </label>
                <input 
                  type="text" 
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="e.g. John Doe, Rahul"
                  className="w-full rounded-xl border border-neutral-200 focus:ring-2 focus:ring-royal-purple p-4 bg-surface-mist text-navy-deep text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-display text-xs font-black text-navy-deep uppercase tracking-wider block">
                  Company / School Name
                </label>
                <input 
                  type="text" 
                  name="companyName"
                  required
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="e.g. Green Valley school, Acme Corp"
                  className="w-full rounded-xl border border-neutral-200 focus:ring-2 focus:ring-royal-purple p-4 bg-surface-mist text-navy-deep text-sm outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-display text-xs font-black text-navy-deep uppercase tracking-wider block">
                  Event / Celebration Type
                </label>
                <select 
                  name="eventType"
                  value={formData.eventType}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-neutral-200 focus:ring-2 focus:ring-royal-purple p-4 bg-surface-mist text-navy-deep text-sm outline-none cursor-pointer"
                >
                  <option>Corporate Gifting</option>
                  <option>School Return Gifts</option>
                  <option>Birthday Bulk Order</option>
                  <option>Wedding Favors</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-display text-xs font-black text-navy-deep uppercase tracking-wider block">
                  Quantity (Min. 20)
                </label>
                <input 
                  type="number" 
                  name="quantity"
                  required
                  min="20"
                  max="10000"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  placeholder="20"
                  className="w-full rounded-xl border border-neutral-200 focus:ring-2 focus:ring-royal-purple p-4 bg-surface-mist text-navy-deep text-sm outline-none"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="font-display text-xs font-black text-navy-deep uppercase tracking-wider block">
                  Expected Delivery Date
                </label>
                <input 
                  type="date" 
                  name="deliveryDate"
                  required
                  value={formData.deliveryDate}
                  onChange={handleInputChange}
                  className="w-full rounded-xl border border-neutral-200 focus:ring-2 focus:ring-royal-purple p-4 bg-surface-mist text-navy-deep text-sm outline-none cursor-pointer"
                />
              </div>

              <div className="space-y-1 md:col-span-2">
                <label className="font-display text-xs font-black text-navy-deep uppercase tracking-wider block">
                  Special Custom Requirements (e.g. Logos, card note text)
                </label>
                <textarea 
                  name="specialRequirements"
                  value={formData.specialRequirements}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Describe your design additions, box themes, or logo stamps details here..."
                  className="w-full rounded-xl border border-neutral-200 focus:ring-2 focus:ring-royal-purple p-4 bg-surface-mist text-navy-deep text-sm outline-none"
                />
              </div>

              <div className="md:col-span-2 pt-2">
                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-navy-deep text-white py-4.5 rounded-xl font-display font-black text-md hover:bg-royal-purple shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {loading ? (
                    <span className="animate-spin text-white">⚙</span>
                  ) : (
                    <>
                      <Calculator className="w-5 h-5 text-joy-yellow animate-bounce" />
                      Submit &amp; Generate Interactive Quote
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Generated Quote UI visualizer */}
            <AnimatePresence>
              {quoteResponse && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-8 bg-royal-purple/5 border border-royal-purple/20 rounded-2xl p-6 font-sans text-navy-deep"
                >
                  <div className="flex justify-between items-center pb-3 border-b border-royal-purple/15 mb-4">
                    <span className="font-display font-extrabold text-xs tracking-wider text-royal-purple uppercase flex items-center gap-1.5">
                      <FileCheck className="w-4 h-4 text-zenky-orange" />
                      INSTANT CALCULATE DEALS
                    </span>
                    <span className="font-mono text-xs font-black bg-white rounded px-2.5 py-1 shadow-inner border">
                      {quoteResponse.quoteId}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs font-bold font-display uppercase tracking-wider text-neutral-400">
                    <div>
                      <p className="text-[10px]">Client / Entity</p>
                      <p className="text-navy-deep font-sans normal-case text-sm mt-0.5">{formData.companyName}</p>
                    </div>
                    <div>
                      <p className="text-[10px]">Recipient Count</p>
                      <p className="text-navy-deep font-sans text-sm mt-0.5">{formData.quantity} Boxes</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-dashed border-neutral-100 flex flex-col sm:flex-row justify-between items-center gap-4 bg-white/75 p-4 rounded-xl">
                    <div className="text-left">
                      <p className="text-[10px] text-neutral-400 font-extrabold tracking-wider uppercase font-display">Special Volume rate</p>
                      <p className="text-navy-deep font-sans font-extrabold text-md mt-0.5">${quoteResponse.unitPrice}/unit</p>
                    </div>
                    
                    <div className="text-right">
                      <p className="text-[10px] text-neutral-400 font-extrabold tracking-wider uppercase font-display">Total Calculated Contract</p>
                      <p className="text-zenky-orange font-display font-extrabold text-2xl mt-0.5">${quoteResponse.totalPrice}</p>
                    </div>
                  </div>

                  <p className="text-[10px] text-[#dec1b1] mt-3 italic text-center">
                    *Instant calculations include {formData.eventType === 'School Return Gifts' ? 'School Discount Campaign' : 'Standard Corporate bundle discount'}. Formal details dispatched to email address.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-16 select-none font-sans">
        <div className="text-center mb-12">
          <h2 className="font-display text-2xl md:text-3.5xl text-navy-deep font-black mb-3">
            Trusted by Gifting Specialists
          </h2>
          <p className="text-sm text-on-surface-variant-custom">
            Over 500+ schools and corporate partners trust ZenkyBox handles unboxing joy seamlessly.
          </p>
        </div>

        {/* Gray logo indicators */}
        <div className="flex flex-wrap justify-center items-center gap-10 opacity-60 grayscale hover:grayscale-0 transition-opacity mb-16">
          <div className="h-10 px-5 bg-neutral-200/60 rounded-xl flex items-center justify-center font-display font-black text-neutral-400 text-xs">TECHNOVA CORP</div>
          <div className="h-10 px-5 bg-neutral-200/60 rounded-xl flex items-center justify-center font-display font-black text-neutral-400 text-xs">GREEN VALLEY INT</div>
          <div className="h-10 px-5 bg-neutral-200/60 rounded-xl flex items-center justify-center font-display font-black text-neutral-400 text-xs">IGNITE SYSTEMS</div>
          <div className="h-10 px-5 bg-neutral-200/60 rounded-xl flex items-center justify-center font-display font-black text-neutral-400 text-xs">ALOHA SCHOOLS</div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left text-sm text-navy-deep">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100 flex flex-col justify-between">
            <p className="italic leading-relaxed mb-6 font-sans">
              "ZenkyBox transformed our employee onboarding. Every new hire gets a highly themed box that actually makes them feel part of the team. The cardboard design quality is unmatched."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center font-bold text-xs text-on-secondary-container">
                SJ
              </div>
              <div>
                <p className="font-display font-black text-xs">Sarah Jenkins</p>
                <p className="text-[11px] text-neutral-400">HR Director, TechNova</p>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100 flex flex-col justify-between">
            <p className="italic leading-relaxed mb-6 font-sans">
              "We ordered 300 return gifts for our school's annual day. Not a single complaint! The children absolutely loved the personalized cute name tags and wooden math puzzle boxes."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center font-bold text-xs text-on-primary-container">
                PS
              </div>
              <div>
                <p className="font-display font-black text-xs">Principal Sharma</p>
                <p className="text-[11px] text-neutral-400">Green Valley International</p>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-neutral-100 flex flex-col justify-between">
            <p className="italic leading-relaxed mb-6 font-sans">
              "Fast, reliable delivery across multiple cities. The custom branded wood laser-engraved box graphics were highly praised by executive clients. Stellar service!"
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-secondary-fixed flex items-center justify-center font-bold text-xs text-on-secondary-fixed">
                MC
              </div>
              <div>
                <p className="font-display font-black text-xs">Michael Chen</p>
                <p className="text-[11px] text-neutral-400">Event Producer, Ignite Media</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
