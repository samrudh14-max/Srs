import React, { useState } from 'react';
import { Menu, X, ArrowUpRight, Phone, ShoppingCart, MessageCircle } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (machineId?: string) => void;
  onOpenBuyModal: (machineId?: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking, onOpenBuyModal, onNavigateSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigateSection(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#180407]/95 backdrop-blur-md border-b border-red-900/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-6 h-20">
          {/* Zone 1: Single text element Brand wordmark */}
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, 'hero')}
            className="text-lg sm:text-xl font-bold tracking-tight text-white flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-400 via-yellow-400 to-amber-500 flex items-center justify-center text-red-950 shadow-lg shadow-amber-500/25 group-hover:shadow-yellow-400/50 transition-all font-mono font-black text-sm">
              SRS
            </div>
            <span>SRI RAGHAVENDRA <span className="text-yellow-400 font-medium">SERVICE</span></span>
          </a>

          {/* Zone 2: 4-5 clean single-line nav links */}
          <nav className="hidden xl:flex items-center gap-7 text-sm font-medium text-amber-100/80">
            <a
              href="#fleet"
              onClick={(e) => handleLinkClick(e, 'fleet')}
              className="hover:text-yellow-400 transition-colors whitespace-nowrap shrink-0"
            >
              Cleaning Machinery
            </a>
            <a
              href="#interactive-demo"
              onClick={(e) => handleLinkClick(e, 'interactive-demo')}
              className="hover:text-yellow-400 transition-colors whitespace-nowrap shrink-0"
            >
              Machine Tester
            </a>
            <a
              href="#roi-calculator"
              onClick={(e) => handleLinkClick(e, 'roi-calculator')}
              className="hover:text-yellow-400 transition-colors whitespace-nowrap shrink-0"
            >
              Cost Calculator
            </a>
            <a
              href="#case-studies"
              onClick={(e) => handleLinkClick(e, 'case-studies')}
              className="hover:text-yellow-400 transition-colors whitespace-nowrap shrink-0"
            >
              Client Results
            </a>
            <a
              href="#specs"
              onClick={(e) => handleLinkClick(e, 'specs')}
              className="hover:text-yellow-400 transition-colors whitespace-nowrap shrink-0"
            >
              AMC & Spares
            </a>
          </nav>

          {/* Zone 3: Actions */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href="https://wa.me/919884318569?text=Hello%20Sri%20Raghavendra%20Service%2C%20I%20am%20interested%20in%20your%20commercial%20cleaning%20machinery."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-green-400 hover:text-green-300 flex items-center gap-1.5 transition-colors px-2.5 py-1.5 rounded-lg bg-green-950/40 border border-green-800/60"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-green-400" />
              <span>WhatsApp</span>
            </a>

            <a
              href="tel:+919884318569"
              className="text-xs font-mono text-amber-200/90 hover:text-yellow-300 flex items-center gap-1.5 transition-colors pr-1"
            >
              <Phone className="w-3.5 h-3.5 text-yellow-400" />
              <span>+91 98843 18569</span>
            </a>

            <button
              onClick={() => onOpenBuyModal()}
              className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-red-950/90 hover:bg-red-900 border border-yellow-400/60 rounded-lg shadow-sm hover:border-yellow-400 transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
            >
              <ShoppingCart className="w-3.5 h-3.5 text-yellow-400" />
              <span>Buy Machine</span>
            </button>

            <button
              onClick={() => onOpenBooking()}
              className="px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-300 rounded-lg shadow-lg shadow-amber-500/25 transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-95 cursor-pointer"
            >
              <span>Book Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-red-950" />
            </button>
          </div>

          {/* Mobile buttons */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenBuyModal()}
              className="px-3 py-1.5 text-xs font-bold text-white bg-red-950 border border-yellow-400/60 rounded-md whitespace-nowrap shrink-0 flex items-center gap-1"
            >
              <ShoppingCart className="w-3 h-3 text-yellow-400" />
              <span>Buy</span>
            </button>
            <button
              onClick={() => onOpenBooking()}
              className="px-3 py-1.5 text-xs font-bold text-red-950 bg-yellow-400 rounded-md whitespace-nowrap shrink-0 shadow-sm"
            >
              Demo
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-amber-200 hover:text-white rounded-lg hover:bg-red-950 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-red-900 bg-[#180407]/98 px-4 pt-3 pb-6 space-y-3">
          <nav className="flex flex-col space-y-2 text-sm font-medium text-amber-100">
            <a
              href="#fleet"
              onClick={(e) => handleLinkClick(e, 'fleet')}
              className="px-3 py-2 rounded-md hover:bg-red-950 hover:text-yellow-400 transition-colors"
            >
              Cleaning Machinery (Walk-Behind, Ride-On, Road Sweeper)
            </a>
            <a
              href="#interactive-demo"
              onClick={(e) => handleLinkClick(e, 'interactive-demo')}
              className="px-3 py-2 rounded-md hover:bg-red-950 hover:text-yellow-400 transition-colors"
            >
              Machine Tester Simulator
            </a>
            <a
              href="#roi-calculator"
              onClick={(e) => handleLinkClick(e, 'roi-calculator')}
              className="px-3 py-2 rounded-md hover:bg-red-950 hover:text-yellow-400 transition-colors"
            >
              Cost & Labor Calculator
            </a>
            <a
              href="#case-studies"
              onClick={(e) => handleLinkClick(e, 'case-studies')}
              className="px-3 py-2 rounded-md hover:bg-red-950 hover:text-yellow-400 transition-colors"
            >
              Client Results
            </a>
            <a
              href="#specs"
              onClick={(e) => handleLinkClick(e, 'specs')}
              className="px-3 py-2 rounded-md hover:bg-red-950 hover:text-yellow-400 transition-colors"
            >
              AMC & Spare Parts
            </a>
          </nav>
          <div className="pt-2 border-t border-red-900/80 space-y-2">
            <a
              href="https://wa.me/919884318569?text=Hello%20Sri%20Raghavendra%20Service%2C%20I%20am%20interested%20in%20your%20commercial%20cleaning%20machinery."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Chat Directly on WhatsApp (+91 98843 18569)</span>
            </a>
            <a
              href="tel:+919884318569"
              className="block w-full py-2 text-center text-xs font-mono text-yellow-300 bg-red-950/80 rounded-lg border border-red-800"
            >
              Call Head Office: +91 98843 18569 (Poonamallee, Chennai)
            </a>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBuyModal();
                }}
                className="py-2.5 text-center text-xs font-bold text-white bg-red-950 border border-yellow-400 rounded-lg flex items-center justify-center gap-1.5"
              >
                <ShoppingCart className="w-3.5 h-3.5 text-yellow-400" />
                <span>Buy Machine</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="py-2.5 text-center text-xs font-bold text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 rounded-lg shadow-md"
              >
                <span>Book Demo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
