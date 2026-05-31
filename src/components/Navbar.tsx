import React from 'react';
import { ShoppingBasket } from 'lucide-react';
import { ScreenType } from '../types';

interface NavbarProps {
  activeScreen: ScreenType;
  setActiveScreen: (screen: ScreenType) => void;
  cartCount: number;
}

export default function Navbar({ activeScreen, setActiveScreen, cartCount }: NavbarProps) {
  return (
    <header className="bg-surface-mist shadow-sm sticky top-0 z-[100] border-b border-outline-variant-custom/30">
      <div className="flex justify-between items-center px-margin-mobile md:px-margin-desktop py-3 w-full max-w-container-max mx-auto">
        {/* Brand Logo and Mascot Icon */}
        <div 
          onClick={() => setActiveScreen('home')} 
          className="flex items-center gap-3 cursor-pointer select-none group"
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-zenky-orange bg-white flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
            <img 
              alt="Zenky Mascot" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4smdowieNxr8ubQUG4s4Nzfay7_f-QNo6GdEJ7tRSWgSZrCUmsnEpJlR2boB499-pJgH1jHo1Yv1J9eMwiG5mIgC28A5dGvH79ADcdAFwcElZuPRhOMwkb20InbG9kZRUoKDunC4auRbH37Evp0pZfxnxZTR7PBh7q7Y0ssiKSnzHjj3XLAGIJjLx8Pjacq9s-f9Op_bNd5VWt1bdlCVXmqQppiTV9qu6RjF_wy4KLT9TuhRkOQ9cT1bdXasUngMShjJLk9jA3Y9E"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-display text-2xl font-extrabold text-navy-deep tracking-tight">
            Zenky<span className="text-zenky-orange">Box</span>
          </span>
        </div>

        {/* Desktop Navigation Link Shell */}
        <nav className="hidden md:flex gap-8 items-center">
          <button 
            onClick={() => setActiveScreen('home')}
            className={`font-display text-sm font-bold tracking-wide transition-all hover:text-zenky-orange hover:scale-105 ${
              activeScreen === 'home' ? 'text-zenky-orange' : 'text-navy-deep/70'
            }`}
          >
            Home
          </button>
          <button 
            onClick={() => setActiveScreen('lab')}
            className={`font-display text-sm font-bold tracking-wide transition-all hover:text-zenky-orange hover:scale-105 ${
              activeScreen === 'lab' ? 'text-zenky-orange' : 'text-navy-deep/70'
            }`}
          >
            Lab
          </button>
          <button 
            onClick={() => setActiveScreen('bulk')}
            className={`font-display text-sm font-bold tracking-wide transition-all hover:text-zenky-orange hover:scale-105 ${
              activeScreen === 'bulk' ? 'text-zenky-orange' : 'text-navy-deep/70'
            }`}
          >
            Bulk
          </button>
          <button 
            onClick={() => setActiveScreen('cart')}
            className={`font-display text-sm font-bold tracking-wide transition-all hover:text-zenky-orange hover:scale-105 ${
              activeScreen === 'cart' ? 'text-zenky-orange' : 'text-navy-deep/70'
            }`}
          >
            Cart
          </button>
        </nav>

        {/* Actions - Cart Button */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveScreen('cart')}
            className="relative flex items-center justify-center p-2 rounded-full hover:bg-black/5 transition-all text-zenky-orange hover:scale-105 active:scale-95"
            aria-label="View Shopping Basket"
          >
            <ShoppingBasket className="w-7 h-7" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-hot-pink text-white text-[10px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
