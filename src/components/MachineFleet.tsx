import React, { useState } from 'react';
import { CLEANING_MACHINES, CleaningMachine } from '../data/machinesData';
import { ArrowUpRight, Gauge, Clock, Droplets, Volume2, ShieldCheck, Wrench, ShoppingCart } from 'lucide-react';

interface MachineFleetProps {
  onSelectForVirtualDemo: (machineId: string) => void;
  onOpenSpecSheet: (machine: CleaningMachine) => void;
  onBookWithMachine: (machineId: string) => void;
  onBuyMachine: (machineId: string) => void;
}

export const MachineFleet: React.FC<MachineFleetProps> = ({
  onSelectForVirtualDemo,
  onOpenSpecSheet,
  onBookWithMachine,
  onBuyMachine,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'walk-behind' | 'ride-on' | 'single-disc' | 'road-sweeper'>('all');

  const filteredMachines = selectedCategory === 'all'
    ? CLEANING_MACHINES
    : CLEANING_MACHINES.filter((m) => m.category === selectedCategory);

  return (
    <section id="fleet" className="py-20 lg:py-28 bg-[#140305]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-red-900/70 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono text-yellow-400 uppercase tracking-wider font-semibold">
              <span>Commercial & Industrial Machinery</span>
              <span className="text-red-700">·</span>
              <span>Sales · Rental · AMC</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Heavy-Duty Cleaning Machines for Indian Facilities
            </h2>
            <p className="text-amber-100/80 text-sm sm:text-base leading-relaxed">
              Sri Raghavendra Service provides rugged, operator-friendly manual walk-behind, ride-on scrubbers, and industrial road sweepers. Tested to withstand tough Indian floor debris, cutting oil, and road dust.
            </p>
          </div>

          {/* Category Filter Tabs in Red & Yellow Theme */}
          <div className="flex items-center gap-1.5 p-1.5 bg-[#1f060a] border border-red-900 rounded-lg shrink-0 overflow-x-auto">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-red-950 shadow-sm'
                  : 'text-amber-200/70 hover:text-white'
              }`}
            >
              All ({CLEANING_MACHINES.length})
            </button>
            <button
              onClick={() => setSelectedCategory('walk-behind')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === 'walk-behind'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-red-950 shadow-sm'
                  : 'text-amber-200/70 hover:text-white'
              }`}
            >
              Walk-Behind
            </button>
            <button
              onClick={() => setSelectedCategory('ride-on')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === 'ride-on'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-red-950 shadow-sm'
                  : 'text-amber-200/70 hover:text-white'
              }`}
            >
              Ride-On
            </button>
            <button
              onClick={() => setSelectedCategory('road-sweeper')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === 'road-sweeper'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-red-950 shadow-sm'
                  : 'text-amber-200/70 hover:text-white'
              }`}
            >
              Road Sweepers
            </button>
            <button
              onClick={() => setSelectedCategory('single-disc')}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                selectedCategory === 'single-disc'
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-red-950 shadow-sm'
                  : 'text-amber-200/70 hover:text-white'
              }`}
            >
              Single-Disc & Vacuums
            </button>
          </div>
        </div>

        {/* Machine Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredMachines.map((machine) => (
            <div
              key={machine.id}
              className="group flex flex-col rounded-2xl bg-[#1d0508] border border-red-900/80 hover:border-yellow-400/60 transition-all duration-300 overflow-hidden shadow-xl hover:shadow-red-950/50"
            >
              {/* Product Media Container */}
              <div className="relative aspect-[4/3] bg-[#140305] overflow-hidden">
                <img
                  src={machine.image}
                  alt={machine.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Scrim overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1d0508] via-transparent to-transparent pointer-events-none" />

                {/* Floating clean metadata strip */}
                <div className="absolute top-2.5 left-2.5 bg-black/80 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-red-800 text-[10px] font-mono text-yellow-300 font-semibold">
                  {machine.categoryLabel}
                </div>

                <div className="absolute top-2.5 right-2.5 bg-black/80 backdrop-blur-md px-2.5 py-0.5 rounded-md border border-red-800 text-[10px] font-mono text-amber-200 tabular-nums font-bold">
                  ₹{machine.basePriceInr.toLocaleString('en-IN')}
                </div>
              </div>

              {/* Body Content */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <h3 className="text-lg font-bold text-white group-hover:text-yellow-300 transition-colors leading-snug">
                    {machine.name}
                  </h3>
                  <p className="text-xs text-amber-200/80 leading-relaxed line-clamp-2">
                    {machine.tagline}
                  </p>

                  {/* Key Specifications Grid */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <div className="p-2 rounded-lg bg-[#140305] border border-red-900/80">
                      <div className="flex items-center gap-1 text-amber-300 text-[10px]">
                        <Gauge className="w-2.5 h-2.5 text-yellow-400" />
                        <span>Coverage</span>
                      </div>
                      <div className="font-mono font-bold text-white text-xs mt-0.5 tabular-nums">
                        {machine.cleaningRate.toLocaleString()} <span className="text-[9px] text-amber-300/70 font-normal">sq ft/hr</span>
                      </div>
                    </div>

                    <div className="p-2 rounded-lg bg-[#140305] border border-red-900/80">
                      <div className="flex items-center gap-1 text-amber-300 text-[10px]">
                        <Clock className="w-2.5 h-2.5 text-yellow-400" />
                        <span>Working Time</span>
                      </div>
                      <div className="font-mono font-bold text-white text-xs mt-0.5 tabular-nums">
                        {machine.runtimeHours} <span className="text-[9px] text-amber-300/70 font-normal">hours</span>
                      </div>
                    </div>

                    <div className="p-2 rounded-lg bg-[#140305] border border-red-900/80">
                      <div className="flex items-center gap-1 text-amber-300 text-[10px]">
                        <Droplets className="w-2.5 h-2.5 text-yellow-400" />
                        <span>Tank / Hopper</span>
                      </div>
                      <div className="font-mono font-bold text-white text-xs mt-0.5 tabular-nums">
                        {machine.cleanTankGallons ? `${machine.cleanTankGallons * 3.8 | 0}L / ${machine.recoveryTankGallons * 3.8 | 0}L` : '80L Drum'}
                      </div>
                    </div>

                    <div className="p-2 rounded-lg bg-[#140305] border border-red-900/80">
                      <div className="flex items-center gap-1 text-amber-300 text-[10px]">
                        <Volume2 className="w-2.5 h-2.5 text-yellow-400" />
                        <span>Noise</span>
                      </div>
                      <div className="font-mono font-bold text-white text-xs mt-0.5 tabular-nums">
                        {machine.noiseLevelDba} <span className="text-[9px] text-amber-300/70 font-normal">dBA</span>
                      </div>
                    </div>
                  </div>

                  {/* Best-for unboxed facility list */}
                  <div className="pt-1">
                    <div className="text-[10px] font-bold text-yellow-400 uppercase tracking-wider mb-1">
                      Ideal For:
                    </div>
                    <ul className="text-[11px] text-amber-100/90 space-y-0.5">
                      {machine.bestFor.slice(0, 2).map((item, i) => (
                        <li key={i} className="flex items-center gap-1.5 truncate">
                          <span className="w-1 h-1 rounded-full bg-yellow-400 shrink-0" />
                          <span className="truncate">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div className="pt-3 border-t border-red-900/80 space-y-2">
                  {/* Primary Buy Button */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => onBuyMachine(machine.id)}
                      className="py-2.5 px-3 text-xs font-bold uppercase tracking-wider text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-300 rounded-lg transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <ShoppingCart className="w-3.5 h-3.5 text-red-950" />
                      <span>Buy Machine</span>
                    </button>

                    <button
                      onClick={() => onBookWithMachine(machine.id)}
                      className="py-2.5 px-3 text-xs font-bold text-yellow-300 bg-red-950/80 hover:bg-red-900 border border-yellow-400/50 rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>Free Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-yellow-400" />
                    </button>
                  </div>

                  {/* Secondary Simulator & Specs */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={() => onSelectForVirtualDemo(machine.id)}
                      className="py-1.5 px-2 text-[11px] font-medium text-amber-200/90 hover:text-white bg-black/40 hover:bg-red-950/60 border border-red-900/80 rounded-md transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Wrench className="w-3 h-3 text-yellow-400" />
                      <span>Simulator</span>
                    </button>

                    <button
                      onClick={() => onOpenSpecSheet(machine)}
                      className="py-1.5 px-2 text-[11px] font-medium text-amber-200/90 hover:text-white bg-black/40 hover:bg-red-950/60 border border-red-900/80 rounded-md transition-colors flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>Full Specs</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
