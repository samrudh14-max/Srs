import React from 'react';
import { CleaningMachine } from '../data/machinesData';
import { X, Download, ShieldCheck, Wrench, Droplets, BatteryCharging, Gauge, ShoppingCart } from 'lucide-react';

interface SpecSheetModalProps {
  machine: CleaningMachine | null;
  onClose: () => void;
  onBookWithThisMachine: (machineId: string) => void;
  onBuyThisMachine: (machineId: string) => void;
}

export const SpecSheetModal: React.FC<SpecSheetModalProps> = ({
  machine,
  onClose,
  onBookWithThisMachine,
  onBuyThisMachine,
}) => {
  if (!machine) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#1b0508] border border-red-800 rounded-2xl shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#26070c] border-b border-red-900">
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-yellow-400" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Engineering Specification Blueprint
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-amber-200 hover:text-white hover:bg-red-950 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {/* Top Banner with Machine Summary */}
          <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center bg-[#23070b] p-4 rounded-xl border border-red-900/80">
            <img
              src={machine.image}
              alt={machine.name}
              className="w-28 h-20 object-cover rounded-lg border border-red-900"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-1">
              <span className="text-xs font-mono text-yellow-400 font-bold">{machine.categoryLabel}</span>
              <h2 className="text-xl font-bold text-white">{machine.name}</h2>
              <p className="text-xs text-amber-100/90">{machine.tagline}</p>
            </div>
          </div>

          {/* Detailed Technical Specs Matrix */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-yellow-400 uppercase tracking-wider font-bold">
              1. Mechanical & Powertrain Specifications
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 rounded-lg bg-[#140305] border border-red-900/80">
                <span className="text-amber-200/70 text-[11px]">Cleaning Path Width</span>
                <div className="font-mono font-bold text-white mt-0.5">{machine.scrubWidthInches} inches</div>
              </div>
              <div className="p-3 rounded-lg bg-[#140305] border border-red-900/80">
                <span className="text-amber-200/70 text-[11px]">Max Cleaning Rate</span>
                <div className="font-mono font-bold text-yellow-400 mt-0.5 tabular-nums">
                  {machine.cleaningRate.toLocaleString()} sq ft/hr
                </div>
              </div>
              <div className="p-3 rounded-lg bg-[#140305] border border-red-900/80">
                <span className="text-amber-200/70 text-[11px]">Active Down-Pressure</span>
                <div className="font-mono font-bold text-white mt-0.5">{machine.downPressureLbs} lbs</div>
              </div>
              <div className="p-3 rounded-lg bg-[#140305] border border-red-900/80">
                <span className="text-amber-200/70 text-[11px]">Rotational Velocity</span>
                <div className="font-mono font-bold text-white mt-0.5">{machine.brushRpm} RPM</div>
              </div>
              <div className="p-3 rounded-lg bg-[#140305] border border-red-900/80">
                <span className="text-amber-200/70 text-[11px]">Acoustic Emissions</span>
                <div className="font-mono font-bold text-white mt-0.5">{machine.noiseLevelDba} dBA (Low)</div>
              </div>
              <div className="p-3 rounded-lg bg-[#140305] border border-red-900/80">
                <span className="text-amber-200/70 text-[11px]">Dimensions & Weight</span>
                <div className="font-mono font-bold text-white mt-0.5">{machine.weightLbs} lbs</div>
              </div>
            </div>
          </div>

          {/* Fluid Dynamics & Electrical */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-yellow-400 uppercase tracking-wider font-bold">
              2. Solution Tanks, Vacuum & Electrical Drive
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-lg bg-[#140305] border border-red-900/80 space-y-1">
                <div className="flex items-center gap-2 text-yellow-400">
                  <Droplets className="w-4 h-4" />
                  <span className="font-bold text-white">Water & Solution Capacity</span>
                </div>
                <div className="text-amber-100/90 text-[11px] pt-1">
                  Clean Solution Tank: <strong className="text-white">{machine.cleanTankGallons ? `${Math.round(machine.cleanTankGallons * 3.8)} Litres` : '15L Gravity Tank'}</strong><br />
                  Recovery Tank: <strong className="text-white">{machine.recoveryTankGallons ? `${Math.round(machine.recoveryTankGallons * 3.8)} Litres` : '80L Stainless Drum'}</strong><br />
                  Squeegee Suction: <strong className="text-yellow-400 font-bold">1,800 mm H2O Lift</strong>
                </div>
              </div>

              <div className="p-3.5 rounded-lg bg-[#140305] border border-red-900/80 space-y-1">
                <div className="flex items-center gap-2 text-yellow-400">
                  <BatteryCharging className="w-4 h-4" />
                  <span className="font-bold text-white">Power Supply & Drive Mechanism</span>
                </div>
                <div className="text-amber-100/90 text-[11px] pt-1">
                  Continuous Runtime: <strong className="text-white">{machine.runtimeHours} Hours</strong><br />
                  Drive Transmission: <strong className="text-white">{machine.driveType}</strong><br />
                  Power Input: <strong className="text-yellow-400 font-bold">Indian 230V Single Phase / Traction 24V</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Subsystems Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono text-yellow-400 uppercase tracking-wider font-bold">
              3. Modular Machine Components
            </h4>
            <div className="space-y-2">
              {machine.subsystems.map((subsystem) => (
                <div key={subsystem.id} className="p-3 rounded-lg bg-[#140305] border border-red-900/80">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">{subsystem.name}</span>
                    <span className="text-[11px] font-mono text-yellow-400 font-semibold">{subsystem.locationHint}</span>
                  </div>
                  <p className="text-[11px] text-amber-200/80 mt-1">{subsystem.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 px-6 py-4 bg-[#26070c] border-t border-red-900">
          <button
            onClick={() => alert(`Official technical spec sheet PDF for ${machine.name} downloaded.`)}
            className="px-4 py-2 text-xs font-semibold text-amber-100 hover:text-white bg-[#140305] hover:bg-red-950 rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-colors border border-red-900"
          >
            <Download className="w-4 h-4 text-yellow-400" />
            <span>Download Spec PDF</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => {
                onClose();
                onBuyThisMachine(machine.id);
              }}
              className="flex-1 sm:flex-none px-5 py-2 text-xs font-bold uppercase tracking-wider text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-300 rounded-lg cursor-pointer shadow-md flex items-center justify-center gap-1.5"
            >
              <ShoppingCart className="w-3.5 h-3.5 text-red-950" />
              <span>Buy Machine (₹{machine.basePriceInr.toLocaleString('en-IN')})</span>
            </button>

            <button
              onClick={() => {
                onClose();
                onBookWithThisMachine(machine.id);
              }}
              className="flex-1 sm:flex-none px-4 py-2 text-xs font-semibold text-yellow-300 hover:text-white bg-red-950/80 hover:bg-red-900 border border-yellow-400/50 rounded-lg cursor-pointer"
            >
              Schedule Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
