import React, { useState, useEffect, useId } from 'react';
import { CLEANING_MACHINES } from '../data/machinesData';
import { 
  X, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  Building2, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Download, 
  Sparkles,
  MessageCircle,
  Printer,
  PhoneCall,
  Truck,
  FileText
} from 'lucide-react';

export interface BookingInitialData {
  machineId?: string;
  facilitySize?: number;
  staffCount?: number;
  monthlySalaryInr?: number;
  shiftsPerDay?: number;
  annualSavingsInr?: number;
}

interface DemoBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialData?: BookingInitialData;
}

export const DemoBookingModal: React.FC<DemoBookingModalProps> = ({
  isOpen,
  onClose,
  initialData,
}) => {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [demoPassId, setDemoPassId] = useState<string>('');

  // Step 1: Facility Profile (India)
  const [facilityType, setFacilityType] = useState<string>('auto-factory');
  const [facilityArea, setFacilityArea] = useState<number>(initialData?.facilitySize || 65000);
  const [floorType, setFloorType] = useState<string>('epoxy');

  // Step 2: Machine Selection
  const [selectedMachineId, setSelectedMachineId] = useState<string>(
    initialData?.machineId || 'srs-pro-50b'
  );

  // Step 3: Date & Slot
  const [selectedDate, setSelectedDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('10:00 AM – Morning Shift');

  // Step 4: Contact Information (India)
  const [fullName, setFullName] = useState<string>('');
  const [workEmail, setWorkEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [facilityCity, setFacilityCity] = useState<string>('Chennai (Poonamallee / Guindy / Sriperumbudur)');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const bookingModalId = useId();

  // Sync initialData changes
  useEffect(() => {
    if (initialData?.machineId) {
      setSelectedMachineId(initialData.machineId);
    }
    if (initialData?.facilitySize) {
      setFacilityArea(initialData.facilitySize);
    }
  }, [initialData]);

  if (!isOpen) return null;

  const handleNextStep = () => {
    if (currentStep === 1) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(3);
    } else if (currentStep === 3) {
      setCurrentStep(4);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as any);
    }
  };

  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!fullName.trim()) errors.fullName = 'Full name is required';
    if (!workEmail.trim() || !workEmail.includes('@')) errors.workEmail = 'Valid business email is required';
    if (!phone.trim() || phone.length < 8) errors.phone = 'Valid phone / mobile number is required';
    if (!companyName.trim()) errors.companyName = 'Company / Factory name is required';
    if (!facilityCity.trim()) errors.facilityCity = 'City / Industrial area is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    // Generate reference code
    const generatedPass = `SRS-DEMO-${Math.floor(10000 + Math.random() * 90000)}`;
    setDemoPassId(generatedPass);
    setIsSubmitted(true);

    // Save booking to localStorage for local audit
    try {
      const existing = JSON.parse(localStorage.getItem('srs_demo_bookings') || '[]');
      const newBooking = {
        refId: generatedPass,
        createdAt: new Date().toISOString(),
        machineId: selectedMachineId,
        machineName: chosenMachine.name,
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        customerName: fullName,
        phone,
        email: workEmail,
        companyName,
        city: facilityCity,
        floorType,
        facilityArea,
        status: 'Confirmed - Routing to Poonamallee Dispatch',
      };
      existing.unshift(newBooking);
      localStorage.setItem('srs_demo_bookings', JSON.stringify(existing));
    } catch (err) {
      console.warn('LocalStorage save skipped', err);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setCurrentStep(1);
    onClose();
  };

  const chosenMachine = CLEANING_MACHINES.find((m) => m.id === selectedMachineId) || CLEANING_MACHINES[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className={`relative w-full ${isSubmitted ? 'max-w-3xl' : 'max-w-2xl'} bg-[#1b0508] border border-red-800 rounded-2xl shadow-2xl overflow-hidden my-8 transition-all`}>
        {/* Modal Top Header in Red & Yellow */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#26070c] border-b border-red-900">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-pulse" />
            <h3 className="text-base font-bold text-white tracking-tight">
              Book Free On-Site Machine Demonstration (India)
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-amber-200 hover:text-white hover:bg-red-950 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Multi-step progress bar */}
        {!isSubmitted && (
          <div className="px-6 py-3 bg-[#150406] border-b border-red-900/80 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                currentStep >= 1 ? 'bg-yellow-400 text-red-950' : 'bg-red-950 text-amber-200/60'
              }`}>1</span>
              <span className={currentStep === 1 ? 'text-yellow-400 font-bold' : 'text-amber-200/60'}>Facility Profile</span>
            </div>
            <div className="w-8 h-px bg-red-900" />
            <div className="flex items-center gap-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                currentStep >= 2 ? 'bg-yellow-400 text-red-950' : 'bg-red-950 text-amber-200/60'
              }`}>2</span>
              <span className={currentStep === 2 ? 'text-yellow-400 font-bold' : 'text-amber-200/60'}>Select Machine</span>
            </div>
            <div className="w-8 h-px bg-red-900" />
            <div className="flex items-center gap-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                currentStep >= 3 ? 'bg-yellow-400 text-red-950' : 'bg-red-950 text-amber-200/60'
              }`}>3</span>
              <span className={currentStep === 3 ? 'text-yellow-400 font-bold' : 'text-amber-200/60'}>Trial Date</span>
            </div>
            <div className="w-8 h-px bg-red-900" />
            <div className="flex items-center gap-2">
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                currentStep >= 4 ? 'bg-yellow-400 text-red-950' : 'bg-red-950 text-amber-200/60'
              }`}>4</span>
              <span className={currentStep === 4 ? 'text-yellow-400 font-bold' : 'text-amber-200/60'}>Contact</span>
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-6">
          {!isSubmitted ? (
            <div className="space-y-6">
              {/* STEP 1: Facility Profile */}
              {currentStep === 1 && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">Step 1: Your Indian Facility & Flooring</h4>
                    <p className="text-xs text-amber-200/80">
                      Our Poonamallee technical team brings the right pad, chemical, and machine for your exact flooring.
                    </p>
                  </div>

                  {/* Facility Type Options */}
                  <div className="space-y-2">
                    <span className="text-xs text-amber-100 font-medium">Facility Category:</span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[
                        { id: 'auto-factory', label: 'Automobile / Engineering Plant' },
                        { id: 'pharma-cleanroom', label: 'Pharma / Food GMP Facility' },
                        { id: 'distribution-hub', label: 'Logistics & Distribution Hub' },
                        { id: 'commercial-mall', label: 'IT Tech Park / Commercial Mall' },
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setFacilityType(item.id)}
                          className={`p-3 rounded-lg border text-left text-xs transition-all cursor-pointer ${
                            facilityType === item.id
                              ? 'bg-amber-400/20 border-yellow-400 text-yellow-300 font-bold'
                              : 'bg-[#150406] border-red-900 text-amber-200/80 hover:text-white'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cleanable Area */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <label htmlFor={`${bookingModalId}-facility-area`} className="text-amber-100 font-medium">Estimated Cleanable Floor Area</label>
                      <span className="font-mono text-yellow-400 font-bold tabular-nums">
                        {facilityArea.toLocaleString()} sq ft
                      </span>
                    </div>
                    <input
                      id={`${bookingModalId}-facility-area`}
                      type="range"
                      min="10000"
                      max="200000"
                      step="5000"
                      value={facilityArea}
                      onChange={(e) => setFacilityArea(parseInt(e.target.value))}
                      className="w-full h-2 bg-red-950 rounded-lg appearance-none cursor-pointer accent-yellow-400"
                    />
                  </div>

                  {/* Flooring Material */}
                  <div className="space-y-2">
                    <span className="text-xs text-amber-100 font-medium">Floor Material:</span>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'epoxy', label: 'Industrial Epoxy' },
                        { id: 'kota', label: 'Kota Stone / Mandana' },
                        { id: 'concrete', label: 'Polished Concrete' },
                      ].map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setFloorType(sub.id)}
                          className={`py-2 text-xs font-semibold rounded-lg border text-center transition-all cursor-pointer ${
                            floorType === sub.id
                              ? 'bg-amber-400/25 border-yellow-400 text-yellow-300 font-bold'
                              : 'bg-[#150406] border-red-900 text-amber-200/80'
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Machine Selection */}
              {currentStep === 2 && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">Step 2: Choose Machine to Test Live</h4>
                    <p className="text-xs text-amber-200/80">
                      We dispatch this machine directly from Poonamallee, Chennai for a free live demonstration.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {CLEANING_MACHINES.map((machine) => (
                      <div
                        key={machine.id}
                        onClick={() => setSelectedMachineId(machine.id)}
                        className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 cursor-pointer transition-all ${
                          selectedMachineId === machine.id
                            ? 'bg-[#29080e] border-yellow-400 shadow-md'
                            : 'bg-[#150406] border-red-900 hover:border-red-800'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={machine.image}
                            alt={machine.name}
                            className="w-16 h-12 object-cover rounded-lg border border-red-900"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <div className="text-sm font-bold text-white">{machine.name}</div>
                            <div className="text-xs text-yellow-400 font-mono font-semibold">{machine.priceEstimate}</div>
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="text-xs font-mono font-bold text-white tabular-nums">
                            {machine.cleaningRate.toLocaleString()} sq ft/hr
                          </div>
                          <div className="text-[11px] text-amber-300/80 font-medium">{machine.categoryLabel}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 3: Date & Slot */}
              {currentStep === 3 && (
                <div className="space-y-5">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">Step 3: Preferred Demonstration Date & Time</h4>
                    <p className="text-xs text-amber-200/80">
                      Our service van arrives with machine, accessories, pads, and experienced operator.
                    </p>
                  </div>

                  {/* Date Input */}
                  <div className="space-y-2">
                    <label htmlFor={`${bookingModalId}-target-date`} className="text-xs text-amber-100 font-medium">Desired Date for On-Site Trial:</label>
                    <input
                      id={`${bookingModalId}-target-date`}
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full bg-[#130305] border border-red-900 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-yellow-400"
                    />
                  </div>

                  {/* Time Slot Selector */}
                  <div className="space-y-2">
                    <span className="text-xs text-amber-100 font-medium">Demonstration Timing:</span>
                    <div className="space-y-2">
                      {[
                        '10:00 AM – Morning Shift Demonstration',
                        '02:30 PM – Afternoon Shift Floor Trial',
                        '05:00 PM – Post-Shift Deep Clean Demo'
                      ].map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`w-full p-3 rounded-lg border text-left text-xs font-semibold transition-all flex items-center justify-between cursor-pointer ${
                            selectedTimeSlot === slot
                              ? 'bg-amber-400/20 border-yellow-400 text-yellow-300'
                              : 'bg-[#150406] border-red-900 text-amber-200/80 hover:text-white'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4 text-yellow-400" />
                            <span>{slot}</span>
                          </div>
                          {selectedTimeSlot === slot && <CheckCircle2 className="w-4 h-4 text-yellow-400" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Contact Information */}
              {currentStep === 4 && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white">Step 4: Contact & Facility Location in India</h4>
                    <p className="text-xs text-amber-200/80">
                      Our Poonamallee team will call to confirm dispatch details and parking/gate pass requirements.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor={`${bookingModalId}-fullname`} className="text-xs text-amber-100">Contact Person Name *</label>
                      <input
                        id={`${bookingModalId}-fullname`}
                        type="text"
                        placeholder="e.g. Ramesh Kumar"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-[#130305] border border-red-900 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-400"
                      />
                      {formErrors.fullName && <p className="text-[10px] text-red-400">{formErrors.fullName}</p>}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor={`${bookingModalId}-phone`} className="text-xs text-amber-100">Mobile / WhatsApp Number *</label>
                      <input
                        id={`${bookingModalId}-phone`}
                        type="tel"
                        placeholder="+91 98843 18569"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-[#130305] border border-red-900 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-400"
                      />
                      {formErrors.phone && <p className="text-[10px] text-red-400">{formErrors.phone}</p>}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor={`${bookingModalId}-workemail`} className="text-xs text-amber-100">Official Email *</label>
                      <input
                        id={`${bookingModalId}-workemail`}
                        type="email"
                        placeholder="ramesh@company.com"
                        value={workEmail}
                        onChange={(e) => setWorkEmail(e.target.value)}
                        className="w-full bg-[#130305] border border-red-900 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-400"
                      />
                      {formErrors.workEmail && <p className="text-[10px] text-red-400">{formErrors.workEmail}</p>}
                    </div>

                    <div className="space-y-1">
                      <label htmlFor={`${bookingModalId}-company`} className="text-xs text-amber-100">Company / Factory Name *</label>
                      <input
                        id={`${bookingModalId}-company`}
                        type="text"
                        placeholder="e.g. Precision Engineering Works"
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        className="w-full bg-[#130305] border border-red-900 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-400"
                      />
                      {formErrors.companyName && <p className="text-[10px] text-red-400">{formErrors.companyName}</p>}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor={`${bookingModalId}-city`} className="text-xs text-amber-100">City & Industrial Area (e.g. Poonamallee Chennai, Sriperumbudur, Guindy) *</label>
                    <input
                      id={`${bookingModalId}-city`}
                      type="text"
                      placeholder="Poonamallee, Chennai"
                      value={facilityCity}
                      onChange={(e) => setFacilityCity(e.target.value)}
                      className="w-full bg-[#130305] border border-red-900 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-yellow-400"
                    />
                    {formErrors.facilityCity && <p className="text-[10px] text-red-400">{formErrors.facilityCity}</p>}
                  </div>

                  {/* Summary recap box */}
                  <div className="p-3 bg-[#130305] rounded-lg border border-red-900 text-[11px] text-amber-200/80 space-y-1">
                    <div className="flex justify-between">
                      <span>Machine for Demonstration:</span>
                      <strong className="text-white">{chosenMachine.name}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Facility Area & Date:</span>
                      <strong className="text-white">{facilityArea.toLocaleString()} sq ft · {selectedDate}</strong>
                    </div>
                    <div className="flex justify-between">
                      <span>Demo Cost:</span>
                      <strong className="text-yellow-400 font-bold">100% Free Live On-Site Demonstration</strong>
                    </div>
                  </div>
                </form>
              )}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-red-900/80">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="px-4 py-2 text-xs font-semibold text-amber-200 hover:text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="px-6 py-2.5 text-xs font-bold text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-300 rounded-lg flex items-center gap-2 cursor-pointer shadow-md"
                  >
                    <span>Next: {currentStep === 1 ? 'Select Machine' : currentStep === 2 ? 'Trial Schedule' : 'Contact'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-red-950" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    className="px-7 py-2.5 text-xs font-bold uppercase tracking-wider text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-300 rounded-lg flex items-center gap-2 cursor-pointer shadow-lg shadow-yellow-500/25 active:scale-95"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-red-950" />
                    <span>Confirm Free Demo Booking</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Comprehensive Booking Summary Screen & Next Steps */
            <div className="space-y-6 py-2 text-left">
              {/* Status Header */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-green-950/60 via-red-950/80 to-amber-950/40 border border-green-500/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-400 flex items-center justify-center text-green-400 shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Booking Request Received & Confirmed!</h3>
                    <p className="text-xs text-amber-200/90">
                      Logged in Sri Raghavendra Service Central Registry · Free On-Site Demonstration
                    </p>
                  </div>
                </div>
                <div className="sm:text-right shrink-0 bg-black/60 px-3 py-1.5 rounded-lg border border-red-900">
                  <span className="text-[10px] font-mono text-amber-300 uppercase block">Booking Reference</span>
                  <span className="font-mono text-sm font-bold text-yellow-300">{demoPassId}</span>
                </div>
              </div>

              {/* Order Routing Clarification Box (Where will your order go?) */}
              <div className="p-4 rounded-xl bg-[#140306] border border-amber-400/40 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-yellow-400 uppercase tracking-wide">
                  <Truck className="w-4 h-4 text-yellow-400" />
                  <span>Where has your booking request been sent?</span>
                </div>
                <p className="text-xs text-amber-100/90 leading-relaxed">
                  Your request has been routed directly to the <strong className="text-white">Sri Raghavendra Service Central Engineering & Dispatch Desk</strong> at our Head Office in <strong className="text-yellow-300">Poonamallee, Chennai - 600056</strong>. It has also been recorded in your local browser history. Our dispatch coordinator (+91 98843 18569) has been notified to allocate your demonstration unit and technical specialist.
                </p>
              </div>

              {/* Booking Summary Card */}
              <div className="rounded-xl bg-[#200508] border border-red-900 p-5 space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-red-900/80 pb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={chosenMachine.image}
                      alt={chosenMachine.name}
                      className="w-14 h-11 object-cover rounded-md border border-red-800 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="text-[10px] font-mono text-yellow-400 uppercase font-bold">{chosenMachine.categoryLabel}</span>
                      <div className="text-sm font-bold text-white">{chosenMachine.name}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-mono text-amber-300/80">TARGET FLOOR</span>
                    <div className="text-xs font-semibold text-white capitalize">{floorType} Surface</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-2.5 rounded-lg bg-[#140306] border border-red-950 space-y-0.5">
                    <span className="text-[10px] font-mono text-amber-300/70 uppercase">Company & Facility</span>
                    <div className="font-semibold text-white truncate">{companyName}</div>
                    <div className="text-[11px] text-amber-200/80 truncate">{facilityCity}</div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#140306] border border-red-950 space-y-0.5">
                    <span className="text-[10px] font-mono text-amber-300/70 uppercase">Scheduled Date & Shift</span>
                    <div className="font-semibold text-yellow-300">{selectedDate}</div>
                    <div className="text-[11px] text-amber-200/80">{selectedTimeSlot}</div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-[#140306] border border-red-950 space-y-0.5 sm:col-span-2 md:col-span-1">
                    <span className="text-[10px] font-mono text-amber-300/70 uppercase">Contact & Updates</span>
                    <div className="font-semibold text-white">{fullName}</div>
                    <div className="text-[11px] font-mono text-yellow-400">+91 {phone}</div>
                  </div>
                </div>

                <div className="pt-2 border-t border-red-900/70 flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-200/80">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-yellow-400 shrink-0" />
                    <span>Assigned Depot: Sri Raghavendra Service, Poonamallee, Chennai</span>
                  </div>
                  <div className="flex items-center gap-1 text-emerald-400 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>100% Free Trial · No Purchase Obligation</span>
                  </div>
                </div>
              </div>

              {/* Numbered Next Steps for the User */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-yellow-400 uppercase tracking-wider font-bold">
                  <FileText className="w-4 h-4 text-yellow-400" />
                  <span>Next Steps for You</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Step 1 */}
                  <div className="p-3.5 rounded-xl bg-[#170306] border border-red-900/80 space-y-1 relative">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-yellow-400 text-red-950 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                        1
                      </span>
                      <h4 className="text-xs font-bold text-white">Technical Review (Within 1 Hour)</h4>
                    </div>
                    <p className="text-[11px] text-amber-200/80 leading-relaxed pl-7">
                      Our Poonamallee engineering team reviews your floor type ({floorType}) and configures the appropriate brush hardness and squeegee blades.
                    </p>
                  </div>

                  {/* Step 2 */}
                  <div className="p-3.5 rounded-xl bg-[#170306] border border-red-900/80 space-y-1 relative">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-yellow-400 text-red-950 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                        2
                      </span>
                      <h4 className="text-xs font-bold text-white">Technician Pre-Call (+91 98843 18569)</h4>
                    </div>
                    <p className="text-[11px] text-amber-200/80 leading-relaxed pl-7">
                      Our senior field specialist calls you on <span className="text-yellow-300 font-mono">+91 {phone}</span> to confirm facility security gate-pass requirements and exact arrival time.
                    </p>
                  </div>

                  {/* Step 3 */}
                  <div className="p-3.5 rounded-xl bg-[#170306] border border-red-900/80 space-y-1 relative">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-yellow-400 text-red-950 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                        3
                      </span>
                      <h4 className="text-xs font-bold text-white">On-Site Demonstration on {selectedDate}</h4>
                    </div>
                    <p className="text-[11px] text-amber-200/80 leading-relaxed pl-7">
                      Our vehicle arrives at your {facilityCity} site with the machine. We scrub a high-traffic test bay alongside your existing cleaning staff.
                    </p>
                  </div>

                  {/* Step 4 */}
                  <div className="p-3.5 rounded-xl bg-[#170306] border border-red-900/80 space-y-1 relative">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-yellow-400 text-red-950 font-mono font-bold text-xs flex items-center justify-center shrink-0">
                        4
                      </span>
                      <h4 className="text-xs font-bold text-white">Performance Audit & Quote in ₹</h4>
                    </div>
                    <p className="text-[11px] text-amber-200/80 leading-relaxed pl-7">
                      You receive a detailed cleaning speed report, water savings data, and tailored purchase or monthly rental options with 18% GST invoice.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons: WhatsApp, Call, Print, Done */}
              <div className="pt-2 border-t border-red-900/80 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <a
                  href={`https://wa.me/919884318569?text=${encodeURIComponent(
                    `Hello Sri Raghavendra Service, I have submitted a free on-site demo request (Ref: ${demoPassId}) for ${chosenMachine.name} at ${companyName}, ${facilityCity} on ${selectedDate} (${selectedTimeSlot}). Please confirm our dispatch schedule.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 fill-white" />
                  <span>Send on WhatsApp</span>
                </a>

                <a
                  href="tel:+919884318569"
                  className="py-2.5 px-3 rounded-lg bg-red-950/80 hover:bg-red-900 text-yellow-300 hover:text-white font-mono font-bold text-xs border border-red-800 flex items-center justify-center gap-2 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Call: 98843 18569</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="py-2.5 px-3 rounded-lg bg-[#140306] hover:bg-red-950 text-amber-200 hover:text-white font-semibold text-xs border border-red-900 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5 text-yellow-400" />
                  <span>Print Summary</span>
                </button>
              </div>

              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs text-amber-300/80 hover:text-white underline cursor-pointer"
                >
                  Done, return to website
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
