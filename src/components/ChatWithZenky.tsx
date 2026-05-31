import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, Sparkles, X, Bot, Compass, Plus, User } from 'lucide-react';
import { ChatMessage } from '../types';

interface ChatWithZenkyProps {
  isOpen: boolean;
  onOpenStateChange: (open: boolean) => void;
}

export default function ChatWithZenky({ isOpen, onOpenStateChange }: ChatWithZenkyProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'zenky',
      text: "Hey there! I'm Zenky, your friendly box mascot! 🎁 I'm here to help you craft the absolute perfect custom note card, find delightful gift ideas, or organize wholesale orders. What are we celebrating today? ✨",
      timestamp: new Date()
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading, isOpen]);

  const sendMessageToGemini = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputVal('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: messages.map(m => ({ sender: m.sender, text: m.text })) })
      });

      if (!response.ok) {
        throw new Error('Endpoint communication failure');
      }

      const data = await response.json();
      const zenkyResponse: ChatMessage = {
        id: `znk_${Date.now()}`,
        sender: 'zenky',
        text: data.reply || "A box full of joy and wonders! Let's try that again. 🎁✨",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, zenkyResponse]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: `err_${Date.now()}`,
        sender: 'zenky',
        text: "Oh no, my magic box lid is a bit tight right now! 📦 Make sure you have a real GEMINI_API_KEY set in your Secrets panel, and try again in a moment! ✨",
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handlePresetSelect = (text: string) => {
    sendMessageToGemini(text);
  };

  return (
    <>
      {/* Floating Action Button (FAB) */}
      <div className="fixed bottom-24 right-5 md:right-10 z-[110] select-none scale-100">
        <button 
          onClick={() => onOpenStateChange(!isOpen)}
          className="bg-zenky-orange text-white flex items-center gap-2.5 pl-4 pr-5 py-3.5 rounded-full shadow-2xl hover:scale-105 active:scale-95 duration-200 cursor-pointer"
        >
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-zenky-orange overflow-hidden">
            <img 
              alt="Zenky Face" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfzFsW7gjLeDSdcZKtUOlbMeFBNLhRChZSrEr8rpORAuT4VUZteXXUWzruIKG7yA6VPB7qDr2V4mXltJzyHndUj-iv3_QLWViHvbc83untCslKpnBTpL8W870xDHznMmerNz0B3p-KlVWvVtadTNIXfPUye5SZE4ch9nSzmy5jJwVNJj2CDAN_OlZoZkVS5C-2A8sgmz9MdKXUTVB1GlbCPNNLP9QY5wYH4FWKpptrROmBcbNQLsOFMobcu4VOto3qGWvijiSbEI4-"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-display font-black text-sm tracking-wide">
            Chat with Zenky
          </span>
        </button>
      </div>

      {/* Slide-out Chat Panel overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop click dismiss under md */}
            <div 
              onClick={() => onOpenStateChange(false)}
              className="fixed inset-0 bg-black/15 z-[150] md:hidden cursor-pointer"
            ></div>

            <motion.div 
              initial={{ y: 80, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 50, opacity: 0, scale: 0.95 }}
              className="fixed bottom-6 right-5 max-w-[390px] w-[95%] h-[530px] rounded-3xl bg-white shadow-2xl z-[200] flex flex-col justify-between overflow-hidden border border-neutral-100"
            >
              {/* Chat Header */}
              <div className="bg-navy-deep text-white px-5 py-4 flex items-center justify-between border-b border-white/10 select-none">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img 
                      alt="Zenky Mascot Chat avatar" 
                      className="w-10 h-10 rounded-full border border-white/20 object-cover" 
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfzFsW7gjLeDSdcZKtUOlbMeFBNLhRChZSrEr8rpORAuT4VUZteXXUWzruIKG7yA6VPB7qDr2V4mXltJzyHndUj-iv3_QLWViHvbc83untCslKpnBTpL8W870xDHznMmerNz0B3p-KlVWvVtadTNIXfPUye5SZE4ch9nSzmy5jJwVNJj2CDAN_OlZoZkVS5C-2A8sgmz9MdKXUTVB1GlbCPNNLP9QY5wYH4FWKpptrROmBcbNQLsOFMobcu4VOto3qGWvijiSbEI4-"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-navy-deep rounded-full"></span>
                  </div>
                  <div className="text-left">
                    <h4 className="font-display font-black text-sm tracking-wide leading-none">
                      Zenky the Mascot
                    </h4>
                    <span className="text-[10px] text-emerald-400 font-bold tracking-wider uppercase leading-none">
                      Active Gifting Guide
                    </span>
                  </div>
                </div>

                <button 
                  onClick={() => onOpenStateChange(false)}
                  className="p-1 px-1.5 rounded-full hover:bg-white/10 text-white/70 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Chat Messages flow */}
              <div className="flex-1 bg-surface-mist p-4 pb-2 overflow-y-auto space-y-4 font-sans text-xs">
                {messages.map((m) => {
                  const isZenky = m.sender === 'zenky';
                  return (
                    <div 
                      key={m.id} 
                      className={`flex gap-2 text-left ${isZenky ? 'justify-start' : 'justify-end'}`}
                    >
                      {isZenky && (
                        <div className="w-7 h-7 rounded-full bg-white overflow-hidden border border-neutral-100 flex items-center justify-center shrink-0">
                          <img 
                            alt="Zenky" 
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfzFsW7gjLeDSdcZKtUOlbMeFBNLhRChZSrEr8rpORAuT4VUZteXXUWzruIKG7yA6VPB7qDr2V4mXltJzyHndUj-iv3_QLWViHvbc83untCslKpnBTpL8W870xDHznMmerNz0B3p-KlVWvVtadTNIXfPUye5SZE4ch9nSzmy5jJwVNJj2CDAN_OlZoZkVS5C-2A8sgmz9MdKXUTVB1GlbCPNNLP9QY5wYH4FWKpptrROmBcbNQLsOFMobcu4VOto3qGWvijiSbEI4-"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                      
                      <div className={`p-3.5 rounded-2xl max-w-[80%] leading-relaxed ${
                        isZenky 
                          ? 'bg-white text-navy-deep shadow-sm rounded-tl-none border border-neutral-100' 
                          : 'bg-zenky-orange text-white rounded-tr-none shadow-sm'
                      }`}>
                        {m.text}
                      </div>
                    </div>
                  );
                })}

                {loading && (
                  <div className="flex gap-2 justify-start items-center">
                    <div className="w-7 h-7 rounded-full bg-white overflow-hidden border border-neutral-100 flex items-center justify-center">
                      <img 
                        alt="Zenky Loading" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfzFsW7gjLeDSdcZKtUOlbMeFBNLhRChZSrEr8rpORAuT4VUZteXXUWzruIKG7yA6VPB7qDr2V4mXltJzyHndUj-iv3_QLWViHvbc83untCslKpnBTpL8W870xDHznMmerNz0B3p-KlVWvVtadTNIXfPUye5SZE4ch9nSzmy5jJwVNJj2CDAN_OlZoZkVS5C-2A8sgmz9MdKXUTVB1GlbCPNNLP9QY5wYH4FWKpptrROmBcbNQLsOFMobcu4VOto3qGWvijiSbEI4-"
                        className="w-full h-full object-cover animate-spin"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="p-3 bg-white text-[#fff] shadow-sm rounded-2xl rounded-tl-none border border-neutral-100 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                      <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions shelf */}
              <div className="bg-surface-mist px-4 py-2 border-t border-neutral-100 select-none overflow-x-auto whitespace-nowrap hide-scrollbar flex gap-2">
                <button 
                  onClick={() => handlePresetSelect('Write a beautiful card message for my sister birthday! 🎂')}
                  className="bg-white border border-neutral-200 text-navy-deep px-3 py-1.5 rounded-full hover:border-zenky-orange text-[10px] font-bold cursor-pointer shrink-0"
                >
                  sister birthday card 🎂
                </button>
                <button 
                  onClick={() => handlePresetSelect('What items should I pack for a 12-year old child box? 🧸')}
                  className="bg-white border border-neutral-200 text-navy-deep px-3 py-1.5 rounded-full hover:border-zenky-orange text-[10px] font-bold cursor-pointer shrink-0"
                >
                  kids gift suggestions 🧸
                </button>
                <button 
                  onClick={() => handlePresetSelect('Could you write an elegant thank you note for my boss? 🏢')}
                  className="bg-white border border-neutral-200 text-navy-deep px-3 py-1.5 rounded-full hover:border-zenky-orange text-[10px] font-bold cursor-pointer shrink-0"
                >
                  corporate note 🏢
                </button>
              </div>

              {/* Input section */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessageToGemini(inputVal);
                }}
                className="bg-white p-3.5 border-t border-neutral-100 flex items-center gap-2"
              >
                <input 
                  type="text"
                  required
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Ask Zenky anything about Gifting..."
                  className="flex-1 font-sans rounded-xl bg-surface-mist p-3 text-navy-deep outline-none focus:ring-2 focus:ring-royal-purple border border-neutral-200 text-xs"
                />
                <button 
                  type="submit"
                  disabled={loading}
                  className="bg-zenky-orange hover:bg-secondary text-white p-3 rounded-xl shadow-md transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
