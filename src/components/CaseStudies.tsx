import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/machinesData';
import { Building2, ArrowUpRight, CheckCircle2, Quote } from 'lucide-react';

interface CaseStudiesProps {
  onOpenBooking: () => void;
}

export const CaseStudies: React.FC<CaseStudiesProps> = ({ onOpenBooking }) => {
  const [activeTab, setActiveTab] = useState<string>(CASE_STUDIES[0].id);
  const activeStudy = CASE_STUDIES.find((c) => c.id === activeTab) || CASE_STUDIES[0];

  return (
    <section id="case-studies" className="py-20 lg:py-28 bg-[#170306] border-t border-red-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-red-900/70 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-mono text-yellow-400 uppercase tracking-wider font-semibold">
              <span>Operational Proof & Field Metrics</span>
              <span className="text-red-700">·</span>
              <span>Enterprise Outcomes</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Verified Industrial Results
            </h2>
            <p className="text-amber-100/80 text-sm sm:text-base leading-relaxed">
              Read how auto manufacturing plants in Chennai (Poonamallee & Sriperumbudur), pharmaceutical cleanrooms in Hyderabad, and logistics hubs in Bhiwandi replaced manual mopping with reliable Sri Raghavendra Service commercial cleaning machinery.
            </p>
          </div>

          {/* Case Selector Tabs in Red & Yellow */}
          <div className="flex items-center gap-1.5 p-1.5 bg-[#120204] border border-red-900 rounded-lg shrink-0 overflow-x-auto">
            {CASE_STUDIES.map((study) => (
              <button
                key={study.id}
                onClick={() => setActiveTab(study.id)}
                className={`px-3.5 py-1.5 text-xs font-bold rounded-md transition-all whitespace-nowrap cursor-pointer ${
                  activeTab === study.id
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-red-950 shadow-sm'
                    : 'text-amber-200/70 hover:text-white'
                }`}
              >
                {study.clientName.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Active Case Study Detail Box */}
        <div className="rounded-2xl bg-[#1d0508] border border-red-900 p-8 lg:p-10 space-y-8 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 cols: Story & Quote */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono text-yellow-400 font-semibold">
                <span>{activeStudy.industry}</span>
                <span className="text-red-700">·</span>
                <span>{activeStudy.facilitySize}</span>
                <span className="text-red-700">·</span>
                <span className="text-amber-200/80">{activeStudy.machineDeployed}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
                {activeStudy.headline}
              </h3>

              <p className="text-amber-100/90 text-sm sm:text-base leading-relaxed">
                {activeStudy.summary}
              </p>

              {/* Quote Block */}
              <div className="p-5 rounded-xl bg-[#23070b] border border-red-900/80 space-y-3 relative">
                <p className="text-xs sm:text-sm italic text-amber-100/90 leading-relaxed">
                  "{activeStudy.quote.text}"
                </p>
                <div className="flex items-center justify-between text-xs pt-1 border-t border-red-900/70">
                  <span className="font-bold text-white">{activeStudy.quote.author}</span>
                  <span className="text-amber-300/80">{activeStudy.quote.role}</span>
                </div>
              </div>
            </div>

            {/* Right 5 cols: Quantitative Rigor Metrics */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase text-yellow-400 font-bold tracking-wider">
                  Verified Operational KPIs:
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {activeStudy.metrics.map((metric, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[#140305] border border-red-900/80">
                      <div className="text-2xl sm:text-3xl font-extrabold font-mono text-yellow-400 tabular-nums tracking-tight">
                        {metric.value}
                      </div>
                      <div className="text-xs font-semibold text-amber-300 mt-1">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="p-4 rounded-xl bg-red-950/50 border border-red-800/80 flex items-center justify-between">
                <div>
                  <div className="text-xs font-bold text-white">Require similar operational gains?</div>
                  <div className="text-[11px] text-amber-200/70">Book a free on-site demo at your premises.</div>
                </div>
                <button
                  onClick={onOpenBooking}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-red-950 bg-gradient-to-r from-amber-400 to-yellow-400 hover:from-yellow-300 hover:to-amber-300 rounded-lg transition-colors cursor-pointer shadow-md"
                >
                  Book Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
