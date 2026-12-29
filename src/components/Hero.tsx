import React, { useState } from 'react';
import { ArrowRight, Play, Gauge, Droplets, BatteryCharging, Wrench, ShieldCheck, CheckCircle2, ShoppingCart } from 'lucide-react';
import heroManualScrubberImg from '../assets/images/hero_manual_scrubber_1793855411173.jpg';

interface HeroProps {
  onOpenBooking: () => void;
  onOpenBuyModal: (machineId?: string) => void;
  onExploreFleet: () => void;
  onLaunchDemo: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onOpenBuyModal, onExploreFleet, onLaunchDemo }) => {
  const [activeTelemetryMode, setActiveTelemetryMode] = useState<'walk' | 'deep' | 'ride' | 'road'>('walk');

  const modeTelemetry = {
    walk: {
      label: 'Operator Walk-Behind Scrubbing',
      speed: '3.5 km/hr',
      coverage: '24,000 sq ft/hr',
      pressure: '35 kg contact',
      waterPickup: '100% dry pass',
      waterDispense: '1.2 L/min'
    },
    deep: {
      label: 'Industrial Heavy Degreasing',
      speed: '2.2 km/hr',
      coverage: '16,000 sq ft/hr',
      pressure: '55 kg abrasive',
      waterPickup: '100% oil strip',
      waterDispense: '2.0 L/min'
    },
    ride: {
      label: 'Ride-On High Speed Sweeping',
      speed: '6.5 km/hr',
      coverage: '58,000 sq ft/hr',
      pressure: '70 kg dual disc',
      waterPickup: '100% dry pass',
      waterDispense: '3.0 L/min'
    },
    road: {
      label: 'Heavy Road & Perimeter Sweeping',
      speed: '9.0 km/hr',
      coverage: '88,000 sq ft/hr',
      pressure: '110 kg gutter brooms',
      waterPickup: 'Dust mist spray',
      waterDispense: '1.8 L/min'
    }
  };

  const currentMode = modeTelemetry[activeTelemetryMode];

  return (
    <section id="hero" className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden bg-[#140305]">
      {/* Background radial ambient gradients in red and gold/yellow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-gradient-to-tr from-red-600/25 via-amber-500/20 to-yellow-500/10 blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-1/2 -right-48 w-[600px] h-[600px] bg-red-700/20 blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-amber-600/15 blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Proposition and Actions */}
          <div className="lg:col-span-7 space-y-8">
            {/* Unboxed clean metadata kicker */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-yellow-400 tracking-wider uppercase font-semibold">
              <span>Walk-Behind · Ride-On · Road Sweeping Machinery</span>
              <span className="text-red-700">·</span>
              <span>Head Office: Poonamallee, Chennai</span>
              <span className="text-red-700">·</span>
              <span>Serving Pan-India</span>
            </div>

            {/* Display headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]" style={{ textWrap: 'balance' }}>
              Commercial & Industrial Cleaning Machinery Across India
            </h1>

            {/* Value proposition prose */}
            <p className="text-lg sm:text-xl text-amber-100/90 font-normal leading-relaxed max-w-2xl">
              Replace slow, slippery manual mopping with high-efficiency manual walk-behind, ride-on floor scrubbers, and heavy-duty road sweepers. Sri Raghavendra Service supplies, rents, and services heavy machinery with guaranteed technician support across Indian industrial corridors.
            </p>

            {/* Primary & Secondary Action CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
              <button
                onClick={() => onOpenBuyModal()}
                className="px-7 py-3.5 text-sm font-bold tracking-wide text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-300 rounded-lg shadow-xl shadow-yellow-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <ShoppingCart className="w-4 h-4 text-red-950" />
                <span>Buy Machine / GST Invoice</span>
              </button>

              <button
                onClick={onOpenBooking}
                className="px-6 py-3.5 text-sm font-semibold text-yellow-300 hover:text-white bg-red-950/80 hover:bg-red-900 border border-yellow-400/50 hover:border-yellow-400 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book Free Demo</span>
                <ArrowRight className="w-4 h-4 text-yellow-400" />
              </button>

              <button
                onClick={onLaunchDemo}
                className="px-4 py-3.5 text-sm font-medium text-amber-200/90 hover:text-white bg-black/40 hover:bg-red-950/60 border border-red-900/80 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400/20" />
                <span>Simulator</span>
              </button>
            </div>

            {/* Trust and Indian deployment proofs */}
            <div className="pt-4 border-t border-red-900/70 grid grid-cols-3 gap-6 max-w-lg">
              <div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">75%</div>
                <div className="text-xs text-amber-200/70 mt-0.5">Labor Cost Cut</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-yellow-400 tabular-nums">₹1.85L</div>
                <div className="text-xs text-amber-200/70 mt-0.5">Machines From (INR)</div>
              </div>
              <div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">4-Hour</div>
                <div className="text-xs text-amber-200/70 mt-0.5">Service Response SLA</div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Interactive Machine Telemetry Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden bg-[#1e0508] border border-red-800 shadow-2xl shadow-red-950/50">
              {/* Top status bar */}
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#170306] border-b border-red-900 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-pulse" />
                  <span className="font-semibold text-white tracking-wide">SRS Pro-50B Walk-Behind Scrubber</span>
                </div>
                <span className="font-mono text-yellow-400 text-[11px] tabular-nums font-bold">SERIES: IND-500</span>
              </div>

              {/* Machine Image container with real manual walk-behind operator photograph */}
              <div className="relative aspect-[16/10] bg-[#140305] overflow-hidden">
                <img
                  src={heroManualScrubberImg}
                  alt="Sri Raghavendra Service manual walk-behind commercial floor scrubber dryer operated in factory"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Scrim overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#140305] via-transparent to-black/30 pointer-events-none" />

                {/* Live telemetry overlay badge */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between bg-black/85 backdrop-blur-md px-3.5 py-2 rounded-lg border border-red-700/50 text-xs text-amber-100">
                  <div className="flex items-center gap-2">
                    <Gauge className="w-3.5 h-3.5 text-yellow-400" />
                    <span>Speed: <strong className="font-mono text-white tabular-nums">{currentMode.speed}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets className="w-3.5 h-3.5 text-amber-400" />
                    <span>Dry Floor: <strong className="font-mono text-white tabular-nums">{currentMode.waterPickup}</strong></span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="font-mono text-white tabular-nums">Ready</span>
                  </div>
                </div>
              </div>

              {/* Interactive Telemetry Controller below photo */}
              <div className="p-5 space-y-4 bg-[#1a0407]">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-amber-200/80 uppercase tracking-wider">
                    Operator Scrubbing Mode:
                  </span>
                  <span className="text-xs font-mono text-yellow-400 font-bold">{currentMode.label}</span>
                </div>

                {/* Mode Selector Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['walk', 'deep', 'ride', 'road'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setActiveTelemetryMode(mode)}
                      className={`py-2 px-2 text-[11px] font-medium rounded-md transition-all text-center cursor-pointer ${
                        activeTelemetryMode === mode
                          ? 'bg-amber-400/25 text-yellow-300 border border-yellow-400/70 shadow-sm font-bold'
                          : 'bg-red-950/60 text-amber-200/70 hover:bg-red-900/60 hover:text-white border border-red-900'
                      }`}
                    >
                      {mode === 'walk' ? 'Walk-Behind' : mode === 'deep' ? 'Heavy Scrub' : mode === 'ride' ? 'Ride-On' : 'Road Sweeper'}
                    </button>
                  ))}
                </div>

                {/* Real-time telemetry grid */}
                <div className="grid grid-cols-3 gap-2.5 pt-2 text-center text-xs">
                  <div className="p-2.5 rounded-lg bg-[#22060a] border border-red-900/80">
                    <div className="text-amber-200/70 text-[11px]">Brush Pressure</div>
                    <div className="font-mono font-bold text-white text-sm mt-0.5 tabular-nums">
                      {currentMode.pressure}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#22060a] border border-red-900/80">
                    <div className="text-amber-200/70 text-[11px]">Coverage Rate</div>
                    <div className="font-mono font-bold text-yellow-400 text-sm mt-0.5 tabular-nums">
                      {currentMode.coverage}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#22060a] border border-red-900/80">
                    <div className="text-amber-200/70 text-[11px]">Water Dispense</div>
                    <div className="font-mono font-bold text-amber-300 text-sm mt-0.5 tabular-nums">
                      {currentMode.waterDispense}
                    </div>
                  </div>
                </div>

                {/* Quick action bar */}
                <div className="flex items-center justify-between pt-2">
                  <button
                    onClick={onLaunchDemo}
                    className="text-xs font-semibold text-yellow-400 hover:text-yellow-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <span>Inspect machine parts</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={onOpenBooking}
                    className="text-xs font-bold px-3 py-1.5 rounded bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-300 text-red-950 transition-colors cursor-pointer shadow-md"
                  >
                    Request Free On-Site Demo
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
