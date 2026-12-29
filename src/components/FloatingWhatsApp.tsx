import React, { useState } from 'react';
import { MessageCircle, X, Phone, ArrowUpRight } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const defaultMessage = encodeURIComponent(
    'Hello Sri Raghavendra Service! I am interested in your commercial cleaning machines (Walk-behind, Ride-on, Road Sweeper). Please share pricing and details.'
  );

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Quick Chat Popup */}
      {isOpen && (
        <div className="mb-3 w-80 bg-[#1a0407] border border-amber-400/60 rounded-2xl shadow-2xl overflow-hidden p-4 space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <div className="flex items-center justify-between border-b border-red-900/80 pb-2.5">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white shadow-md">
                <MessageCircle className="w-4 h-4 fill-white" />
              </div>
              <div>
                <div className="text-xs font-bold text-white">Sri Raghavendra Service</div>
                <div className="text-[10px] text-green-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  <span>Head Office Online · Poonamallee</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-amber-200/70 hover:text-white p-1 rounded-md cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-amber-100/90 leading-relaxed bg-[#120204] p-3 rounded-xl border border-red-900/60">
            👋 Need a quick quote or have questions about our walk-behind scrubbers, ride-on machines, or road sweepers? Chat directly with our engineering desk!
          </p>

          <div className="space-y-2">
            <a
              href={`https://wa.me/919884318569?text=${defaultMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-green-950/40"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Start WhatsApp Chat</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href="tel:+919884318569"
              className="w-full py-2 px-3 rounded-xl bg-red-950/80 hover:bg-red-900 text-amber-200 hover:text-white font-mono text-[11px] flex items-center justify-center gap-1.5 border border-red-800 transition-colors"
            >
              <Phone className="w-3 h-3 text-yellow-400" />
              <span>Or Call: +91 98843 18569</span>
            </a>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      <div className="flex items-center gap-2.5">
        {!isOpen && (
          <span className="hidden sm:inline-block bg-[#160305]/95 border border-amber-400/50 text-amber-100 text-xs font-semibold py-1.5 px-3 rounded-full shadow-lg backdrop-blur-md">
            Need Help? Chat on WhatsApp
          </span>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Chat on WhatsApp"
          className="w-14 h-14 rounded-full bg-gradient-to-tr from-green-600 via-green-500 to-emerald-400 text-white flex items-center justify-center shadow-xl shadow-green-950/60 hover:scale-105 active:scale-95 transition-all cursor-pointer border-2 border-white/20 group"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <div className="relative">
              <MessageCircle className="w-7 h-7 text-white fill-white group-hover:rotate-12 transition-transform" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 border-2 border-[#140305] rounded-full animate-ping" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 border-2 border-[#140305] rounded-full" />
            </div>
          )}
        </button>
      </div>
    </div>
  );
};
