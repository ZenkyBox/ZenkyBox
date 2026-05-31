import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gift, FileText, Camera, Check, Heart, HelpCircle, Plus, Eye, ArrowRight, RotateCw, Trash2 } from 'lucide-react';
import { ScreenType, CartItem } from '../types';

interface LabScreenProps {
  onAddToCart: (item: CartItem) => void;
  setActiveScreen: (screen: ScreenType) => void;
}

interface BoxDesign {
  id: string;
  name: string;
  image: string;
}

const BOX_DESIGNS: BoxDesign[] = [
  {
    id: 'classic_zenky',
    name: 'Classic Zenky',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-33eZGEgDjOLf_EajbmXIS8MHdyrvU1efJFVHdyWfsk1PBVBK58TceIXt8vDKE9L01AEIus6fOyXExPotmFcNmq3dSzmJ72z9AcG80aw6azmyNSLMj2IQ54cE-BPwzavrxV_ze_6gUf73tdOr9uf8UwYN-zpDmqtDakdp61x-w_6W5vUR7U413S3YdpV9XRTeRSh1tsRMj3hkEio4_qb9WSM9TucXcRyOvRyeCw0BeLzkDLofaD5SKY7sGfYijiKZZ4sRbmCq9CbJ'
  },
  {
    id: 'party_theme',
    name: 'Party Theme',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC5l7jR9JL2LQZtzB36uAlZfUmUCaxStez2D7du_vkIBfVaq8-Aq8NKhLQjSi-3FGMYAA2d0DNLkJhE2ULHppJ8Dc_JxNp50Es6lD20FqJULGE2AgjNv6Y0B7mxJ7hQVb2DN95adDH6u4kJ558AOzQ8_4S1lS6MTDv0Hk53HfBScRbh5SzqO7nXRPMkp4xxHJvQ7No3L0d3ODgVWlbslmMOmCm2mW2gYoJH5bbjhGT9z5RO_56oWsk0BZ3wx1pDKTicah5X8ZsBUiyb'
  },
  {
    id: 'the_envelope',
    name: 'The Envelope',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBv8CVAXKpSxORZ__hbdUN1vty6aKpEdADvdF2_kNFEJ3VsjqGXfkHkGBljtXnZk7j2Fu2MGrsuZtnJYXLSdNKtfl1FuQZD5ITnXd7g6cc04lZ0jkyIIg8TuXBGPgUs_pHft5FEBazc4lM6Xu6UfkcZ6wWDhlq6w_LUrz9D3n9b5mjQVqSjLyHP3xYH8MP2_qWKiLCQPUyFRi0fKfCbeJr9UdJxjl85DK0PWKLDLce2LjgU9MkEJb5Tryy0JVe5LJ2DU9v6qNMfAflN'
  }
];

const PRE_LOADED_PHOTOS = [
  { id: 'photo1', label: 'Birthday Celebration', url: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=400&auto=format&fit=crop&q=60' },
  { id: 'photo2', label: 'Nature Hike Vacation', url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&auto=format&fit=crop&q=60' },
  { id: 'photo3', label: 'Sunset Sparklers', url: 'https://images.unsplash.com/photo-1517263904008-797480d25147?w=400&auto=format&fit=crop&q=60' },
  { id: 'photo4', label: 'Loyal Dog Mascot', url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&auto=format&fit=crop&q=60' },
];

export default function LabScreen({ onAddToCart, setActiveScreen }: LabScreenProps) {
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedDesignId, setSelectedDesignId] = useState<string>('classic_zenky');
  const [giftMessage, setGiftMessage] = useState<string>('');
  const [photosList, setPhotosList] = useState<string[]>([
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD08N_skfXRAQapvBH3NtARX44ZAoS7m2vlEFHZMfcVq4qEuBX4DpSd3vrwZyDpILbVPgEgYNmHTRKP47aEp68SovFhusESm7kqWdrQwZa4gcpTrJTgmBt2-Uks2tE1SXJHBJmcuO02ibZRI4kwf3ZSJYDQCsFGvy5drDd4GoT08W1Dyb0Nw-Zau_wVXyzkd0hCEI7U454nOfTZWsBvaFC2b7t6jSTvLZ51zh1_M-yrfJuPDbvSyId8zYEYE83eJLOXq3CD3z28T99y'
  ]);
  const [tempRecipient, setTempRecipient] = useState<string>('');
  
  const [tiltAngle, setTiltAngle] = useState({ x: 12, y: -12 });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeBoxDesign = BOX_DESIGNS.find(b => b.id === selectedDesignId) || BOX_DESIGNS[0];

  const handleSuggestMessage = (msg: string) => {
    setGiftMessage(msg);
  };

  const selectPreLoadedPhoto = (url: string) => {
    setPhotosList([url]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        if (uploadEvent.target?.result) {
          setPhotosList([uploadEvent.target.result as string]);
        }
      };
      reader.readAsDataURL(files[0]);
    }
  };

  const handleAddCustomToCart = () => {
    const finalMessage = giftMessage.trim() || 'Dear recipient, wishing you absolute joy and endless happiness!';
    const finalRecipient = tempRecipient.trim() || 'Someone Special';
    
    onAddToCart({
      id: `custom_box_${Date.now()}`,
      type: 'custom',
      title: `Zenky Custom Gifting Box (${activeBoxDesign.name})`,
      price: 39.99,
      quantity: 1,
      image: activeBoxDesign.image,
      boxDesign: activeBoxDesign.name,
      message: `${finalRecipient}: "${finalMessage}"`,
      photoUrl: photosList[0] || 'https://lh3.googleusercontent.com/aida-public/AB6AXuD08N_skfXRAQapvBH3NtARX44ZAoS7m2vlEFHZMfcVq4qEuBX4DpSd3vrwZyDpILbVPgEgYNmHTRKP47aEp68SovFhusESm7kqWdrQwZa4gcpTrJTgmBt2-Uks2tE1SXJHBJmcuO02ibZRI4kwf3ZSJYDQCsFGvy5drDd4GoT08W1Dyb0Nw-Zau_wVXyzkd0hCEI7U454nOfTZWsBvaFC2b7t6jSTvLZ51zh1_M-yrfJuPDbvSyId8zYEYE83eJLOXq3CD3z28T99y'
    });
    
    // Jump straight to Cart to review
    setActiveScreen('cart');
  };

  const advanceStep = () => {
    if (activeStep < 4) {
      setActiveStep((prev) => (prev + 1) as any);
    } else {
      handleAddCustomToCart();
    }
  };

  return (
    <div className="w-full pb-16 px-margin-mobile md:px-margin-desktop">
      {/* Stepper Header */}
      <section className="mb-12 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-2xl">
          <h1 className="font-display text-2xl md:text-3.5xl font-extrabold text-navy-deep mb-2">
            Personalization Lab
          </h1>
          <p className="font-sans text-base text-on-surface-variant-custom italic">
            “Where every box tells a story. Craft yours with love!”
          </p>
        </div>
        
        {/* Animated Mascot Badge */}
        <div className="flex items-center bg-white rounded-full px-6 py-3 shadow-md border border-outline-variant-custom/30 floating-zenky select-none">
          <img 
            alt="Zenky smiling" 
            className="w-10 h-10 mr-3" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfzFsW7gjLeDSdcZKtUOlbMeFBNLhRChZSrEr8rpORAuT4VUZteXXUWzruIKG7yA6VPB7qDr2V4mXltJzyHndUj-iv3_QLWViHvbc83untCslKpnBTpL8W870xDHznMmerNz0B3p-KlVWvVtadTNIXfPUye5SZE4ch9nSzmy5jJwVNJj2CDAN_OlZoZkVS5C-2A8sgmz9MdKXUTVB1GlbCPNNLP9QY5wYH4FWKpptrROmBcbNQLsOFMobcu4VOto3qGWvijiSbEI4-"
            referrerPolicy="no-referrer"
          />
          <span className="font-sans font-extrabold text-xs text-royal-purple uppercase tracking-wider">
            Zenky is helping you!
          </span>
        </div>
      </section>

      {/* Stepper Steps UI */}
      <nav className="flex items-center justify-between max-w-2xl mx-auto mb-12 relative select-none">
        <div className="absolute top-1/2 left-0 w-full h-[3px] bg-neutral-200 -translate-y-1/2 -z-10 rounded-full"></div>
        
        {[1, 2, 3, 4].map((step) => {
          const isActive = activeStep === step;
          const isDone = activeStep > step;
          return (
            <div 
              key={step} 
              onClick={() => setActiveStep(step as any)}
              className="flex flex-col items-center gap-1 cursor-pointer group"
            >
              <div 
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ring-4 ring-white shadow-md transition-all duration-300 ${
                  isActive 
                    ? 'bg-zenky-orange text-white scale-110' 
                    : isDone 
                      ? 'bg-royal-purple text-white' 
                      : 'bg-neutral-300 text-white hover:bg-neutral-400'
                }`}
              >
                {isDone ? '✓' : step}
              </div>
              <span className={`text-[11px] font-extrabold uppercase tracking-widest mt-1 ${
                isActive ? 'text-zenky-orange' : isDone ? 'text-royal-purple' : 'text-neutral-400'
              }`}>
                {step === 1 ? 'Box' : step === 2 ? 'Message' : step === 3 ? 'Photos' : 'Finish'}
              </span>
            </div>
          );
        })}
      </nav>

      {/* Main Builder Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column customization inputs */}
        <div className="lg:col-span-7 space-y-8">
          {/* Step 1: Box design */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant-custom/30 hover:shadow-md transition-shadow">
            <h2 className="font-display text-lg font-black text-navy-deep mb-4 flex items-center gap-2">
              <span className="bg-hot-pink/15 text-hot-pink rounded-xl w-8 h-8 flex items-center justify-center">
                <Gift className="w-4 h-4" />
              </span>
              1. Choose Heartfelt Box Graphic Design
            </h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {BOX_DESIGNS.map((design) => {
                const isSelected = selectedDesignId === design.id;
                return (
                  <button 
                    key={design.id}
                    onClick={() => {
                      setSelectedDesignId(design.id);
                      setActiveStep(1);
                    }}
                    className={`group relative aspect-square rounded-2xl overflow-hidden border-3 bg-neutral-50/50 p-1 hover:scale-105 duration-200 cursor-pointer ${
                      isSelected ? 'border-zenky-orange shadow-lg' : 'border-transparent hover:border-royal-purple'
                    }`}
                  >
                    <img 
                      src={design.image} 
                      alt={design.name} 
                      className="w-full h-full object-cover rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-navy-deep/80 text-white py-2 text-center text-xs font-bold leading-none font-display">
                      {design.name}
                    </div>

                    {isSelected && (
                      <div className="absolute top-3 right-3 bg-zenky-orange text-white rounded-full p-0.5 shadow-md flex items-center justify-center">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Message write */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant-custom/30 hover:shadow-md transition-shadow">
            <h2 className="font-display text-lg font-black text-navy-deep mb-4 flex items-center gap-2">
              <span className="bg-royal-purple/15 text-royal-purple rounded-xl w-8 h-8 flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </span>
              2. Add Card Recipient & Warm Note
            </h2>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[11px] font-extrabold uppercase tracking-widest text-[#8b7265] block">
                  Recipient Name
                </label>
                <input 
                  type="text" 
                  value={tempRecipient}
                  onChange={(e) => {
                    setTempRecipient(e.target.value);
                    if (activeStep !== 2) setActiveStep(2);
                  }}
                  placeholder="e.g. Grandma, Best Friend, Rahul"
                  className="w-full px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-royal-purple text-navy-deep font-sans"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-extrabold uppercase tracking-widest text-[#8b7265] block">
                  Cursive Letter Message
                </label>
                <textarea 
                  value={giftMessage}
                  onChange={(e) => {
                    setGiftMessage(e.target.value);
                    if (activeStep !== 2) setActiveStep(2);
                  }}
                  placeholder="Type your warm heartfelt note here..."
                  className="w-full h-32 rounded-xl border border-neutral-200 outline-none focus:ring-2 focus:ring-royal-purple text-navy-deep font-sans p-4"
                />
              </div>

              {/* Suggestions */}
              <div className="flex flex-wrap gap-2 pt-1 font-sans">
                <button 
                  onClick={() => handleSuggestMessage('Happy Birthday! May your day be filled with warm smiles and joyful discoveries. You deserve the best!')}
                  className="px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold hover:bg-secondary-container transition-colors cursor-pointer"
                >
                  Birthday 🎂
                </button>
                <button 
                  onClick={() => handleSuggestMessage('Thank you so much for everything! Words cannot express how grateful I am for your constant love and kind guidance.')}
                  className="px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold hover:bg-secondary-container transition-colors cursor-pointer"
                >
                  Gratitude 🙏
                </button>
                <button 
                  onClick={() => handleSuggestMessage('Good luck on your brand new journey! May this surprise box kick-off stellar success and wonderful moments ahead.')}
                  className="px-3.5 py-1.5 rounded-full bg-secondary-fixed text-on-secondary-fixed text-xs font-bold hover:bg-secondary-container transition-colors cursor-pointer"
                >
                  New Beginnings ✨
                </button>
              </div>
            </div>
          </div>

          {/* Step 3: Photo Memories */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-outline-variant-custom/30 hover:shadow-md transition-shadow">
            <h2 className="font-display text-lg font-black text-navy-deep mb-4 flex items-center gap-2">
              <span className="bg-zenky-orange/15 text-zenky-orange rounded-xl w-8 h-8 flex items-center justify-center">
                <Camera className="w-4 h-4" />
              </span>
              3. Imprint Photo Memory Inside
            </h2>

            <div className="space-y-4">
              {/* Drag drop area */}
              <div 
                onClick={() => {
                  fileInputRef.current?.click();
                  setActiveStep(3);
                }}
                className="border-2 border-dashed border-neutral-200 hover:border-zenky-orange bg-surface-mist rounded-2xl p-8 text-center cursor-pointer transition-colors group select-none"
              >
                <span className="material-symbols-outlined text-[48px] text-neutral-400 group-hover:text-zenky-orange transition-colors mb-2">
                  cloud_upload
                </span>
                <p className="text-navy-deep font-bold font-display text-sm">Click to upload custom photo</p>
                <p className="text-xs text-neutral-400 mt-1">Supports PNG, JPG, or GIF up to 5MB</p>
                
                <input 
                  type="file" 
                  ref={fileInputRef}
                  className="hidden" 
                  accept="image/*"
                  onChange={handleFileUpload}
                />
              </div>

              {/* Preloaded quick templates cards to make testing delightful */}
              <div className="space-y-2">
                <p className="text-xs font-bold text-neutral-400">
                  Or pick standard stunning demo photographs:
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {PRE_LOADED_PHOTOS.map((photo) => {
                    const isSelected = photosList[0] === photo.url;
                    return (
                      <button 
                        key={photo.id}
                        onClick={() => {
                          selectPreLoadedPhoto(photo.url);
                          setActiveStep(3);
                        }}
                        className={`group relative rounded-xl overflow-hidden aspect-video border-2 bg-white cursor-pointer ${
                          isSelected ? 'border-zenky-orange shadow-md' : 'border-neutral-100 hover:border-neutral-300'
                        }`}
                      >
                        <img 
                          src={photo.url} 
                          alt={photo.label} 
                          className="w-full h-full object-cover group-hover:scale-105 duration-200"
                        />
                        <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="text-[10px] text-white font-bold">{photo.label}</span>
                        </div>
                        {isSelected && (
                          <div className="absolute top-1.5 right-1.5 bg-zenky-orange text-white rounded-full p-0.5">
                            <Check className="w-3 h-3" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Standard Add CTA */}
          <button 
            onClick={advanceStep}
            className="w-full bg-zenky-orange text-white py-4.5 rounded-2xl font-display font-extrabold text-lg shadow-lg hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {activeStep === 4 ? 'Confirm & Insert to Box' : 'Next Step Action'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Right Preview Canvas */}
        <div className="lg:col-span-5 sticky top-28 select-none">
          <div className="bg-navy-deep rounded-[32px] p-6 sm:p-8 shadow-2xl relative overflow-hidden h-[540px] flex flex-col justify-between items-center group">
            {/* Background sparkle vector patterns */}
            <div className="absolute inset-0 opacity-15 pointer-events-none">
              <div className="absolute top-12 left-10 w-4 h-4 bg-joy-yellow rounded-full animate-ping"></div>
              <div className="absolute bottom-16 right-12 w-6 h-6 bg-hot-pink rotate-45 animate-pulse"></div>
              <div className="absolute top-1/2 right-12 w-3 h-3 bg-white rounded-sm"></div>
            </div>

            <div className="w-full flex items-center justify-between z-10">
              <span className="text-[10px] text-surface-mist font-bold uppercase tracking-widest bg-white/10 px-3 py-1 rounded-full">
                Custom card preview
              </span>
              <button 
                onClick={() => setTiltAngle(p => ({ x: p.x === 0 ? 12 : 0, y: p.y === 0 ? -12 : 0 }))}
                className="text-white/60 hover:text-white flex items-center gap-1.5 text-xs bg-white/5 py-1 px-3 rounded-full hover:bg-white/10 cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
                Rotate 3D
              </button>
            </div>

            {/* Simulated 3D Paper Note card display */}
            <div className="relative w-full max-w-[340px] perspective-lg my-auto">
              <motion.div 
                style={{ transform: `rotateY(${tiltAngle.y}deg) rotateX(${tiltAngle.x}deg)` }}
                className="bg-white rounded-2xl p-5 shadow-2xl transform transition-all duration-700 min-h-[350px] flex flex-col justify-between border border-neutral-100"
              >
                {/* Visual Mascot Header */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-1.5">
                    <img 
                      alt="Mini Mascot" 
                      className="w-8 h-8 rounded-full border border-neutral-100 object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6o6DKnW9CUOYgLzH-uo9r3p1lJd8V6Q23kpn_axZIK0_XT-yroTrsRqSaP1K7RrdATP51P8jmFG-hfLlKago4BiyD8yJDvcptTAV3bhWwZD0DnqOZCC3Dd_yV2HyVBc3VSI1VbU50bWmHfVTWD8kgcWiiBqdBEsLdAeCfPXWm6vpUBVo4gUQPshZcOwbXV0fr-vfaVR5sxd_9vYPPvOGSH5oavrjt4E2gK_0unUBwdblWS9Z2s-W6oOq2DUOQXe7YSDgtcU8oBhMC"
                      referrerPolicy="no-referrer"
                    />
                    <span className="font-display font-extrabold text-[11px] text-navy-deep tracking-wider uppercase">
                      Zenky card
                    </span>
                  </div>
                  
                  <div className="w-9 h-9 rounded-full bg-surface-mist flex items-center justify-center border border-neutral-50 shadow-inner">
                    <Heart className="w-4 h-4 text-hot-pink fill-current" />
                  </div>
                </div>

                {/* Picture Area */}
                <div className="relative flex-1 flex flex-col justify-between">
                  <div className="h-40 rounded-xl overflow-hidden bg-neutral-100 relative shadow-inner">
                    {photosList.length > 0 ? (
                      <img 
                        src={photosList[0]} 
                        alt="Custom user upload preview" 
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-surface-mist p-4 text-center">
                        <span className="material-symbols-outlined text-3xl text-neutral-300">
                          center_focus_weak
                        </span>
                        <p className="text-[10px] text-neutral-400 mt-1">Photo slot is waiting...</p>
                      </div>
                    )}
                  </div>

                  {/* Warm custom text with caveat handwriting layout */}
                  <div className="mt-4 flex-1">
                    {tempRecipient && (
                      <p className="font-handwritten text-lg font-bold text-royal-purple leading-none mb-1">
                        Dear {tempRecipient},
                      </p>
                    )}
                    <p className="font-handwritten text-xl text-navy-deep font-bold leading-snug line-clamp-3">
                      {giftMessage.trim() ? `"${giftMessage}"` : '"Your warm custom notes typed in step 2 will appear beautifully handwritten in elegant cursive here..."'}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-dashed border-neutral-100 flex justify-between items-center text-[10px] text-stone-400">
                  <span>UNBOXING BOX</span>
                  <span className="font-display font-extrabold text-zenky-orange uppercase text-xs">
                    ZenkyBox
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Action buttons bottom */}
            <div className="w-full z-10 flex gap-2">
              <button 
                onClick={handleAddCustomToCart}
                className="flex-1 bg-white/10 text-white border border-white/25 py-3 rounded-xl font-display font-extrabold text-xs hover:bg-white/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Eye className="w-4 h-4 text-joy-yellow animate-pulse" />
                Add & Checkout Custom Note!
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
