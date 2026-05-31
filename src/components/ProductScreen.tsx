import React, { useState } from 'react';
import { Star, Truck, ShieldCheck, ShoppingCart, ArrowLeft, Plus, Minus, HelpCircle, PackageOpen, Wand2 } from 'lucide-react';
import { GiftBox, ScreenType, CartItem } from '../types';
import { LISTED_BOXES } from './HomeScreen';

interface ProductScreenProps {
  selectedBox?: GiftBox;
  setSelectedBox: (box: GiftBox) => void;
  setActiveScreen: (screen: ScreenType) => void;
  onAddToCart: (item: CartItem) => void;
  onOpenChat: () => void;
}

export default function ProductScreen({ selectedBox, setSelectedBox, setActiveScreen, onAddToCart, onOpenChat }: ProductScreenProps) {
  // Safe fallback if selectedBox is missing
  const currentBox = selectedBox || LISTED_BOXES[0];
  const [quantity, setQuantity] = useState(1);
  const [activeItemDetail, setActiveItemDetail] = useState<string | null>(null);

  // Filter out this box from related boxes list
  const relatedBoxes = LISTED_BOXES.filter(b => b.id !== currentBox.id).slice(0, 3);

  const handleProductAddToCart = () => {
    onAddToCart({
      id: `${currentBox.id}_standard`,
      type: 'standard',
      title: currentBox.title,
      price: currentBox.price,
      quantity: quantity,
      image: currentBox.image,
    });
  };

  const getIconForItemName = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('book') || n.includes('notebook')) return 'menu_book';
    if (n.includes('pen')) return 'edit';
    if (n.includes('bottle') || n.includes('mug')) return 'water_drop';
    if (n.includes('cube') || n.includes('puzzle') || n.includes('toy')) return 'extension';
    if (n.includes('chocolate') || n.includes('treat') || n.includes('sweet')) return 'cake';
    return 'category';
  };

  const getColorClassForItemName = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('book') || n.includes('notebook')) return 'text-zenky-orange';
    if (n.includes('pen')) return 'text-secondary';
    if (n.includes('bottle') || n.includes('mug')) return 'text-tertiary';
    if (n.includes('cube') || n.includes('puzzle') || n.includes('toy')) return 'text-hot-pink';
    return 'text-royal-purple';
  };

  const handleRelatedBoxClick = (box: GiftBox) => {
    setSelectedBox(box);
    setQuantity(1);
    setActiveItemDetail(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full pb-16 px-margin-mobile md:px-margin-desktop">
      {/* Back button and breadcrumbs */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button 
          onClick={() => setActiveScreen('home')}
          className="inline-flex items-center gap-1 text-xs font-bold text-navy-deep/60 hover:text-zenky-orange font-display tracking-widest uppercase cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </button>

        <div className="flex items-center gap-1.5 text-xs font-sans text-navy-deep/50 uppercase tracking-widest font-bold">
          <span>Home</span>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span>Gift Boxes</span>
          <span className="material-symbols-outlined text-sm">chevron_right</span>
          <span className="text-zenky-orange font-black">{currentBox.title}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Side: Product Image Display with floating accents */}
        <div className="lg:col-span-7">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white aspect-square sm:aspect-[4/5] max-h-[580px] w-full border border-neutral-100 flex items-center justify-center select-none">
            <img 
              alt={currentBox.title} 
              className="w-full h-full object-cover" 
              src={currentBox.image}
              referrerPolicy="no-referrer"
            />
            {/* Overlay themed banner standard */}
            <div className="absolute top-6 right-6 bg-royal-purple text-white px-5 py-2 rounded-full font-display font-black text-xs shadow-lg transform -rotate-3 animate-pulse">
              LOTS OF SURPRISES INSIDE!
            </div>
            
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm border border-neutral-100 p-3 rounded-2xl flex items-center gap-2">
              <PackageOpen className="w-5 h-5 text-zenky-orange" />
              <div className="text-left font-sans">
                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest line-height-none">
                  Included Content
                </p>
                <p className="text-xs font-bold text-navy-deep">
                  {currentBox.items.length} Curated Gifting Items
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Product Information */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="bg-hot-pink/10 text-hot-pink font-display font-extrabold text-[10px] uppercase tracking-widest py-1 px-3 rounded-full inline-block">
              Highly Rated
            </span>
            <h1 className="font-display text-3xl md:text-4xl text-navy-deep font-black leading-tight">
              {currentBox.title}
            </h1>
            
            <div className="flex items-center gap-1 text-joy-yellow">
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <Star className="w-5 h-5 fill-current" />
              <span className="text-xs font-bold font-sans text-navy-deep/60 ml-2">
                ({currentBox.reviewsCount} Joyful Reviews)
              </span>
            </div>
          </div>

          <p className="font-sans text-base text-on-surface-variant-custom leading-relaxed">
            {currentBox.description}
          </p>

          {/* Curated Products item detailed overview */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-neutral-100">
            <h3 className="font-display text-sm font-black text-navy-deep mb-3 uppercase tracking-wider">
              Inside the Box
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              {currentBox.items.slice(0, 4).map((itemName) => {
                const icon = getIconForItemName(itemName);
                const colorClass = getColorClassForItemName(itemName);
                const isSelected = activeItemDetail === itemName;
                
                return (
                  <div 
                    key={itemName}
                    onClick={() => setActiveItemDetail(isSelected ? null : itemName)}
                    className={`flex items-center gap-2.5 p-3 rounded-xl border transition-all cursor-pointer ${
                      isSelected 
                        ? 'bg-zenky-orange/5 border-zenky-orange shadow-sm scale-102 font-bold' 
                        : 'bg-surface-mist border-neutral-100 hover:border-zenky-orange'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-lg ${colorClass} font-bold`}>
                      {icon}
                    </span>
                    <span className="font-sans font-bold text-xs text-navy-deep line-clamp-1">
                      {itemName}
                    </span>
                  </div>
                );
              })}
            </div>
            {activeItemDetail && (
              <div className="mt-3 bg-neutral-50 px-4 py-2 rounded-xl text-[11px] font-sans text-navy-deep/75 italic border-l-4 border-zenky-orange">
                💡 <b>{activeItemDetail}:</b> Premium handcrafted visual gifting token, custom formatted for perfect durability and unboxing joy.
              </div>
            )}
            <p className="text-[10px] text-center text-neutral-400 font-sans mt-3">
              Click any item to view magical detail! Total of {currentBox.items.length} items packed nicely.
            </p>
          </div>

          {/* Personalized prompt banner */}
          <div className="bg-primary-fixed-dim/20 rounded-3xl p-5 border-2 border-dashed border-primary-container flex items-center justify-between gap-4">
            <div className="font-sans text-left space-y-1">
              <h4 className="font-display font-extrabold text-navy-deep text-sm leading-tight">
                Make it Yours!
              </h4>
              <p className="text-xs text-on-primary-container/85">
                Add beautiful custom name card and digital photo memory.
              </p>
            </div>
            <button 
              onClick={() => setActiveScreen('lab')}
              className="bg-white text-secondary border border-secondary px-4 py-2.5 rounded-full font-display font-extrabold text-xs hover:bg-royal-purple hover:text-white transition-all hover:scale-105"
            >
              Personalize
            </button>
          </div>

          {/* Quantity selector and checkout add cart actions */}
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center bg-surface-mist rounded-full border border-neutral-200 px-3 py-1 select-none">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="bg-transparent hover:bg-black/5 rounded-full p-1.5 flex items-center justify-center cursor-pointer"
                >
                  <Minus className="w-4 h-4 text-neutral-500" />
                </button>
                <span className="px-5 font-display font-bold text-xl text-navy-deep">
                  {quantity}
                </span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="bg-transparent hover:bg-black/5 rounded-full p-1.5 flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4 text-neutral-500" />
                </button>
              </div>

              <div className="font-display font-black text-3xl text-navy-deep">
                $ {(currentBox.price * quantity).toFixed(2)}
              </div>
            </div>

            <button 
              onClick={handleProductAddToCart}
              className="w-full bg-zenky-orange text-white py-4 rounded-2xl font-display font-black text-md shadow-lg shadow-zenky-orange/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5" />
              Add to Basket
            </button>

            <div className="flex items-center justify-center gap-6 pt-1">
              <div className="flex items-center gap-1.5 text-navy-deep/60 text-xs font-sans font-bold">
                <Truck className="w-4 h-4 text-zenky-orange shrink-0" />
                <span>Fast Express Delivery</span>
              </div>
              <div className="flex items-center gap-1.5 text-navy-deep/60 text-xs font-sans font-bold">
                <ShieldCheck className="w-4 h-4 text-royal-purple shrink-0" />
                <span>Zenky certified Box</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Suggested and Related boxes list */}
      <section className="mt-16 pt-8 border-t border-neutral-100">
        <h2 className="font-display text-xl font-black text-navy-deep mb-6 flex items-center gap-3">
          <span className="w-2 h-6 bg-zenky-orange rounded-full"></span>
          More Gifting Magic to Reveal
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {relatedBoxes.map((box) => (
            <div 
              key={box.id}
              onClick={() => handleRelatedBoxClick(box)}
              className="group bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-44 overflow-hidden">
                <img 
                  src={box.image} 
                  alt={box.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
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
                  className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-zenky-orange text-white flex items-center justify-center shadow-md transform group-hover:rotate-90 duration-300 cursor-pointer"
                >
                  <Plus className="w-4 h-4 font-bold" />
                </button>
              </div>

              <div className="p-4 flex flex-col justify-between">
                <h4 className="font-display font-bold text-navy-deep text-sm line-clamp-1">
                  {box.title}
                </h4>
                <div className="flex items-center justify-between mt-2 pt-2 border-t border-neutral-50">
                  <span className="font-display font-medium text-xs text-neutral-400">
                    {box.category}
                  </span>
                  <span className="font-display font-bold text-sm text-zenky-orange">
                    ${box.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {/* Prompt card to Ask Zenky */}
          <div className="bg-royal-purple rounded-3xl p-6 flex flex-col justify-between text-white relative overflow-hidden group shadow-md border border-royal-purple">
            <div className="relative z-10 space-y-1">
              <h3 className="font-display text-lg font-black leading-tight">
                Can't decide?
              </h3>
              <p className="text-white/80 font-sans text-xs">
                Zenky the Mascot can assist you to pick the absolute ideal note or themed items package!
              </p>
            </div>
            <button 
              onClick={onOpenChat}
              className="relative z-10 mt-4 bg-joy-yellow text-navy-deep font-display font-extrabold text-xs py-3 rounded-xl hover:scale-105 transition-all cursor-pointer leading-none text-center"
            >
              Ask Mascot Zenky
            </button>
            <div className="absolute -bottom-10 -right-10 opacity-15 transform group-hover:scale-110 duration-500">
              <span className="material-symbols-outlined text-[150px] fill-current">
                card_giftcard
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
