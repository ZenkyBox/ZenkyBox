import React from 'react';
import { Home, Lightbulb, Briefcase, User } from 'lucide-react';
import { ScreenType } from '../types';

interface BottomNavProps {
  activeScreen: ScreenType;
  setActiveScreen: (screen: ScreenType) => void;
}

export default function BottomNav({ activeScreen, setActiveScreen }: BottomNavProps) {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-[99] flex justify-around items-center h-20 pb-safe bg-white border-t border-outline-variant-custom shadow-lg rounded-t-2xl">
      <button 
        onClick={() => setActiveScreen('home')}
        className={`flex flex-col items-center justify-center w-20 py-1 transition-all ${
          activeScreen === 'home' 
            ? 'bg-primary-fixed text-on-primary-fixed rounded-full font-bold px-4' 
            : 'text-on-surface-variant'
        }`}
      >
        <Home className={`w-6 h-6 ${activeScreen === 'home' ? 'fill-current' : ''}`} />
        <span className="font-sans text-[11px] font-bold mt-1">Home</span>
      </button>

      <button 
        onClick={() => setActiveScreen('lab')}
        className={`flex flex-col items-center justify-center w-20 py-1 transition-all ${
          activeScreen === 'lab' 
            ? 'bg-primary-fixed text-on-primary-fixed rounded-full font-bold px-4' 
            : 'text-on-surface-variant'
        }`}
      >
        <Lightbulb className={`w-6 h-6 ${activeScreen === 'lab' ? 'fill-current' : ''}`} />
        <span className="font-sans text-[11px] font-bold mt-1">Lab</span>
      </button>

      <button 
        onClick={() => setActiveScreen('bulk')}
        className={`flex flex-col items-center justify-center w-20 py-1 transition-all ${
          activeScreen === 'bulk' 
            ? 'bg-primary-fixed text-on-primary-fixed rounded-full font-bold px-4' 
            : 'text-on-surface-variant'
        }`}
      >
        <Briefcase className={`w-6 h-6 ${activeScreen === 'bulk' ? 'fill-current' : ''}`} />
        <span className="font-sans text-[11px] font-bold mt-1">Bulk</span>
      </button>

      <button 
        onClick={() => setActiveScreen('cart')}
        className={`flex flex-col items-center justify-center w-20 py-1 transition-all ${
          activeScreen === 'cart' 
            ? 'bg-primary-fixed text-on-primary-fixed rounded-full font-bold px-4' 
            : 'text-on-surface-variant'
        }`}
      >
        <User className={`w-6 h-6 ${activeScreen === 'cart' ? 'fill-current' : ''}`} />
        <span className="font-sans text-[11px] font-bold mt-1">Cart</span>
      </button>
    </nav>
  );
}
