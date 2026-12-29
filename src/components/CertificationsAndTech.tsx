import React from 'react';
import { ShieldCheck, Wrench, Droplets, BatteryCharging, Network, Award, CheckCircle2, Truck } from 'lucide-react';

export const CertificationsAndTech: React.FC = () => {
  const certifications = [
    {
      code: 'ISO 9001:2015',
      title: 'Quality Equipment Distribution',
      desc: 'Standardized assembly, quality inspection, and testing for commercial cleaning machines.'
    },
    {
      code: 'CE & BIS Standards',
      title: 'Heavy Copper Wound Motors',
      desc: 'Class F insulation motors designed to handle Indian power fluctuations without burnout.'
    },
    {
      code: 'MSME Registered',
      title: 'Government Registered Enterprise',
      desc: 'Trusted supplier to leading Indian private companies, PSU units, and government institutions.'
    },
    {
      code: '1-Year OEM Warranty',
      title: 'Comprehensive Spares & Support',
      desc: 'Full warranty coverage on motors, gearboxes, and electronic drive systems across India.'
    }
  ];

  const pillars = [
    {
      icon: <Wrench className="w-5 h-5 text-yellow-400" />,
      title: 'Annual Maintenance Contracts (AMC)',
      desc: 'Prevent costly machine breakdowns. Sri Raghavendra Service offers flexible Comprehensive & Non-Comprehensive AMCs with bi-monthly preventative checkups and free periodic tuning.'
    },
    {
      icon: <Truck className="w-5 h-5 text-yellow-400" />,
      title: 'Genuine Spares in 24 Hours',
      desc: 'We maintain a massive inventory of oil-resistant squeegee rubbers, polypropylene & tynex brushes, vacuum motors, drive belts, and suction hoses ready for instant dispatch across India.'
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-yellow-400" />,
      title: 'Free On-Site Housekeeping Training',
      desc: 'We train your facility housekeeping staff on machine controls, battery charging best practices, daily tank drainage, and floor chemistry dilution to maximize machine lifespan.'
    },
    {
      icon: <BatteryCharging className="w-5 h-5 text-yellow-400" />,
      title: 'Tubular & Traction Battery Care',
      desc: 'Equipped with heavy-duty Indian tubular traction batteries (Exide / Amaron / East Penn) engineered for high ambient temperatures and long shift runtimes.'
    }
  ];

  return (
    <section id="specs" className="py-20 lg:py-28 bg-[#140305]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-yellow-400 uppercase tracking-wider font-semibold">
            <span>Service Excellence & Maintenance Support</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Why Indian Facilities Trust Sri Raghavendra Service
          </h2>
          <p className="text-amber-100/80 text-sm sm:text-base leading-relaxed">
            Buying a cleaning machine in India is only half the equation—prompt service, genuine spare parts, and knowledgeable technicians make the difference.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#1d0508] border border-red-900/80 hover:border-yellow-400/50 transition-all duration-300 space-y-4 shadow-lg flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-[#140305] border border-red-800 flex items-center justify-center">
                  {pillar.icon}
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-xs text-amber-200/80 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Row */}
        <div className="rounded-2xl bg-[#1a0407] border border-red-900 p-8 space-y-6">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-400" />
            <h3 className="text-lg font-bold text-white">
              Indian Standards & Industry Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-red-900/70">
            {certifications.map((cert, i) => (
              <div key={i} className={`${i > 0 ? 'pt-4 sm:pt-0 sm:pl-6' : ''} space-y-1`}>
                <span className="font-mono text-xs font-bold text-yellow-400">{cert.code}</span>
                <div className="text-sm font-semibold text-white">{cert.title}</div>
                <p className="text-xs text-amber-200/70 mt-1">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
