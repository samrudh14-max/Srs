import React, { useState, useId } from 'react';
import { CLEANING_MACHINES, CleaningMachine, Subsystem } from '../data/machinesData';
import { 
  Play, 
  RotateCcw, 
  Sliders, 
  CheckCircle2, 
  Wrench, 
  Droplets, 
  Gauge, 
  BatteryCharging, 
  Compass, 
  ShieldCheck, 
  ArrowRight,
  Maximize2
} from 'lucide-react';

interface InteractiveDemoStationProps {
  initialMachineId?: string;
  onBookWithConfiguration: (machineId: string, facilityDetails?: any) => void;
}

export const InteractiveDemoStation: React.FC<InteractiveDemoStationProps> = ({
  initialMachineId = 'srs-pro-50b',
  onBookWithConfiguration,
}) => {
  const [selectedMachineId, setSelectedMachineId] = useState<string>(initialMachineId);
  const activeMachine = CLEANING_MACHINES.find((m) => m.id === selectedMachineId) || CLEANING_MACHINES[0];

  const [activeSubsystemId, setActiveSubsystemId] = useState<string>(
    activeMachine.subsystems[0]?.id || 'operator-handle'
  );

  // Simulation Controls for Manual / Operator Machines
  const [speedKmh, setSpeedKmh] = useState<number>(3.5);
  const [downPressureKg, setDownPressureKg] = useState<number>(35);
  const [waterFlowLevel, setWaterFlowLevel] = useState<'low' | 'medium' | 'high'>('medium');
  const [surfaceType, setSurfaceType] = useState<'kota' | 'epoxy' | 'granite' | 'concrete'>('epoxy');
  const [isSimulating, setIsSimulating] = useState<boolean>(true);

  // If machine changes, update default subsystem
  const handleMachineChange = (id: string) => {
    setSelectedMachineId(id);
    const m = CLEANING_MACHINES.find((item) => item.id === id);
    if (m && m.subsystems.length > 0) {
      setActiveSubsystemId(m.subsystems[0].id);
    }
  };

  const activeSubsystem = activeMachine.subsystems.find((s) => s.id === activeSubsystemId) || activeMachine.subsystems[0];

  // Calculated Real-Time Metrics in Indian facility terms
  const calculatedCleaningRateSqFt = Math.round(speedKmh * 1000 * (activeMachine.scrubWidthInches * 0.0254) * 10.764 * 0.82);
  const powerConsumptionWatts = Math.round(750 + (downPressureKg / 70) * 600 + (speedKmh / 5) * 300);
  const estimatedBatteryHours = (activeMachine.runtimeHours * (1200 / Math.max(800, powerConsumptionWatts))).toFixed(1);
  const floorDrynessPercentage = surfaceType === 'kota' ? 99.4 : surfaceType === 'epoxy' ? 99.9 : surfaceType === 'granite' ? 100 : 99.2;

  const demoStationId = useId();

  return (
    <section id="interactive-demo" className="py-20 lg:py-28 bg-[#170306] border-y border-red-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-yellow-400 uppercase tracking-wider font-semibold">
            <span>Machine Performance & Component Inspector</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Interactive Machine Testing Station
          </h2>
          <p className="text-amber-100/80 text-sm sm:text-base leading-relaxed">
            Test how Sri Raghavendra Service manual walk-behind and ride-on scrubbers perform on Indian industrial surfaces (Kota stone, epoxy, and concrete). Check brush pressure, suction rate, and tank runtime.
          </p>
        </div>

        {/* Machine Switcher Tabs */}
        <div className="flex justify-center">
          <div className="inline-flex p-1.5 bg-[#120204] border border-red-900 rounded-xl max-w-full overflow-x-auto">
            {CLEANING_MACHINES.map((machine) => (
              <button
                key={machine.id}
                onClick={() => handleMachineChange(machine.id)}
                className={`px-5 py-2.5 text-xs sm:text-sm font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer flex items-center gap-2 ${
                  selectedMachineId === machine.id
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-red-950 shadow-lg shadow-amber-500/25'
                    : 'text-amber-200/70 hover:text-white hover:bg-red-950/60'
                }`}
              >
                <span>{machine.name.split(' ')[0]} {machine.name.split(' ')[1]}</span>
                <span className="text-[11px] opacity-80 hidden md:inline">({machine.categoryLabel})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Demo Console: 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Interactive Subsystem Explorer & Visualizer */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-2xl bg-[#1d0508] border border-red-900 p-6 space-y-6 shadow-2xl">
              {/* Media & Subsystem Hotspot Canvas */}
              <div className="relative rounded-xl overflow-hidden aspect-[16/10] bg-[#120204] border border-red-900/80 group">
                <img
                  src={activeMachine.image}
                  alt={activeMachine.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />

                {/* Subsystem Hotspots placed on image */}
                <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
                  {/* Top Header Badge */}
                  <div className="flex items-center justify-between pointer-events-auto">
                    <span className="text-xs font-mono px-3 py-1 bg-black/85 backdrop-blur-md rounded border border-red-800 text-yellow-400 font-bold">
                      Component View: <strong className="text-white font-semibold">{activeSubsystem.name}</strong>
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 bg-black/70 rounded text-amber-200/80">
                      {activeMachine.driveType.split('(')[0]}
                    </span>
                  </div>

                  {/* Hotspot Pills that user can click */}
                  <div className="flex flex-wrap gap-2 pointer-events-auto">
                    {activeMachine.subsystems.map((subsystem) => (
                      <button
                        key={subsystem.id}
                        onClick={() => setActiveSubsystemId(subsystem.id)}
                        className={`px-3 py-1.5 text-xs font-bold rounded-lg backdrop-blur-md border transition-all cursor-pointer ${
                          activeSubsystemId === subsystem.id
                            ? 'bg-yellow-400 text-red-950 border-amber-300 shadow-lg shadow-yellow-500/30'
                            : 'bg-black/80 text-amber-100 border-red-800 hover:bg-red-950 hover:text-yellow-300'
                        }`}
                      >
                        {subsystem.name.split(' ')[0]} {subsystem.name.split(' ')[1]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Subsystem Technical Detail Box */}
              <div className="p-5 rounded-xl bg-[#23070b] border border-red-900/80 space-y-4">
                <div className="flex items-center justify-between border-b border-red-900/70 pb-3">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-yellow-400" />
                    <h3 className="text-base font-bold text-white">{activeSubsystem.name}</h3>
                  </div>
                  <span className="text-xs font-mono text-yellow-400 font-semibold">{activeSubsystem.locationHint}</span>
                </div>

                <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
                  {activeSubsystem.description}
                </p>

                {/* Subsystem Specs Grid */}
                <div className="grid grid-cols-3 gap-3 pt-2">
                  {activeSubsystem.specs.map((spec, i) => (
                    <div key={i} className="p-2.5 rounded-lg bg-[#150406] border border-red-900/70">
                      <div className="text-[11px] text-amber-200/70">{spec.label}</div>
                      <div className="text-xs sm:text-sm font-mono font-bold text-yellow-300 mt-0.5 tabular-nums">
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Controls & Live Telemetry */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#1d0508] border border-red-900 p-6 space-y-6 shadow-2xl">
              <div className="flex items-center justify-between border-b border-red-900/70 pb-4">
                <div className="flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-yellow-400" />
                  <h3 className="text-base font-bold text-white">Manual Operating Controls</h3>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 text-xs font-mono rounded bg-red-950 text-yellow-400 border border-red-800 font-semibold">
                    TEST BENCH ACTIVE
                  </span>
                </div>
              </div>

              {/* Sliders Container */}
              <div className="space-y-5">
                {/* Walking / Drive Speed Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <label htmlFor={`${demoStationId}-speed`} className="text-amber-100 font-medium">Operator Walking / Drive Speed</label>
                    <span className="font-mono text-yellow-400 font-bold tabular-nums">{speedKmh.toFixed(1)} km/h</span>
                  </div>
                  <input
                    id={`${demoStationId}-speed`}
                    type="range"
                    min="1.5"
                    max={activeMachine.category === 'ride-on' ? 6.5 : 4.0}
                    step="0.1"
                    value={speedKmh}
                    onChange={(e) => setSpeedKmh(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-red-950 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                  />
                  <div className="flex justify-between text-[10px] text-amber-300/70 font-mono">
                    <span>1.5 km/h (Slow Stain Scrub)</span>
                    <span>{activeMachine.category === 'ride-on' ? '6.5 km/h (Ride Sweeping)' : '4.0 km/h (Brisk Walk)'}</span>
                  </div>
                </div>

                {/* Down Pressure Slider */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <label htmlFor={`${demoStationId}-pressure`} className="text-amber-100 font-medium">Brush Contact Force</label>
                    <span className="font-mono text-yellow-400 font-bold tabular-nums">{downPressureKg} kg</span>
                  </div>
                  <input
                    id={`${demoStationId}-pressure`}
                    type="range"
                    min="25"
                    max={activeMachine.category === 'ride-on' ? 75 : 45}
                    step="5"
                    value={downPressureKg}
                    onChange={(e) => setDownPressureKg(parseInt(e.target.value))}
                    className="w-full h-1.5 bg-red-950 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                  />
                  <div className="flex justify-between text-[10px] text-amber-300/70 font-mono">
                    <span>25 kg (Light Dust)</span>
                    <span>{activeMachine.category === 'ride-on' ? '75 kg (Heavy Oil Tyre Marks)' : '45 kg (Deep Scrub)'}</span>
                  </div>
                </div>

                {/* Water Dispense Valve */}
                <div className="space-y-1.5">
                  <span className="text-xs text-amber-100 font-medium">Water / Chemical Solution Valve</span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['low', 'medium', 'high'] as const).map((level) => (
                      <button
                        key={level}
                        onClick={() => setWaterFlowLevel(level)}
                        className={`py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          waterFlowLevel === level
                            ? 'bg-amber-400/20 text-yellow-300 border-yellow-400 font-bold'
                            : 'bg-[#150406] text-amber-200/70 border-red-900 hover:text-white'
                        }`}
                      >
                        {level === 'low' ? 'Low (Eco)' : level === 'medium' ? 'Standard 1.5L' : 'High 2.5L/min'}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Floor Surface Profile in Indian Factories */}
                <div className="space-y-1.5">
                  <span className="text-xs text-amber-100 font-medium">Indian Facility Floor Surface</span>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {[
                      { id: 'epoxy', label: 'Industrial Epoxy Flooring' },
                      { id: 'kota', label: 'Kota Stone / Mandana' },
                      { id: 'granite', label: 'Polished Granite / Tile' },
                      { id: 'concrete', label: 'Rough Industrial Concrete' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSurfaceType(item.id as any)}
                        className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                          surfaceType === item.id
                            ? 'bg-[#29080e] text-yellow-300 border-yellow-400/70 font-bold'
                            : 'bg-[#150406] text-amber-200/70 border-red-900 hover:text-white'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dynamic Live Telemetry Readout */}
              <div className="p-4 rounded-xl bg-[#23070b] border border-red-900/80 space-y-3">
                <div className="text-[11px] font-mono uppercase text-yellow-400 font-bold tracking-wider">
                  Calculated Output Telemetry:
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="space-y-0.5">
                    <span className="text-amber-200/70 text-[11px]">Real Clean Rate</span>
                    <div className="font-mono font-bold text-yellow-400 text-base tabular-nums">
                      {calculatedCleaningRateSqFt.toLocaleString()} <span className="text-xs text-amber-200/70 font-normal">sq ft/hr</span>
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-amber-200/70 text-[11px]">Motor Power Draw</span>
                    <div className="font-mono font-bold text-white text-base tabular-nums">
                      {powerConsumptionWatts} W <span className="text-xs text-amber-200/70 font-normal">({estimatedBatteryHours}h)</span>
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-amber-200/70 text-[11px]">Squeegee Suction</span>
                    <div className="font-mono font-bold text-amber-300 text-base tabular-nums">
                      1,800 mm H2O
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <span className="text-amber-200/70 text-[11px]">Dry & Non-Slip Pass</span>
                    <div className="font-mono font-bold text-emerald-400 text-base tabular-nums">
                      {floorDrynessPercentage}% dry
                    </div>
                  </div>
                </div>
              </div>

              {/* Conversion CTA to Book Demo with this Configuration */}
              <button
                onClick={() => onBookWithConfiguration(activeMachine.id, {
                  speedKmh,
                  downPressureKg,
                  waterFlowLevel,
                  surfaceType
                })}
                className="w-full py-3.5 px-4 text-xs font-bold uppercase tracking-wider text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-300 rounded-xl transition-all shadow-xl shadow-yellow-500/20 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <span>Book Free On-Site Demonstration at Your Facility</span>
                <ArrowRight className="w-4 h-4 text-red-950" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
