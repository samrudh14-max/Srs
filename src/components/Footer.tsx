import React from 'react';
import { Mail, Phone, MapPin, ArrowUpRight, Clock, ShieldCheck, MessageCircle } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onNavigateSection }) => {
  return (
    <footer className="bg-[#100204] border-t border-red-900/80 pt-16 pb-12 text-amber-200/70 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-white font-bold text-lg">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-amber-400 via-yellow-400 to-amber-500 flex items-center justify-center text-red-950 font-mono font-black text-xs shadow-md">
                SRS
              </div>
              <span>SRI RAGHAVENDRA <span className="text-yellow-400 font-medium">SERVICE</span></span>
            </div>
            <p className="text-amber-100/80 text-xs leading-relaxed max-w-sm">
              Premier Indian commercial & industrial cleaning machinery company. Specializing in manual walk-behind scrubber dryers, ride-on industrial scrubbers, single disc polishers, wet-dry vacuums, machine rentals, and comprehensive AMC services across India.
            </p>
            <div className="pt-2 text-[11px] text-amber-300/80 font-mono space-y-1">
              <div>Head Office & Service Center: Poonamallee, Chennai - 600056, Tamil Nadu, India</div>
              <div>Branch & Service Centers: Bengaluru · Coimbatore · Hyderabad · Madurai · Pune</div>
            </div>
          </div>

          {/* Quick Links 1: Fleet */}
          <div className="space-y-3">
            <div className="text-yellow-400 font-bold text-xs uppercase tracking-wider">Cleaning Equipment</div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigateSection('fleet')}
                  className="hover:text-yellow-400 transition-colors cursor-pointer text-left"
                >
                  SRS Pro-50B Walk-Behind Scrubber
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('fleet')}
                  className="hover:text-yellow-400 transition-colors cursor-pointer text-left"
                >
                  SRS Titan-850 Ride-On Sweeper
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('fleet')}
                  className="hover:text-yellow-400 transition-colors cursor-pointer text-left"
                >
                  SRS MasterDisc 430 & Wet-Dry Vac
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('fleet')}
                  className="hover:text-yellow-400 transition-colors cursor-pointer text-left"
                >
                  SRS RoadSweep 1400 Road Sweeper
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('specs')}
                  className="hover:text-yellow-400 transition-colors cursor-pointer text-left"
                >
                  Genuine Squeegees & Brushes
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links 2: Services */}
          <div className="space-y-3">
            <div className="text-yellow-400 font-bold text-xs uppercase tracking-wider">Services in India</div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onNavigateSection('interactive-demo')}
                  className="hover:text-yellow-400 transition-colors cursor-pointer text-left"
                >
                  Machine Testing Simulator
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('roi-calculator')}
                  className="hover:text-yellow-400 transition-colors cursor-pointer text-left"
                >
                  Facility Labor Savings Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('specs')}
                  className="hover:text-yellow-400 transition-colors cursor-pointer text-left"
                >
                  Annual Maintenance Contracts (AMC)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateSection('case-studies')}
                  className="hover:text-yellow-400 transition-colors cursor-pointer text-left"
                >
                  Indian Industrial Case Studies
                </button>
              </li>
            </ul>
          </div>

          {/* Contact in India */}
          <div className="space-y-3">
            <div className="text-yellow-400 font-bold text-xs uppercase tracking-wider">Contact & Demo Booking</div>
            <div className="space-y-2 text-amber-100/80 text-xs">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                <a href="tel:+919884318569" className="hover:text-yellow-300 transition-colors font-mono font-semibold">
                  +91 98843 18569
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />
                <a
                  href="https://wa.me/919884318569?text=Hello%20Sri%20Raghavendra%20Service%2C%20I%20am%20interested%20in%20your%20commercial%20cleaning%20machinery."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-300 text-green-400 font-semibold transition-colors"
                >
                  WhatsApp: +91 98843 18569
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                <span>chennai@sriraghavendraservice.in</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                <span>Mon – Sat: 8:30 AM – 7:30 PM IST</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                <span>Head Office: Poonamallee, Chennai</span>
              </div>
            </div>
            <div className="pt-2">
              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 px-3 text-xs font-bold text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-300 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <span>Book Free On-Site Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-red-950" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-red-950 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-amber-300/60">
          <div>
            © {new Date().getFullYear()} Sri Raghavendra Service. All rights reserved. GST Registered Enterprise · Head Office: Poonamallee, Chennai, Tamil Nadu, India.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-amber-200 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-amber-200 transition-colors">Equipment Rental Terms</a>
            <a href="#" className="hover:text-amber-200 transition-colors">AMC Service Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
