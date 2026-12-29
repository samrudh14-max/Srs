import React, { useState, useId } from 'react';
import { Calculator, ArrowRight, TrendingUp, DollarSign, Clock, Droplets, CheckCircle2 } from 'lucide-react';

interface RoiCalculatorProps {
  onPreFillBooking: (roiData: {
    facilitySize: number;
    staffCount: number;
    monthlySalaryInr: number;
    shiftsPerDay: number;
    annualSavingsInr: number;
    paybackMonths: number;
  }) => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({ onPreFillBooking }) => {
  const [facilitySize, setFacilitySize] = useState<number>(65000); // sq ft
  const [staffCount, setStaffCount] = useState<number>(6); // housekeeping staff
  const [monthlySalaryInr, setMonthlySalaryInr] = useState<number>(16500); // INR / month per cleaner
  const [shiftsPerDay, setShiftsPerDay] = useState<number>(1); // 1 or 2 shifts

  // Indian facility financial calculations
  const annualManualLaborCostInr = staffCount * monthlySalaryInr * 12 * shiftsPerDay;
  const annualManualMopsAndChemicalsInr = (facilitySize / 1000) * 12 * 450; // mop refills, bucket replacements, floor cleaners
  const totalCurrentCostInr = annualManualLaborCostInr + annualManualMopsAndChemicalsInr;

  // Sri Raghavendra Service Mechanized Solution
  // 1 walk-behind or ride-on machine replaces 4-5 manual cleaners
  const staffRetainedWithMachine = Math.max(1, Math.round(staffCount * 0.28));
  const newLaborCostInr = staffRetainedWithMachine * monthlySalaryInr * 12 * shiftsPerDay;
  const machineAnnualMaintenanceAndSpares = 28000; // AMC + wear-and-tear
  const chemicalSavingsCostInr = annualManualMopsAndChemicalsInr * 0.35; // concentrated dosing reduces chemical waste
  const totalMechanizedAnnualCostInr = newLaborCostInr + machineAnnualMaintenanceAndSpares + chemicalSavingsCostInr;

  const annualNetSavingsInr = Math.max(0, totalCurrentCostInr - totalMechanizedAnnualCostInr);
  
  // Machine capital cost estimate (walk-behind ~1.85L, ride-on ~4.95L)
  const capitalEquipmentEstimateInr = facilitySize > 80000 ? 495000 : 185000;
  const paybackMonths = Math.max(1.5, Math.min(18, Math.round((capitalEquipmentEstimateInr / (annualNetSavingsInr || 1)) * 12 * 10) / 10));
  const hoursReallocatedPerYear = (staffCount - staffRetainedWithMachine) * 8 * 300 * shiftsPerDay;

  const roiCalcId = useId();

  return (
    <section id="roi-calculator" className="py-20 lg:py-28 bg-[#140305]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-yellow-400 uppercase tracking-wider font-semibold">
            <span>Facility Operational Cost Audit</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Indian Facility Cleaning Cost & Savings Calculator
          </h2>
          <p className="text-amber-100/80 text-sm sm:text-base leading-relaxed">
            See how much your Indian factory, commercial facility, or industrial plant saves by replacing manual mopping crews with Sri Raghavendra Service walk-behind or ride-on scrubbers.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="rounded-2xl bg-[#1d0508] border border-red-900 p-6 lg:p-10 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Sliders and Inputs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-2 text-sm font-bold text-white border-b border-red-900/70 pb-3">
                <Calculator className="w-4 h-4 text-yellow-400" />
                <span>Your Facility Parameters (India)</span>
              </div>

              {/* Facility Area Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <label htmlFor={`${roiCalcId}-size`} className="text-amber-100 font-medium">Cleanable Floor Area</label>
                  <span className="font-mono text-yellow-400 font-bold tabular-nums text-sm">
                    {facilitySize.toLocaleString()} sq ft
                  </span>
                </div>
                <input
                  id={`${roiCalcId}-size`}
                  type="range"
                  min="10000"
                  max="200000"
                  step="5000"
                  value={facilitySize}
                  onChange={(e) => setFacilitySize(parseInt(e.target.value))}
                  className="w-full h-2 bg-red-950 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                />
                <div className="flex justify-between text-[11px] text-amber-300/70 font-mono">
                  <span>10,000 sq ft</span>
                  <span>1,00,000 sq ft</span>
                  <span>2,00,000+ sq ft</span>
                </div>
              </div>

              {/* Cleaning Crew Staff Slider */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <label htmlFor={`${roiCalcId}-staff`} className="text-amber-100 font-medium">Current Manual Housekeeping Staff</label>
                  <span className="font-mono text-yellow-400 font-bold tabular-nums text-sm">
                    {staffCount} cleaning workers
                  </span>
                </div>
                <input
                  id={`${roiCalcId}-staff`}
                  type="range"
                  min="2"
                  max="20"
                  step="1"
                  value={staffCount}
                  onChange={(e) => setStaffCount(parseInt(e.target.value))}
                  className="w-full h-2 bg-red-950 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                />
                <div className="flex justify-between text-[11px] text-amber-300/70 font-mono">
                  <span>2 cleaners</span>
                  <span>10 cleaners</span>
                  <span>20 cleaners</span>
                </div>
              </div>

              {/* Monthly Salary Slider in INR */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <label htmlFor={`${roiCalcId}-salary`} className="text-amber-100 font-medium">Monthly Salary per Cleaner (INR ₹ incl. PF/ESI)</label>
                  <span className="font-mono text-yellow-400 font-bold tabular-nums text-sm">
                    ₹{monthlySalaryInr.toLocaleString('en-IN')} / month
                  </span>
                </div>
                <input
                  id={`${roiCalcId}-salary`}
                  type="range"
                  min="12000"
                  max="25000"
                  step="500"
                  value={monthlySalaryInr}
                  onChange={(e) => setMonthlySalaryInr(parseInt(e.target.value))}
                  className="w-full h-2 bg-red-950 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                />
                <div className="flex justify-between text-[11px] text-amber-300/70 font-mono">
                  <span>₹12,000</span>
                  <span>₹18,000</span>
                  <span>₹25,000</span>
                </div>
              </div>

              {/* Shifts per Day */}
              <div className="space-y-2">
                <span className="text-xs text-amber-100 font-medium">Daily Cleaning Shifts</span>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 1, label: 'Single General Shift (8 hrs)' },
                    { value: 2, label: 'Two Shifts (16 hrs duty)' }
                  ].map((shift) => (
                    <button
                      key={shift.value}
                      onClick={() => setShiftsPerDay(shift.value)}
                      className={`p-2.5 rounded-lg border text-left transition-all cursor-pointer ${
                        shiftsPerDay === shift.value
                          ? 'bg-amber-400/25 text-yellow-300 border-yellow-400/80 font-bold'
                          : 'bg-[#150406] text-amber-200/70 border-red-900 hover:text-white'
                      }`}
                    >
                      <div className="text-xs font-bold">{shift.label.split('(')[0]}</div>
                      <div className="text-[10px] opacity-75">{shift.label.split('(')[1]?.replace(')', '')}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Calculated Savings Display in Red & Yellow Card */}
            <div className="lg:col-span-6 rounded-xl bg-gradient-to-b from-[#28060c] via-[#220509] to-[#1a0407] border border-amber-500/50 p-6 lg:p-8 space-y-6 shadow-xl">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-yellow-400 font-bold">
                  Estimated Net Annual Savings:
                </span>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="text-3xl sm:text-4xl lg:text-5xl font-black font-mono text-yellow-400 tracking-tight tabular-nums">
                    ₹{(annualNetSavingsInr / 100000).toFixed(2)} Lakhs
                  </span>
                  <span className="text-xs font-mono text-amber-200/80">
                    / year saved
                  </span>
                </div>
              </div>

              {/* Side-by-side comparison */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-lg bg-[#140305] border border-red-900/80">
                  <div className="text-[11px] text-amber-200/70">Current Manual Expense</div>
                  <div className="text-base sm:text-lg font-mono font-bold text-red-400 mt-1 tabular-nums">
                    ₹{(totalCurrentCostInr / 100000).toFixed(2)} L <span className="text-[10px] text-amber-300/60">/yr</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-lg bg-[#140305] border border-red-900/80">
                  <div className="text-[11px] text-amber-200/70">With Sri Raghavendra Service</div>
                  <div className="text-base sm:text-lg font-mono font-bold text-emerald-400 mt-1 tabular-nums">
                    ₹{(totalMechanizedAnnualCostInr / 100000).toFixed(2)} L <span className="text-[10px] text-amber-300/60">/yr</span>
                  </div>
                </div>
              </div>

              {/* 3 Metric Pills */}
              <div className="grid grid-cols-3 gap-2.5 pt-1 text-center">
                <div className="p-2.5 rounded-lg bg-[#140305] border border-red-900/80">
                  <div className="text-[10px] text-amber-200/70">Payback Period</div>
                  <div className="text-base font-mono font-bold text-yellow-300 mt-0.5 tabular-nums">
                    {paybackMonths} Months
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#140305] border border-red-900/80">
                  <div className="text-[10px] text-amber-200/70">Staff Reallocated</div>
                  <div className="text-base font-mono font-bold text-white mt-0.5 tabular-nums">
                    {staffCount - staffRetainedWithMachine} Cleaners
                  </div>
                </div>

                <div className="p-2.5 rounded-lg bg-[#140305] border border-red-900/80">
                  <div className="text-[10px] text-amber-200/70">Hours Saved/Yr</div>
                  <div className="text-base font-mono font-bold text-amber-300 mt-0.5 tabular-nums">
                    {hoursReallocatedPerYear.toLocaleString()} hrs
                  </div>
                </div>
              </div>

              {/* Action Button: Pre-fill demo booking with this data */}
              <div className="pt-2">
                <button
                  onClick={() => onPreFillBooking({
                    facilitySize,
                    staffCount,
                    monthlySalaryInr,
                    shiftsPerDay,
                    annualSavingsInr: annualNetSavingsInr,
                    paybackMonths
                  })}
                  className="w-full py-4 px-6 text-xs sm:text-sm font-bold uppercase tracking-wider text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-300 rounded-xl transition-all shadow-xl shadow-yellow-500/25 flex items-center justify-center gap-2 cursor-pointer active:scale-98"
                >
                  <span>Book Free On-Site Demo for Your Facility</span>
                  <ArrowRight className="w-4 h-4 text-red-950" />
                </button>
                <p className="text-[11px] text-center text-amber-200/70 mt-2">
                  Zero cost live trial at your premises · Technician arrives with machine & operator
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
