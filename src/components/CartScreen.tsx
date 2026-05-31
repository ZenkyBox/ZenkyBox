import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Trash2, Tag, Gift, FileText, ArrowLeft, Heart, CheckCircle2, Navigation } from 'lucide-react';
import { CartItem, ScreenType } from '../types';

interface CartScreenProps {
  cartItems: CartItem[];
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  setActiveScreen: (screen: ScreenType) => void;
}

export default function CartScreen({ cartItems, onRemoveItem, onClearCart, setActiveScreen }: CartScreenProps) {
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [checkoutReceiptId, setCheckoutReceiptId] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);

  const subTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shippingFee = subTotal > 60 || subTotal === 0 ? 0 : 5.99;
  const promoValue = subTotal * promoDiscount;
  const finalTotal = subTotal + shippingFee - promoValue;

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPromo = promoCode.trim().toUpperCase();
    if (cleanPromo === 'JOY30') {
      setAppliedPromo('JOY30 (30% Gifting Discount)');
      setPromoDiscount(0.30);
      setPromoCode('');
    } else if (cleanPromo === 'ZENKY') {
      setAppliedPromo('ZENKY (10% Mascot Discount)');
      setPromoDiscount(0.10);
      setPromoCode('');
    }
  };

  const handleTriggerCheckout = () => {
    if (cartItems.length === 0) return;
    setCheckoutReceiptId(`ZKB-${Math.floor(100000 + Math.random() * 900000)}`);
    setCheckoutSuccess(true);
  };

  return (
    <div className="w-full pb-16 px-margin-mobile md:px-margin-desktop text-navy-deep">
      <AnimatePresence mode="wait">
        {!checkoutSuccess ? (
          <motion.div 
            key="cart-main"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left"
          >
            {/* Left Items Column */}
            <div className="lg:col-span-8 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
                <h1 className="font-display text-2xl md:text-3xl font-black">
                  Gifting Basket ({cartItems.length})
                </h1>
                {cartItems.length > 0 && (
                  <button 
                    onClick={onClearCart}
                    className="text-xs font-bold text-neutral-400 hover:text-red-500 font-sans cursor-pointer uppercase tracking-wider"
                  >
                    Clear All
                  </button>
                )}
              </div>

              {cartItems.length === 0 ? (
                <div className="py-16 text-center bg-white rounded-[32px] border border-neutral-100 shadow-sm p-8 select-none">
                  <span className="material-symbols-outlined text-[72px] text-neutral-300 animate-bounce">
                    shopping_basket
                  </span>
                  <p className="font-display font-extrabold text-lg mt-4 text-navy-deep">
                    Your Gifting Basket is Empty!
                  </p>
                  <p className="text-xs text-neutral-400 font-sans max-w-xs mx-auto mt-1 mb-6">
                    Nothing selected yet. Design a personalized note card or browse our pre-assembled themed sets!
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button 
                      onClick={() => setActiveScreen('home')}
                      className="px-6 py-3 bg-zenky-orange text-white font-display font-medium text-xs rounded-xl hover:scale-105 transition-all cursor-pointer"
                    >
                      Browse Gift Sets
                    </button>
                    <button 
                      onClick={() => setActiveScreen('lab')}
                      className="px-6 py-3 border border-royal-purple text-royal-purple font-display font-medium text-xs rounded-xl hover:bg-royal-purple/5 transition-all cursor-pointer"
                    >
                      Personalization Lab
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div 
                      key={item.id}
                      className="bg-white rounded-3xl p-5 border border-neutral-100 shadow-sm flex flex-col sm:flex-row gap-5 items-start justify-between hover:shadow-md duration-200"
                    >
                      <div className="flex flex-col sm:flex-row gap-4 items-start flex-1 w-full">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-neutral-100 shrink-0 border select-none">
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        
                        <div className="space-y-2 text-left flex-1">
                          <div>
                            <span className="text-[10px] tracking-widest uppercase font-black text-hot-pink pl-0.5">
                              {item.type === 'custom' ? 'Personalized Lab Box' : 'Curated Assembly'}
                            </span>
                            <h3 className="font-display font-black text-sm sm:text-base text-navy-deep leading-tight mt-0.5">
                              {item.title}
                            </h3>
                          </div>

                          {/* Custom elements visual rendering */}
                          {item.type === 'custom' && (
                            <div className="bg-surface-mist p-3.5 rounded-xl border border-neutral-100 space-y-2 font-sans text-xs">
                              {item.message && (
                                <div className="flex items-start gap-2">
                                  <FileText className="w-3.5 h-3.5 text-royal-purple shrink-0 mt-0.5" />
                                  <p className="text-[11px] text-navy-deep leading-relaxed italic">
                                    {item.message}
                                  </p>
                                </div>
                              )}
                              
                              {item.photoUrl && (
                                <div className="flex items-center gap-2 pt-1 border-t border-neutral-50">
                                  <span className="material-symbols-outlined text-sm text-zenky-orange">photo_library</span>
                                  <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                                    Heartfelt photograph attached
                                  </span>
                                </div>
                              )}
                            </div>
                          )}

                          <div className="flex items-center gap-4 text-xs font-bold text-neutral-400">
                            <span>Quantity: {item.quantity}</span>
                            <span>•</span>
                            <span className="text-navy-deep">${item.price.toFixed(2)} each</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex sm:flex-col justify-between items-center sm:items-end w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-0 border-neutral-50">
                        <span className="font-display font-black text-lg text-zenky-orange">
                          ${(item.price * item.quantity).toFixed(2)}
                        </span>
                        
                        <button 
                          onClick={() => onRemoveItem(item.id)}
                          className="mt-2 text-neutral-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full cursor-pointer transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Right Summary Column */}
            <div className="lg:col-span-4 sticky top-28 select-none">
              <div className="bg-white rounded-[32px] p-6 border border-neutral-100 shadow-xl space-y-6">
                <h3 className="font-display font-black text-md sm:text-lg border-b border-neutral-100 pb-3">
                  Summary Cost Setup
                </h3>

                {/* Subtotals listings */}
                <div className="space-y-3 font-sans text-xs font-bold text-navy-deep/75">
                  <div className="flex justify-between">
                    <span>Items Subtotal</span>
                    <span className="text-navy-deep">${subTotal.toFixed(2)}</span>
                  </div>
                  
                  {appliedPromo && (
                    <div className="flex justify-between text-emerald-600">
                      <span>{appliedPromo}</span>
                      <span>-${promoValue.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Express Delivery</span>
                    <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex justify-between items-center text-sm font-display font-black text-navy-deep">
                    <span className="text-base">Grand Total</span>
                    <span className="text-2xl text-zenky-orange">${finalTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Promotional banner code block */}
                {cartItems.length > 0 && (
                  <form onSubmit={handleApplyPromo} className="flex gap-2 font-sans pt-1">
                    <input 
                      type="text" 
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      placeholder="JOY30 or ZENKY"
                      className="flex-1 bg-surface-mist rounded-xl px-4 py-3 outline-none border focus:ring-2 focus:ring-royal-purple text-xs text-navy-deep placeholder-stone-400 font-bold uppercase"
                    />
                    <button 
                      type="submit"
                      className="bg-navy-deep text-white px-4 rounded-xl text-xs font-display font-extrabold cursor-pointer hover:bg-royal-purple transition-colors shrink-0"
                    >
                      Apply Code
                    </button>
                  </form>
                )}

                <button 
                  onClick={handleTriggerCheckout}
                  disabled={cartItems.length === 0}
                  className="w-full bg-zenky-orange text-white py-4 rounded-2xl font-display font-black text-md shadow-lg shadow-zenky-orange/15 hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:pointer-events-none transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Proceed to Checkout
                </button>

                <div className="bg-surface-container-low p-4 rounded-2xl text-left border border-outline-variant-custom/30 space-y-2">
                  <div className="flex items-center gap-2 text-royal-purple">
                    <Tag className="w-4 h-4" />
                    <span className="font-display font-extrabold text-[11px] uppercase tracking-wider">
                      Promo Codes Available:
                    </span>
                  </div>
                  <ul className="text-[10px] space-y-1 text-on-surface-variant-custom font-sans font-bold">
                    <li>• Use <span className="bg-white px-1 border rounded text-zenky-orange uppercase">JOY30</span> for <b>30% OFF</b> all custom items!</li>
                    <li>• Use <span className="bg-white px-1 border rounded text-zenky-orange uppercase">ZENKY</span> for <b>10% OFF</b> mascot special items!</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="checkout-card"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="max-w-xl mx-auto bg-white rounded-[40px] shadow-2xl p-8 border border-neutral-100 space-y-6 text-center select-none"
          >
            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-500/20 shadow-inner">
              <CheckCircle2 className="w-8 h-8 fill-current text-white bg-emerald-500 rounded-full" />
            </div>

            <h2 className="font-display text-2xl md:text-3xl font-black">
              Simulated Gifting Order Placed!
            </h2>
            <p className="font-sans text-sm text-neutral-500 max-w-md mx-auto leading-relaxed">
              Yay! Mascot Zenky is busy packaging your surprise selections right now. Your personalized heavy-stock message cards are being custom-printed with premium layout styling!
            </p>

            {/* Receipt layout container */}
            <div className="bg-surface-mist p-5 rounded-3xl border text-left font-sans text-xs space-y-3">
              <div className="flex justify-between items-center pb-2 border-b">
                <span className="text-stone-400 font-bold uppercase tracking-wider">Transaction Id</span>
                <span className="font-mono font-black text-navy-deep">{checkoutReceiptId}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-stone-400 font-bold">Destination Address</span>
                <span className="font-medium text-navy-deep text-right">Express recipient dispatch</span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t text-sm font-display font-black">
                <span>Final Paid Amount</span>
                <span className="text-zenky-orange text-lg">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <button 
                onClick={() => {
                  onClearCart();
                  setCheckoutSuccess(false);
                  setActiveScreen('home');
                }}
                className="px-6 py-3.5 bg-navy-deep text-white font-display font-extrabold text-xs rounded-xl hover:bg-neutral-800 transition-colors cursor-pointer flex-1"
              >
                Return to Home Screen
              </button>
              
              <button 
                onClick={() => {
                  onClearCart();
                  setCheckoutSuccess(false);
                  setActiveScreen('lab');
                }}
                className="px-6 py-3.5 border border-royal-purple text-royal-purple font-display font-extrabold text-xs rounded-xl hover:bg-purple-50 transition-colors cursor-pointer flex-1"
              >
                Build Another Card
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
