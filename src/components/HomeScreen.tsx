import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldAlert, Sparkles, Wand2, Info, ArrowRight, Plus, Eye } from 'lucide-react';
import { ScreenType, GiftBox } from '../types';

interface HomeScreenProps {
  setActiveScreen: (screen: ScreenType) => void;
  setSelectedBox: (box: GiftBox) => void;
  onAddToCart: (item: any) => void;
}

export const LISTED_BOXES: GiftBox[] = [
  {
    id: 'surprise_fun_box',
    title: 'Surprise Fun Box!',
    category: 'NEW COLLECTION',
    description: 'Curated with Love just for you! Every box is a journey of discovery designed to spark creativity and unbox the joy. Perfect for birthdays, holidays or celebratory milestones.',
    price: 34.99,
    rating: 4.8,
    reviewsCount: 128,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEHbILYFWyzCvR_wdBqviPzZpneHpitgnWBxgXsJY0AmIoIl3ejHDzuNsSLUwo01FCoHDlH-8nGzVT9wu8K39HqLw27hNKlNz4MzPMh1cZPLsnmlxWbdFnDvsqKX7_WPuEiuBi0dq2wlpZq5C_NX6sNPo268pnCR2010yV9EAXx17BFAOJUl_88rOOQsTV9vMZEaRhT0eoOmV9EMCy9Mvt--1VPErJX4CMwRtf9MQlrXXSO1OT7IoIglQMm-RkGPauwkY16Kh-vwzh',
    tag: 'STARTER',
    items: ['Dream Big Notebook', 'Mascot Pen', 'Vibe Bottle', 'Magic Cube', 'Art Stickers', 'Badge Set', 'Celebration Cards', 'Happy Poster']
  },
  {
    id: 'zen_morning_ritual',
    title: 'Zen Morning Ritual',
    category: 'PERSONAL CARE',
    description: 'Start their day with peace and a premium coffee set. Handcrafted items that invoke absolute serene and therapeutic morning mindfulness.',
    price: 49.00,
    rating: 5.0,
    reviewsCount: 42,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCLREdMtDY97Hww-9_UrC-mlw0crJRhBcJEDQywAtMNl5tjsk_crpq2jKVZNlvN8nIEVAsIvG7oFxFcqoBjRVWsX716MR27UOlbEOVk4N0WNqyEQI1UP2O7aS5zgY3W1RtDBRSxqpVX7NCJnQzQjqE0EyIPu1JhkeI5sLfSKLnY5q-bFF62N3OZ8wePmRR4Wd_9bccX6bGznWxOLH5YsfFnKn_LVYu5SB0lzpqxkj6DyIbsOGIc-eGnTE9WQq8gBrnP-UrCExQJb1Zk',
    tag: 'LUXURY',
    items: ['Gourmet Chocolates', 'Mini Succulent plant', 'Scented candle', 'Aromatic Drip Coffee', 'Mindfulness Log']
  },
  {
    id: 'sweet_celebration',
    title: 'Sweet Celebration',
    category: 'BEST SELLER',
    description: 'A festive explosion of artisanal treats and sweets. Bring the ultimate party to their doorstep with colors, lights, and custom chocolates.',
    price: 35.00,
    rating: 4.5,
    reviewsCount: 89,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCG9EdUYf6PciYCyzB9PLSJ92QivahrCTOAPxTzxYFBQ3z7FxaTjb_d6JtgEBePxyRYZKB8K13_wGSqXY9vxQuTWfiy5Bgc9KdVpLWVobfA0yIij0bBXZIDpjlbY7IAq-skYyR5bLz2ky51cP_bSq08lsckc9TLdXPtZgX0UpI_k30auqvOa_ujn2GEqoYI48IbirIrM5EdqbMizqrtSxzKP9bpcuYGh7TxlWomp0eEmTfnRWGfMj3xC0ZOvwhJ58s_EkfxCsGtmx01',
    tag: 'FESTIVE',
    items: ['Artisanal Macarons', 'Gourmet Jellybeans', 'Confetti Popper', 'Sparker Candle Bundle', 'Golden Festive Bow']
  },
  {
    id: 'midnight_executive',
    title: 'Midnight Executive',
    category: 'LUXURY',
    description: 'Elevated essentials for the modern professional. Custom engraved items for maximum pristine quality and corporate brand trust.',
    price: 120.00,
    rating: 5.0,
    reviewsCount: 61,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAlZT9OrslSZPJg-CVLEKfx3yqiDrSgXwW1fH45xihD_TWEOG-dB6nAx2Kv_0YitnOYYfndSd1JoamahD7ihVwagh1wXlEy_qABj3qfg74ze72w7VinykJ3zkeCxmCY-GCiN3sgJ1lnRwcqx1hybpvM9nIl8EVztW6mxfH4wnjzuuM5vpng5pZcnjuWrrHeei3ha3QEFnY_pwmkbcQV_4N_o5l5dttvKrvZNFHjrrHr-VYKk_n4Kw0d5pkkKHtZ-auoYNlF_bnv5aGN',
    tag: 'PREMIUM',
    items: ['Custom Leather Notebook', 'Stainless Steel Thermal Flask', 'Laser-Engraved Executive Pen', 'Tech Cord organizer']
  },
  {
    id: 'adventure_pack',
    title: 'Adventure Pack',
    category: 'KIDS',
    description: 'Ignite their imagination with interactive toys and customized accessories. Delightfully designed with children interests in mind.',
    price: 45.00,
    rating: 4.9,
    reviewsCount: 74,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQbbpJk_MC_KBuN0Hy30WKgjS4O3T73uwAYwfNPD6z01Vy2wI9KVlo7UmRqeomWz68jO1OOIjjaOBgtEd7mgqabjr8CSBE5GgAjEsD-8TBW36Gmrq72Gk-6PwtugLh-iku1mFcZNe8xFGmr_z5_7aV-Rjl1SMuvd_8FlzoQHpg-vtz_52eRtVEneQlczmQdTHRIiqI7HJ_54NqupVwIwB3itbwKfKffgVfbRr4onpg5_M6-GtDIlhH6u1LtO_uqqxVKApfBWpqMHZP',
    tag: 'YOUTH',
    items: ['Mascot Plushie Toy', 'Wooden Craft Puzzle', 'Bright Stickers Album', 'DIY Crayons Box', 'Adventure Map Booklet']
  }
];

export default function HomeScreen({ setActiveScreen, setSelectedBox, onAddToCart }: HomeScreenProps) {
  const [emailSubscribed, setEmailSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [hoverCategory, setHoverCategory] = useState<string | null>(null);
  const [showHowItWorks, setShowHowItWorks] = useState(false);
  const [unboxSimulatorOpen, setUnboxSimulatorOpen] = useState(false);
  const [unboxState, setUnboxState] = useState<'closed' | 'opening' | 'open'>('closed');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setEmailSubscribed(true);
      setEmailInput('');
    }
  };

  const startUnboxSimulator = () => {
    setUnboxSimulatorOpen(true);
    setUnboxState('closed');
    setTimeout(() => {
      setUnboxState('opening');
      setTimeout(() => {
        setUnboxState('open');
      }, 1200);
    }, 600);
  };

  return (
    <div className="w-full pb-16">
      {/* Hero Section */}
      <section className="px-margin-mobile md:px-margin-desktop pt-8 pb-12">
        <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-secondary-fixed via-primary-fixed to-surface-container shadow-xl">
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, #F47B20 2px, transparent 2px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="flex flex-col md:flex-row items-center gap-8 p-8 md:p-16 relative z-10">
            <div className="flex-1 text-center md:text-left space-y-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-hot-pink text-white font-label-bold text-xs tracking-wider font-bold">
                NEW COLLECTION
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-navy-deep font-extrabold leading-tight">
                Surprise <span className="text-zenky-orange">Fun Box!</span>
              </h2>
              <p className="font-sans text-lg text-navy-deep opacity-80 max-w-md">
                Thoughtful Gifts. Joyful Moments. We curate the magic so you can celebrate connection and joy perfectly.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
                <button 
                  onClick={() => {
                    const surpriseBox = LISTED_BOXES.find(b => b.id === 'surprise_fun_box');
                    if (surpriseBox) {
                      setSelectedBox(surpriseBox);
                      setActiveScreen('product');
                    }
                  }}
                  className="px-8 py-4 bg-zenky-orange text-white font-bold rounded-xl shadow-lg hover:scale-[1.03] transition-all hover:shadow-zenky-orange/20 active:scale-95 cursor-pointer font-display"
                >
                  Unbox The Fun
                </button>
                <button 
                  onClick={() => setShowHowItWorks(true)}
                  className="px-8 py-4 border-2 border-royal-purple text-royal-purple font-bold rounded-xl hover:bg-royal-purple/5 transition-all cursor-pointer font-display"
                >
                  How it Works
                </button>
              </div>
            </div>

            <div className="flex-1 flex justify-center items-center">
              <div className="relative w-full max-w-lg floating-zenky cursor-pointer" onClick={startUnboxSimulator}>
                <img 
                  alt="Surprise Fun Box Showcase" 
                  className="w-full h-auto drop-shadow-2xl rounded-2xl" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEHbILYFWyzCvR_wdBqviPzZpneHpitgnWBxgXsJY0AmIoIl3ejHDzuNsSLUwo01FCoHDlH-8nGzVT9wu8K39HqLw27hNKlNz4MzPMh1cZPLsnmlxWbdFnDvsqKX7_WPuEiuBi0dq2wlpZq5C_NX6sNPo268pnCR2010yV9EAXx17BFAOJUl_88rOOQsTV9vMZEaRhT0eoOmV9EMCy9Mvt--1VPErJX4CMwRtf9MQlrXXSO1OT7IoIglQMm-RkGPauwkY16Kh-vwzh"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -top-4 -right-4 bg-joy-yellow p-4 rounded-full shadow-lg rotate-12 pulse-yellow flex items-center justify-center text-navy-deep">
                  <span className="material-symbols-outlined text-3xl font-bold fill-current">star</span>
                </div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 text-navy-deep shadow-md border border-neutral-100 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold hover:scale-105 duration-200">
                  <Eye className="w-4 h-4 text-zenky-orange animate-pulse" />
                  Tap to Unbox Box!
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Gift Boxes Section */}
      <section className="py-8">
        <div className="flex items-center justify-between px-margin-mobile md:px-margin-desktop mb-6">
          <h3 className="font-display text-2xl md:text-3xl font-extrabold text-navy-deep">
            Curated Gift Boxes
          </h3>
          <button 
            onClick={() => {
              const surpriseBox = LISTED_BOXES.find(b => b.id === 'surprise_fun_box');
              if (surpriseBox) {
                setSelectedBox(surpriseBox);
                setActiveScreen('product');
              }
            }}
            className="text-royal-purple font-bold hover:underline font-display text-sm tracking-wide"
          >
            Explore All Box Items
          </button>
        </div>

        {/* Categories horizontal scroll cards */}
        <div className="flex overflow-x-auto gap-6 px-margin-mobile md:px-margin-desktop pb-6 hide-scrollbar snap-x">
          {LISTED_BOXES.map((box) => (
            <div 
              key={box.id} 
              className="snap-start flex-shrink-0 w-[290px] md:w-[325px] bg-white rounded-3xl overflow-hidden shadow-sm border border-neutral-100 unboxing-pop group flex flex-col justify-between"
            >
              <div 
                className="relative h-[210px] overflow-hidden cursor-pointer"
                onClick={() => {
                  setSelectedBox(box);
                  setActiveScreen('product');
                }}
              >
                <img 
                  src={box.image} 
                  alt={box.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Accent Sticker overlay */}
                <span className="absolute top-4 left-4 bg-navy-deep/80 text-white rounded-full text-[10px] uppercase font-bold tracking-widest px-3 py-1">
                  {box.tag}
                </span>

                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart({
                      id: box.id,
                      type: 'standard',
                      title: box.title,
                      price: box.price,
                      quantity: 1,
                      image: box.image,
                    });
                  }}
                  className="absolute bottom-4 right-4 bg-zenky-orange text-white w-10 h-10 rounded-full flex items-center justify-center shadow-lg hover:rotate-90 transition-transform cursor-pointer"
                  title="Add directly to cart"
                >
                  <Plus className="w-5 h-5 font-bold" />
                </button>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-hot-pink text-xs font-black tracking-widest block mb-1">
                    {box.category}
                  </span>
                  <h4 
                    onClick={() => {
                      setSelectedBox(box);
                      setActiveScreen('product');
                    }}
                    className="font-display text-lg font-bold text-navy-deep hover:text-zenky-orange cursor-pointer line-clamp-1"
                  >
                    {box.title}
                  </h4>
                  <p className="text-on-surface-variant-custom text-sm font-sans line-clamp-2 mt-1 mb-3">
                    {box.description}
                  </p>
                </div>

                <div className="flex justify-between items-center pt-2 border-t border-neutral-50">
                  <span className="font-display font-black text-xl text-zenky-orange">
                    ${box.price.toFixed(2)}
                  </span>
                  <div className="flex items-center gap-0.5 text-joy-yellow">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-bold text-xs text-navy-deep/75 ml-1">
                      {box.rating.toFixed(1)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bento Grid layout */}
      <section className="px-margin-mobile md:px-margin-desktop py-12">
        <h3 className="font-display text-2xl md:text-3xl font-extrabold text-navy-deep mb-8 text-center md:text-left">
          Explore Gifting Magic
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-2 gap-6 h-auto">
          {/* Personalized Hampers box */}
          <div className="md:col-span-7 bg-royal-purple rounded-[40px] p-8 text-white relative overflow-hidden group flex flex-col justify-between">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-white/10 rounded-full blur-3xl transition-all group-hover:scale-110"></div>
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <span className="bg-white/20 text-white font-bold text-[10px] tracking-widest uppercase py-1 px-3 rounded-full mb-3 inline-block">
                  FULLY CUSTOMIZED
                </span>
                <h4 className="font-display text-3xl font-black mb-3">
                  Personalization Lab
                </h4>
                <p className="text-white/85 text-sm max-w-sm mb-6">
                  Design a truly custom memory box! Add high-quality custom typography notes, select vibrant custom card graphics, and build customized memory items.
                </p>
                <button 
                  onClick={() => setActiveScreen('lab')}
                  className="bg-white text-royal-purple font-display font-extrabold px-6 py-3.5 rounded-xl hover:bg-secondary-fixed-dim transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  Start Customizing
                </button>
              </div>
              
              <div className="mt-8 self-center md:self-end w-full max-w-[280px]">
                <img 
                  alt="Custom note card candle showcase" 
                  className="rounded-2xl shadow-xl rotate-3 hover:rotate-0 transition-transform duration-500 w-full" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnASpCjS_d-y3PB9kvprGUPmxMi-icDOxDz2ed6ZN8wqOV-0zT-GzhyU-8n55qflqxGNk-V4Qi2yJzQiqBNa4xM-BJ3y4Pyzz8qeIOIlB5ojZFylKBrH03zBtutGRN6k7spOi4dwfPeM0q9i1EGWAmrR6BnlWNoRDOQJc3iPVmEJWOqngJHXZPAo9bchDZFWptIWmSH4wP26KvskOUjniQ7hmLrnwp2vraZZ92MoJF2ci16Fiw_nhYTWfhfscoy2ElduZdZGgPbsbA"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          {/* For Every Occasion */}
          <div className="md:col-span-5 bg-joy-yellow rounded-[40px] p-8 text-navy-deep relative overflow-hidden group flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:rotate-12 transition-transform">
              <span className="material-symbols-outlined text-6xl">celebration</span>
            </div>
            <div>
              <span className="bg-navy-deep/10 text-navy-deep font-bold text-[10px] tracking-widest uppercase py-1 px-3 rounded-full mb-3 inline-block">
                MILESTONES & CELEBRATIONS
              </span>
              <h4 className="font-display text-2xl font-extrabold mb-2">
                For Every Occasion
              </h4>
              <p className="text-navy-deep/80 text-sm mb-6 font-sans">
                Birthdays, Anniversaries, New Borns, Graduations, Housewarming or Just Because. We have crafted packages prepared for each.
              </p>
            </div>
            <button 
              onClick={() => setActiveScreen('lab')}
              className="inline-flex items-center gap-2 font-display font-extrabold py-2 active:translate-x-1 duration-200 text-left cursor-pointer hover:underline"
            >
              Browse Occasion Catalog
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Corporate Gifting bento item */}
          <div className="md:col-span-5 bg-white rounded-[40px] p-8 border-2 border-surface-variant-custom hover:border-zenky-orange transition-all duration-300 relative overflow-hidden group flex flex-col justify-between">
            <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:opacity-25 transition-opacity text-navy-deep">
              <span className="material-symbols-outlined text-[130px]">business_center</span>
            </div>
            <div>
              <span className="bg-zenky-orange/15 text-zenky-orange font-bold text-[10px] tracking-widest uppercase py-1 px-3 rounded-full mb-3 inline-block">
                BULK DEALS
              </span>
              <h4 className="font-display text-2xl font-extrabold text-navy-deep mb-2">
                Corporate & Schools
              </h4>
              <p className="text-on-surface-variant-custom text-sm mb-6 font-sans">
                Professional, high-quality, logo customized physical solutions for schools, teams, annual parties, and events. Scalable quoting.
              </p>
            </div>
            <button 
              onClick={() => setActiveScreen('bulk')}
              className="inline-flex items-center gap-2 font-display font-extrabold text-zenky-orange hover:scale-105 transition-all text-left cursor-pointer"
            >
              Request Bulk Pricing
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="px-margin-mobile md:px-margin-desktop py-12">
        <div className="bg-surface-container-high rounded-[40px] p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 border border-outline-variant-custom/30 select-none">
          <div className="w-32 md:w-44 shrink-0 transition-transform duration-500 hover:scale-115">
            <img 
              alt="Zenky Mascot Smiling" 
              className="w-full h-auto floating-zenky" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4smdowieNxr8ubQUG4s4Nzfay7_f-QNo6GdEJ7tRSWgSZrCUmsnEpJlR2boB499-pJgH1jHo1Yv1J9eMwiG5mIgC28A5dGvH79ADcdAFwcElZuPRhOMwkb20InbG9kZRUoKDunC4auRbH37Evp0pZfxnxZTR7PBh7q7Y0ssiKSnzHjj3XLAGIJjLx8Pjacq9s-f9Op_bNd5VWt1bdlCVXmqQppiTV9qu6RjF_wy4KLT9TuhRkOQ9cT1bdXasUngMShjJLk9jA3Y9E"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 space-y-4 text-center md:text-left">
            <h3 className="font-display text-2xl md:text-3xl font-black text-navy-deep leading-snug">
              Don't miss the next magic reveal!
            </h3>
            <p className="text-on-surface-variant-custom font-sans">
              Join Zenky's <b>Joy Club</b> for exclusive early access to themed collection reveals, special "members-only" handcrafted additions, and seasonal discounts.
            </p>

            <AnimatePresence mode="wait">
              {!emailSubscribed ? (
                <motion.form 
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubscribe} 
                  className="flex flex-col sm:flex-row gap-3 pt-2"
                >
                  <input 
                    className="flex-1 px-5 py-4 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-royal-purple focus:border-royal-purple bg-white text-navy-deep font-sans placeholder-neutral-400"
                    placeholder="Enter your email address..." 
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                  />
                  <button 
                    type="submit"
                    className="px-8 py-4 bg-navy-deep text-white font-display font-extrabold rounded-xl hover:bg-royal-purple transition-colors cursor-pointer"
                  >
                    Join Now
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-royal-purple/10 border border-royal-purple/20 p-4 rounded-xl text-royal-purple font-display font-bold flex items-center gap-2.5 justify-center md:justify-start"
                >
                  <Sparkles className="w-5 h-5 text-zenky-orange" />
                  Successfully subscribed! Welcome to the Gifting Joy Club!
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* How it Works Modal */}
      <AnimatePresence>
        {showHowItWorks && (
          <div className="fixed inset-0 bg-navy-deep/60 backdrop-blur-sm flex items-center justify-center p-4 z-[999]">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-6 border-b border-neutral-100 pb-4">
                <div className="flex items-center gap-2 text-zenky-orange">
                  <Wand2 className="w-6 h-6 animate-spin text-royal-purple" />
                  <h3 className="font-display text-xl font-black text-navy-deep">
                    Gifting Done Magically
                  </h3>
                </div>
                <button 
                  onClick={() => setShowHowItWorks(false)}
                  className="bg-neutral-100 text-neutral-500 rounded-full w-8 h-8 flex items-center justify-center font-bold hover:bg-neutral-200 cursor-pointer text-sm"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-sans">
                <div className="p-4 rounded-2xl bg-surface-mist border border-neutral-100 text-center">
                  <div className="w-10 h-10 bg-royal-purple text-white font-bold rounded-full flex items-center justify-center mx-auto mb-3">
                    1
                  </div>
                  <h4 className="font-display font-bold text-navy-deep mb-1">Pick Box</h4>
                  <p className="text-xs text-on-surface-variant-custom">
                    Select styled unboxing templates (Classic, Birthday Balloon theme, Premium Luxury wax envelope).
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-surface-mist border border-neutral-100 text-center">
                  <div className="w-10 h-10 bg-zenky-orange text-white font-bold rounded-full flex items-center justify-center mx-auto mb-3">
                    2
                  </div>
                  <h4 className="font-display font-bold text-navy-deep mb-1">Personalize</h4>
                  <p className="text-xs text-on-surface-variant-custom">
                    Write heartfelt cursive note and attach photo memories inside the customizable packaging structure.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-surface-mist border border-neutral-100 text-center">
                  <div className="w-10 h-10 bg-hot-pink text-white font-bold rounded-full flex items-center justify-center mx-auto mb-3">
                    3
                  </div>
                  <h4 className="font-display font-bold text-navy-deep mb-1">Unbox Joy</h4>
                  <p className="text-xs text-on-surface-variant-custom">
                    We assemble, wrap, stamp, and express deliver. The recipient unboxes pure magic!
                  </p>
                </div>
              </div>

              <div className="mt-8 bg-surface-container-low p-4 rounded-xl flex items-center gap-3">
                <Info className="w-5 h-5 text-zenky-orange shrink-0 animate-bounce" />
                <p className="text-xs text-navy-deep font-sans">
                  <b>No extra fees!</b> Custom stationery design is fully included with our surprise curated templates.
                </p>
              </div>

              <div className="mt-6 text-right">
                <button 
                  onClick={() => {
                    setShowHowItWorks(false);
                    setActiveScreen('lab');
                  }}
                  className="px-6 py-3 bg-zenky-orange text-white font-display font-bold rounded-xl shadow-md hover:scale-105 transition-all text-sm cursor-pointer"
                >
                  Try Personalization Lab
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Unbox Simulator Modal */}
      <AnimatePresence>
        {unboxSimulatorOpen && (
          <div className="fixed inset-0 bg-navy-deep/80 backdrop-blur-md flex items-center justify-center p-4 z-[9999]">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-[32px] max-w-lg w-full p-8 shadow-2xl relative overflow-hidden text-center"
            >
              <button 
                onClick={() => setUnboxSimulatorOpen(false)}
                className="absolute top-6 right-6 bg-neutral-100 text-neutral-500 rounded-full w-8 h-8 flex items-center justify-center font-bold hover:bg-neutral-200 cursor-pointer text-sm"
              >
                ✕
              </button>

              <div className="py-6">
                <AnimatePresence mode="wait">
                  {unboxState === 'closed' && (
                    <motion.div 
                      key="closed"
                      initial={{ rotate: 0 }}
                      animate={{ rotate: [0, -5, 5, -5, 5, 0], scale: [1, 1.05, 1.05, 1] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="flex flex-col items-center"
                    >
                      <span className="material-symbols-outlined text-[100px] text-zenky-orange">inventory_2</span>
                      <h3 className="font-display text-2xl font-black text-navy-deep mt-4">Preparing to Unbox...</h3>
                      <p className="text-sm text-neutral-400 font-sans mt-1">Get ready for magical reveal!</p>
                    </motion.div>
                  )}

                  {unboxState === 'opening' && (
                    <motion.div 
                      key="opening"
                      className="flex flex-col items-center"
                      initial={{ scale: 0.9 }}
                      animate={{ scale: [1, 1.1, 1], rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      <span className="material-symbols-outlined text-[110px] text-royal-purple animate-ping">celebration</span>
                      <h3 className="font-display text-2xl font-black text-navy-deep mt-4">Unlocking the Seals!</h3>
                    </motion.div>
                  )}

                  {unboxState === 'open' && (
                    <motion.div 
                      key="open"
                      className="flex flex-col items-center space-y-4"
                      initial={{ scale: 0.5, y: 50, opacity: 0 }}
                      animate={{ scale: 1, y: 0, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 120, damping: 10 }}
                    >
                      <div className="relative">
                        <img 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD08N_skfXRAQapvBH3NtARX44ZAoS7m2vlEFHZMfcVq4qEuBX4DpSd3vrwZyDpILbVPgEgYNmHTRKP47aEp68SovFhusESm7kqWdrQwZa4gcpTrJTgmBt2-Uks2tE1SXJHBJmcuO02ibZRI4kwf3ZSJYDQCsFGvy5drDd4GoT08W1Dyb0Nw-Zau_wVXyzkd0hCEI7U454nOfTZWsBvaFC2b7t6jSTvLZ51zh1_M-yrfJuPDbvSyId8zYEYE83eJLOXq3CD3z28T99y"
                          alt="Unboxed Magic Box content"
                          className="w-48 h-48 object-cover rounded-2xl shadow-xl border-4 border-joy-yellow rotate-3 animate-bounce mx-auto"
                        />
                        <div className="absolute -top-3 -left-3 bg-hot-pink text-white text-xs font-bold py-1 px-3 rounded-full shadow-lg">
                          YAY!
                        </div>
                      </div>
                      
                      <h3 className="font-display text-2xl font-black text-navy-deep">Unboxing Complete!</h3>
                      <p className="text-sm text-neutral-600 font-sans max-w-sm">
                        Inside your customized Surprise Box, the personal photo is lovingly printed on textured heavyweight cotton stock alongside your note!
                      </p>

                      <div className="flex gap-4 pt-3 justify-center">
                        <button 
                          onClick={() => {
                            setUnboxSimulatorOpen(false);
                            setActiveScreen('lab');
                          }}
                          className="px-6 py-3 bg-royal-purple text-white font-display font-bold rounded-xl text-xs hover:bg-royal-purple/90"
                        >
                          Design My Note card
                        </button>
                        <button 
                          onClick={() => setUnboxSimulatorOpen(false)}
                          className="px-6 py-3 bg-neutral-100 text-neutral-700 font-display font-medium rounded-xl text-xs hover:bg-neutral-200"
                        >
                          Browse Boxes
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
