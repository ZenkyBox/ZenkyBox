import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import HomeScreen, { LISTED_BOXES } from './components/HomeScreen';
import LabScreen from './components/LabScreen';
import ProductScreen from './components/ProductScreen';
import BulkScreen from './components/BulkScreen';
import CartScreen from './components/CartScreen';
import ChatWithZenky from './components/ChatWithZenky';
import { ScreenType, CartItem, GiftBox } from './types';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenType>('home');
  const [selectedBox, setSelectedBox] = useState<GiftBox>(LISTED_BOXES[0]);
  const [cartCount, setCartCount] = useState(0);
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem('zenkybox_cart');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });
  
  const [chatOpen, setChatOpen] = useState(false);

  // Sync cart counter and storage
  useEffect(() => {
    localStorage.setItem('zenkybox_cart', JSON.stringify(cartItems));
    const totalCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
    setCartCount(totalCount);
  }, [cartItems]);

  const handleAddToCart = (newItem: CartItem) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex((item) => item.id === newItem.id);
      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += newItem.quantity;
        return next;
      }
      return [...prev, newItem];
    });

    // Provide micro feedback and slide to the Cart screen
    setActiveScreen('cart');
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenMascotChat = () => {
    setChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col justify-between">
      {/* Dynamic Header Navbar */}
      <Navbar 
        activeScreen={activeScreen} 
        setActiveScreen={setActiveScreen} 
        cartCount={cartCount} 
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full flex flex-col">
        <div className="w-full max-w-7xl mx-auto py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScreen + (activeScreen === 'product' ? selectedBox.id : '')}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="w-full flex-1"
            >
              {activeScreen === 'home' && (
                <HomeScreen 
                  setActiveScreen={setActiveScreen} 
                  setSelectedBox={setSelectedBox}
                  onAddToCart={handleAddToCart}
                />
              )}

              {activeScreen === 'lab' && (
                <LabScreen 
                  onAddToCart={handleAddToCart}
                  setActiveScreen={setActiveScreen}
                />
              )}

              {activeScreen === 'product' && (
                <ProductScreen 
                  selectedBox={selectedBox} 
                  setSelectedBox={setSelectedBox}
                  setActiveScreen={setActiveScreen}
                  onAddToCart={handleAddToCart}
                  onOpenChat={handleOpenMascotChat}
                />
              )}

              {activeScreen === 'bulk' && (
                <BulkScreen />
              )}

              {activeScreen === 'cart' && (
                <CartScreen 
                  cartItems={cartItems}
                  onRemoveItem={handleRemoveItem}
                  onClearCart={handleClearCart}
                  setActiveScreen={setActiveScreen}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Elegant Standard footer design */}
      <footer className="bg-surface-mist border-t border-outline-variant-custom/30 text-navy-deep py-8 text-center pb-28 md:pb-8 font-sans select-none">
        <div className="max-w-7xl mx-auto px-6 space-y-3">
          <div className="flex justify-center items-center gap-2">
            <div className="w-6 h-6 rounded-full overflow-hidden border border-zenky-orange">
              <img 
                alt="Zenky Icon" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4smdowieNxr8ubQUG4s4Nzfay7_f-QNo6GdEJ7tRSWgSZrCUmsnEpJlR2boB499-pJgH1jHo1Yv1J9eMwiG5mIgC28A5dGvH79ADcdAFwcElZuPRhOMwkb20InbG9kZRUoKDunC4auRbH37Evp0pZfxnxZTR7PBh7q7Y0ssiKSnzHjj3XLAGIJjLx8Pjacq9s-f9Op_bNd5VWt1bdlCVXmqQppiTV9qu6RjF_wy4KLT9TuhRkOQ9cT1bdXasUngMShjJLk9jA3Y9E"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="font-display font-black text-sm text-navy-deep">
              Zenky<span className="text-zenky-orange">Box</span> Gifting Studio
            </span>
          </div>
          <p className="text-[11px] text-neutral-400">
            © {new Date().getFullYear()} ZenkyBox Corporate and Educational Gifting Co. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* Floating Mascot Interactive Chatbot */}
      <ChatWithZenky 
        isOpen={chatOpen} 
        onOpenStateChange={setChatOpen} 
      />

      {/* Sticky Bottom Navigation for Mobile Device Sizes */}
      <BottomNav 
        activeScreen={activeScreen} 
        setActiveScreen={setActiveScreen} 
      />
    </div>
  );
}
