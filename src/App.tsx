import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PerformanceMetrics } from './components/PerformanceMetrics';
import { MachineFleet } from './components/MachineFleet';
import { InteractiveDemoStation } from './components/InteractiveDemoStation';
import { RoiCalculator } from './components/RoiCalculator';
import { CaseStudies } from './components/CaseStudies';
import { CertificationsAndTech } from './components/CertificationsAndTech';
import { Footer } from './components/Footer';
import { DemoBookingModal, BookingInitialData } from './components/DemoBookingModal';
import { SpecSheetModal } from './components/SpecSheetModal';
import { BuyMachineModal } from './components/BuyMachineModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CleaningMachine } from './data/machinesData';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [bookingInitialData, setBookingInitialData] = useState<BookingInitialData | undefined>(undefined);
  const [isBuyModalOpen, setIsBuyModalOpen] = useState<boolean>(false);
  const [buyModalMachineId, setBuyModalMachineId] = useState<string | null>(null);
  const [specSheetMachine, setSpecSheetMachine] = useState<CleaningMachine | null>(null);
  const [demoStationMachineId, setDemoStationMachineId] = useState<string>('srs-pro-50b');

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBooking = (machineId?: string) => {
    setBookingInitialData({
      machineId: machineId || 'srs-pro-50b',
    });
    setIsBookingOpen(true);
  };

  const handleOpenBuyMachine = (machineId?: string) => {
    setBuyModalMachineId(machineId || null);
    setIsBuyModalOpen(true);
  };

  const handleSelectForVirtualDemo = (machineId: string) => {
    setDemoStationMachineId(machineId);
    scrollToSection('interactive-demo');
  };

  const handlePreFillBookingFromRoi = (roiData: {
    facilitySize: number;
    staffCount: number;
    monthlySalaryInr: number;
    shiftsPerDay: number;
    annualSavingsInr: number;
    paybackMonths: number;
  }) => {
    setBookingInitialData({
      machineId: 'srs-pro-50b',
      facilitySize: roiData.facilitySize,
      staffCount: roiData.staffCount,
      monthlySalaryInr: roiData.monthlySalaryInr,
      shiftsPerDay: roiData.shiftsPerDay,
      annualSavingsInr: roiData.annualSavingsInr,
    });
    setIsBookingOpen(true);
  };

  const handleBookWithConfiguration = (machineId: string, facilityDetails?: any) => {
    setBookingInitialData({
      machineId,
      facilitySize: 120000,
    });
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#140305] text-amber-50 selection:bg-amber-400 selection:text-red-950 flex flex-col font-sans">
      {/* 3-Zone Navigation Header */}
      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        onOpenBuyModal={(machineId) => handleOpenBuyMachine(machineId)}
        onNavigateSection={scrollToSection}
      />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          onOpenBooking={() => handleOpenBooking()}
          onOpenBuyModal={(machineId) => handleOpenBuyMachine(machineId)}
          onExploreFleet={() => scrollToSection('fleet')}
          onLaunchDemo={() => scrollToSection('interactive-demo')}
        />

        {/* Quantified Performance Metrics Strip */}
        <PerformanceMetrics />

        {/* Machine Fleet Lineup */}
        <MachineFleet
          onSelectForVirtualDemo={handleSelectForVirtualDemo}
          onOpenSpecSheet={(machine) => setSpecSheetMachine(machine)}
          onBookWithMachine={(machineId) => handleOpenBooking(machineId)}
          onBuyMachine={(machineId) => handleOpenBuyMachine(machineId)}
        />

        {/* Flagship Interactive Virtual Demo Station & Digital Twin */}
        <InteractiveDemoStation
          initialMachineId={demoStationMachineId}
          onBookWithConfiguration={handleBookWithConfiguration}
        />

        {/* Commercial ROI & Facility Savings Calculator */}
        <RoiCalculator
          onPreFillBooking={handlePreFillBookingFromRoi}
        />

        {/* Operational Case Studies & Quantitative Proof */}
        <CaseStudies
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Engineering Architecture & Safety Certifications */}
        <CertificationsAndTech />
      </main>

      {/* Clean Architectural Footer */}
      <Footer
        onOpenBooking={() => handleOpenBooking()}
        onNavigateSection={scrollToSection}
      />

      {/* Multi-Step Interactive Demo Booking Engine */}
      <DemoBookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        initialData={bookingInitialData}
      />

      {/* Engineering Spec Sheet Blueprint Modal */}
      <SpecSheetModal
        machine={specSheetMachine}
        onClose={() => setSpecSheetMachine(null)}
        onBookWithThisMachine={(machineId) => handleOpenBooking(machineId)}
        onBuyThisMachine={(machineId) => handleOpenBuyMachine(machineId)}
      />

      {/* Official Buy Machine & Invoicing Modal */}
      {isBuyModalOpen && (
        <BuyMachineModal
          initialMachineId={buyModalMachineId}
          onClose={() => setIsBuyModalOpen(false)}
          onBookDemoInstead={(machineId) => {
            setIsBuyModalOpen(false);
            handleOpenBooking(machineId);
          }}
        />
      )}

      {/* Floating Instant WhatsApp Support Button */}
      <FloatingWhatsApp />
    </div>
  );
}
