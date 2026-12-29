import React from 'react';

export const PerformanceMetrics: React.FC = () => {
  const metrics = [
    {
      value: '2,500+',
      unit: 'machines',
      label: 'Cleaning Machines Deployed Across India',
      subtext: 'Factories, logistics hubs, IT parks & malls'
    },
    {
      value: '₹12L+',
      unit: 'annual savings',
      label: 'Average Facility Manpower Savings',
      subtext: 'Replaces 4–8 manual mop workers'
    },
    {
      value: '4-Hour',
      unit: 'service response',
      label: 'Rapid Breakdown Support in India',
      subtext: 'Chennai Head Office, Bengaluru, Hyderabad & Pune'
    },
    {
      value: '100%',
      unit: 'genuine OEM',
      label: 'Spare Parts & Consumables In Stock',
      subtext: 'Brushes, squeegee blades, vacuum motors'
    },
    {
      value: '< 4.0',
      unit: 'months',
      label: 'Fast Equipment Payback Period',
      subtext: 'Low maintenance & Indian conditions tested'
    }
  ];

  return (
    <section className="bg-[#1b0407] border-y border-red-900/80 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-6 divide-y lg:divide-y-0 lg:divide-x divide-red-900/70">
          {metrics.map((metric, idx) => (
            <div key={idx} className={`${idx > 0 ? 'pt-6 lg:pt-0 lg:pl-6' : ''} space-y-1`}>
              <div className="flex items-baseline gap-1.5">
                <span className="text-3xl sm:text-4xl font-extrabold font-mono text-yellow-400 tracking-tight tabular-nums">
                  {metric.value}
                </span>
                <span className="text-xs font-mono font-bold text-amber-300">
                  {metric.unit}
                </span>
              </div>
              <p className="text-xs font-semibold text-white">
                {metric.label}
              </p>
              <p className="text-[11px] text-amber-200/70">
                {metric.subtext}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
