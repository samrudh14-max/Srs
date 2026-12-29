import React, { useState } from 'react';
import { CLEANING_MACHINES, CleaningMachine } from '../data/machinesData';
import { 
  X, 
  ShoppingCart, 
  CheckCircle2, 
  ShieldCheck, 
  Truck, 
  Phone, 
  FileText, 
  Building2, 
  CreditCard, 
  Plus, 
  Minus, 
  Printer, 
  ArrowRight,
  Sparkles,
  HelpCircle,
  MessageSquare
} from 'lucide-react';

interface BuyMachineModalProps {
  initialMachineId?: string | null;
  onClose: () => void;
  onBookDemoInstead: (machineId: string) => void;
}

export const BuyMachineModal: React.FC<BuyMachineModalProps> = ({
  initialMachineId,
  onClose,
  onBookDemoInstead,
}) => {
  const [selectedMachineId, setSelectedMachineId] = useState<string>(
    initialMachineId || CLEANING_MACHINES[0].id
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [orderType, setOrderType] = useState<'buy' | 'rent'>('buy');

  // Spares and Add-on options
  const [includeAmc, setIncludeAmc] = useState<boolean>(true);
  const [includeSpareBrushes, setIncludeSpareBrushes] = useState<boolean>(true);
  const [includeFastCharger, setIncludeFastCharger] = useState<boolean>(false);

  // Buyer details
  const [customerName, setCustomerName] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [gstin, setGstin] = useState<string>('');
  const [mobileNumber, setMobileNumber] = useState<string>('');
  const [emailAddress, setEmailAddress] = useState<string>('');
  const [deliveryCity, setDeliveryCity] = useState<string>('Chennai');
  const [deliveryState, setDeliveryState] = useState<string>('Tamil Nadu');
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [pincode, setPincode] = useState<string>('');
  const [paymentTerm, setPaymentTerm] = useState<'advance-discount' | 'dispatch-split' | 'commercial-emi'>('advance-discount');

  // Submission state
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [orderConfirmation, setOrderConfirmation] = useState<{
    poNumber: string;
    date: string;
    machine: CleaningMachine;
    quantity: number;
    subtotal: number;
    gstAmount: number;
    grandTotal: number;
    discount: number;
  } | null>(null);

  const activeMachine = CLEANING_MACHINES.find((m) => m.id === selectedMachineId) || CLEANING_MACHINES[0];

  // Price calculations
  const unitBasePrice = orderType === 'buy' ? activeMachine.basePriceInr : Math.round(activeMachine.basePriceInr * 0.08);
  const machineSubtotal = unitBasePrice * quantity;

  // Add-ons cost
  const amcCostPerUnit = orderType === 'buy' ? (activeMachine.category === 'road-sweeper' ? 32000 : activeMachine.category === 'ride-on' ? 24000 : 14000) : 0;
  const sparesCostPerUnit = activeMachine.category === 'road-sweeper' ? 14500 : activeMachine.category === 'ride-on' ? 9500 : 5500;
  const chargerCostPerUnit = 12000;

  const totalAddons = (
    (includeAmc ? amcCostPerUnit : 0) +
    (includeSpareBrushes ? sparesCostPerUnit : 0) +
    (includeFastCharger ? chargerCostPerUnit : 0)
  ) * quantity;

  const grossTotal = machineSubtotal + totalAddons;
  // 3% discount for 100% advance RTGS/NEFT
  const discount = (orderType === 'buy' && paymentTerm === 'advance-discount') ? Math.round(grossTotal * 0.03) : 0;
  const taxableAmount = grossTotal - discount;
  const gstRate = 0.18; // 18% GST for industrial machinery
  const gstAmount = Math.round(taxableAmount * gstRate);
  const grandTotal = taxableAmount + gstAmount;

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !mobileNumber || !companyName) {
      alert('Please enter your Name, Company Name, and Contact Mobile Number.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const generatedPO = `SRS-PO-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setOrderConfirmation({
        poNumber: generatedPO,
        date: new Date().toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }),
        machine: activeMachine,
        quantity,
        subtotal: taxableAmount,
        gstAmount,
        grandTotal,
        discount
      });
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#1a0407] border border-red-800 rounded-2xl shadow-2xl overflow-hidden my-6">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#26060c] border-b border-red-900/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-amber-400 via-yellow-400 to-amber-500 flex items-center justify-center text-red-950 shadow-md">
              <ShoppingCart className="w-5 h-5 text-red-950" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Purchase Cleaning Machinery & Spares
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-yellow-400/20 text-yellow-300 font-semibold border border-yellow-400/40">
                  GST Invoice
                </span>
              </div>
              <p className="text-xs text-amber-200/80">
                Sri Raghavendra Service · Head Office: Poonamallee, Chennai · Pan-India Dispatch
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-amber-200 hover:text-white hover:bg-red-950 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {orderConfirmation ? (
          /* Order Confirmed / Proforma Invoice View */
          <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            <div className="p-5 rounded-xl bg-gradient-to-r from-red-950/80 to-amber-950/50 border border-yellow-400/60 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-yellow-400 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-yellow-400" />
                  <span>Purchase Order & Proforma Invoice Generated</span>
                </div>
                <span className="font-mono text-xs text-amber-200 bg-black/60 px-3 py-1 rounded-md border border-red-900">
                  {orderConfirmation.poNumber}
                </span>
              </div>
              <p className="text-xs text-amber-100/90 leading-relaxed">
                Thank you, <strong className="text-white">{customerName}</strong> ({companyName}). Your machine purchase inquiry has been recorded at Sri Raghavendra Service, Poonamallee Head Office. Our dispatch engineering desk will verify GST details and provide immediate dispatch confirmation.
              </p>
            </div>

            {/* Official Invoice Slip Preview */}
            <div className="p-6 rounded-xl bg-[#120204] border border-red-900 space-y-5 font-sans">
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4 pb-4 border-b border-red-900/80">
                <div>
                  <div className="text-xs text-amber-300 font-mono uppercase tracking-wider">Seller Details</div>
                  <div className="text-base font-bold text-white mt-1">SRI RAGHAVENDRA SERVICE</div>
                  <div className="text-xs text-amber-200/80 mt-0.5">Head Office & Central Service Depot:</div>
                  <div className="text-xs text-amber-200/80">Poonamallee, Chennai - 600056, Tamil Nadu, India</div>
                  <div className="text-xs text-yellow-300 font-mono mt-1">
                    Direct Dispatch: +91 98843 18569 · GSTIN: 33AAACR8843S1ZV
                  </div>
                </div>

                <div className="sm:text-right">
                  <div className="text-xs text-amber-300 font-mono uppercase tracking-wider">Buyer / Consignee</div>
                  <div className="text-sm font-bold text-white mt-1">{companyName}</div>
                  <div className="text-xs text-amber-200/80">Attn: {customerName} ({mobileNumber})</div>
                  <div className="text-xs text-amber-200/80">{deliveryAddress ? `${deliveryAddress}, ` : ''}{deliveryCity}, {deliveryState} {pincode}</div>
                  {gstin && <div className="text-xs text-yellow-300 font-mono mt-1">GSTIN: {gstin}</div>}
                </div>
              </div>

              {/* Line items table */}
              <div className="space-y-3">
                <div className="text-xs font-mono text-yellow-400 uppercase font-semibold">Ordered Equipment</div>
                <div className="rounded-lg border border-red-950 overflow-hidden bg-[#180306]">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#24060b] text-amber-200 font-mono border-b border-red-900">
                      <tr>
                        <th className="p-2.5">Item Description</th>
                        <th className="p-2.5 text-center">HSN</th>
                        <th className="p-2.5 text-center">Qty</th>
                        <th className="p-2.5 text-right">Unit Price (₹)</th>
                        <th className="p-2.5 text-right">Total (₹)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-red-950/80 text-amber-100">
                      <tr>
                        <td className="p-2.5 font-medium">
                          <div className="text-white font-bold">{orderConfirmation.machine.name}</div>
                          <div className="text-[11px] text-amber-300/70">{orderConfirmation.machine.driveType}</div>
                        </td>
                        <td className="p-2.5 text-center font-mono text-amber-300/80">84798999</td>
                        <td className="p-2.5 text-center font-mono font-bold text-white">{orderConfirmation.quantity}</td>
                        <td className="p-2.5 text-right font-mono tabular-nums">
                          ₹{unitBasePrice.toLocaleString('en-IN')}
                        </td>
                        <td className="p-2.5 text-right font-mono tabular-nums font-bold text-white">
                          ₹{(unitBasePrice * orderConfirmation.quantity).toLocaleString('en-IN')}
                        </td>
                      </tr>
                      {includeAmc && (
                        <tr>
                          <td className="p-2.5">
                            <span className="font-semibold text-yellow-300">1-Year Comprehensive AMC Service Contract</span>
                            <div className="text-[10px] text-amber-300/70">4 scheduled preventive visits + emergency breakdown within 4 hours</div>
                          </td>
                          <td className="p-2.5 text-center font-mono text-amber-300/80">998717</td>
                          <td className="p-2.5 text-center font-mono">{orderConfirmation.quantity}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">₹{amcCostPerUnit.toLocaleString('en-IN')}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">₹{(amcCostPerUnit * orderConfirmation.quantity).toLocaleString('en-IN')}</td>
                        </tr>
                      )}
                      {includeSpareBrushes && (
                        <tr>
                          <td className="p-2.5">
                            <span className="font-semibold text-yellow-300">Extra Squeegee & Brush Wear Kit</span>
                            <div className="text-[10px] text-amber-300/70">Heavy-duty oil-resistant polyurethane rubber + polypropylene brushes</div>
                          </td>
                          <td className="p-2.5 text-center font-mono text-amber-300/80">84799090</td>
                          <td className="p-2.5 text-center font-mono">{orderConfirmation.quantity}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">₹{sparesCostPerUnit.toLocaleString('en-IN')}</td>
                          <td className="p-2.5 text-right font-mono tabular-nums">₹{(sparesCostPerUnit * orderConfirmation.quantity).toLocaleString('en-IN')}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* Calculation breakdown */}
                <div className="flex justify-end pt-2">
                  <div className="w-full sm:w-72 space-y-1.5 text-xs">
                    {orderConfirmation.discount > 0 && (
                      <div className="flex justify-between text-green-400">
                        <span>Advance Payment Discount (3%):</span>
                        <span className="font-mono">-₹{orderConfirmation.discount.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-amber-200">
                      <span>Taxable Subtotal:</span>
                      <span className="font-mono font-semibold">₹{orderConfirmation.subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-amber-200">
                      <span>GST (18% HSN Rate):</span>
                      <span className="font-mono font-semibold">₹{orderConfirmation.gstAmount.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-white pt-2 border-t border-red-900">
                      <span className="text-yellow-400">Grand Total Payable:</span>
                      <span className="font-mono text-yellow-400">₹{orderConfirmation.grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="text-[11px] text-right text-amber-300/70 font-mono">
                      (Approx. ₹{(orderConfirmation.grandTotal / 100000).toFixed(2)} Lakhs)
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Next Steps and Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <a
                href={`https://wa.me/919884318569?text=${encodeURIComponent(
                  `Hello Sri Raghavendra Service, I have generated Purchase Order ${orderConfirmation.poNumber} for ${orderConfirmation.quantity}x ${orderConfirmation.machine.name}. Please confirm dispatch timeline.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-lg bg-green-600 hover:bg-green-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Confirm on WhatsApp</span>
              </a>

              <a
                href="tel:+919884318569"
                className="py-3 px-4 rounded-lg bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-red-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md"
              >
                <Phone className="w-4 h-4 text-red-950" />
                <span>Call Dispatch Desk</span>
              </a>

              <button
                onClick={() => window.print()}
                className="py-3 px-4 rounded-lg bg-[#26060c] hover:bg-red-950 text-amber-200 hover:text-white font-semibold text-xs border border-red-900 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-yellow-400" />
                <span>Print / Save Proforma</span>
              </button>
            </div>
          </div>
        ) : (
          /* Purchase Order Form */
          <form onSubmit={handleSubmitOrder} className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            {/* Step 1: Select Machine & Mode */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-yellow-400 uppercase tracking-wider font-bold">
                  1. Select Equipment & Order Model
                </span>
                <div className="flex items-center gap-1 p-1 bg-[#120204] border border-red-900 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setOrderType('buy')}
                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all cursor-pointer ${
                      orderType === 'buy'
                        ? 'bg-yellow-400 text-red-950 shadow-sm'
                        : 'text-amber-200/70 hover:text-white'
                    }`}
                  >
                    Direct Machine Purchase
                  </button>
                  <button
                    type="button"
                    onClick={() => setOrderType('rent')}
                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all cursor-pointer ${
                      orderType === 'rent'
                        ? 'bg-yellow-400 text-red-950 shadow-sm'
                        : 'text-amber-200/70 hover:text-white'
                    }`}
                  >
                    Monthly Rental
                  </button>
                </div>
              </div>

              {/* Machine Picker Grid (4 Machines) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {CLEANING_MACHINES.map((machine) => (
                  <button
                    key={machine.id}
                    type="button"
                    onClick={() => setSelectedMachineId(machine.id)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      selectedMachineId === machine.id
                        ? 'bg-gradient-to-b from-red-950 to-amber-950/70 border-yellow-400 ring-2 ring-yellow-400/40 shadow-lg'
                        : 'bg-[#150306] border-red-900 hover:border-red-700'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-black/40">
                        <img
                          src={machine.image}
                          alt={machine.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-1 right-1 bg-black/80 px-1.5 py-0.5 rounded text-[10px] font-mono text-yellow-300 font-bold border border-red-900">
                          {machine.category === 'road-sweeper' ? 'Road Sweeper' : machine.category === 'ride-on' ? 'Ride-On' : machine.category === 'walk-behind' ? 'Walk-Behind' : 'Single Disc'}
                        </div>
                      </div>
                      <div className="font-bold text-white text-xs line-clamp-1">{machine.name}</div>
                      <div className="text-[11px] text-amber-200/80 font-mono">
                        {orderType === 'buy' 
                          ? `₹${machine.basePriceInr.toLocaleString('en-IN')}` 
                          : `₹${(machine.basePriceInr * 0.08 | 0).toLocaleString('en-IN')}/mo`}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Machine Specs & Quantity Configuration */}
            <div className="p-4 rounded-xl bg-[#140205] border border-red-900/80 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-8 flex items-center gap-4">
                <img
                  src={activeMachine.image}
                  alt={activeMachine.name}
                  className="w-20 h-16 object-cover rounded-lg border border-red-900 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-white">{activeMachine.name}</div>
                  <div className="text-xs text-amber-200/80">{activeMachine.driveType}</div>
                  <div className="text-xs text-yellow-400 font-mono font-semibold">
                    Unit Price: ₹{unitBasePrice.toLocaleString('en-IN')} {orderType === 'buy' ? '(Excl. GST)' : 'per month'}
                  </div>
                </div>
              </div>

              {/* Quantity Counter */}
              <div className="md:col-span-4 flex items-center justify-between md:justify-end gap-3 bg-[#200509] p-2.5 rounded-lg border border-red-900">
                <span className="text-xs text-amber-100 font-medium">Quantity:</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-7 h-7 rounded bg-red-950 text-white flex items-center justify-center border border-red-800 hover:bg-red-900 cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-8 text-center font-mono font-bold text-white text-sm">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-7 h-7 rounded bg-red-950 text-white flex items-center justify-center border border-red-800 hover:bg-red-900 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Step 2: Spares, AMC & Add-ons */}
            <div className="space-y-3">
              <span className="text-xs font-mono text-yellow-400 uppercase tracking-wider font-bold">
                2. Factory Spares & Maintenance Contracts
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <label className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  includeAmc ? 'bg-amber-400/10 border-yellow-400 text-white' : 'bg-[#150306] border-red-900 text-amber-200/70'
                }`}>
                  <input
                    type="checkbox"
                    checked={includeAmc}
                    onChange={(e) => setIncludeAmc(e.target.checked)}
                    className="mt-0.5 accent-yellow-400"
                  />
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-white">1-Year Full AMC Service</div>
                    <div className="text-[11px] text-amber-200/80">4 periodic servicings + breakdown response</div>
                    <div className="text-[11px] font-mono text-yellow-300 font-semibold mt-1">
                      +₹{amcCostPerUnit.toLocaleString('en-IN')}/unit
                    </div>
                  </div>
                </label>

                <label className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  includeSpareBrushes ? 'bg-amber-400/10 border-yellow-400 text-white' : 'bg-[#150306] border-red-900 text-amber-200/70'
                }`}>
                  <input
                    type="checkbox"
                    checked={includeSpareBrushes}
                    onChange={(e) => setIncludeSpareBrushes(e.target.checked)}
                    className="mt-0.5 accent-yellow-400"
                  />
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-white">Spare Squeegee & Brush Set</div>
                    <div className="text-[11px] text-amber-200/80">Complete backup wear components</div>
                    <div className="text-[11px] font-mono text-yellow-300 font-semibold mt-1">
                      +₹{sparesCostPerUnit.toLocaleString('en-IN')}/unit
                    </div>
                  </div>
                </label>

                <label className={`p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
                  includeFastCharger ? 'bg-amber-400/10 border-yellow-400 text-white' : 'bg-[#150306] border-red-900 text-amber-200/70'
                }`}>
                  <input
                    type="checkbox"
                    checked={includeFastCharger}
                    onChange={(e) => setIncludeFastCharger(e.target.checked)}
                    className="mt-0.5 accent-yellow-400"
                  />
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-white">Surge-Protected Fast Charger</div>
                    <div className="text-[11px] text-amber-200/80">Microprocessor 230V Indian plug</div>
                    <div className="text-[11px] font-mono text-yellow-300 font-semibold mt-1">
                      +₹{chargerCostPerUnit.toLocaleString('en-IN')}/unit
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Step 3: Buyer & GST Invoicing Details */}
            <div className="space-y-3">
              <span className="text-xs font-mono text-yellow-400 uppercase tracking-wider font-bold">
                3. Buyer & GST Invoicing Details
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs text-amber-100 font-medium mb-1">
                    Contact Person Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. R. Venkatesh"
                    className="w-full px-3 py-2 text-xs bg-[#120204] border border-red-900 rounded-lg text-white placeholder-amber-200/40 focus:border-yellow-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-amber-100 font-medium mb-1">
                    Company / Facility Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Apex Precision Engineering Ltd."
                    className="w-full px-3 py-2 text-xs bg-[#120204] border border-red-900 rounded-lg text-white placeholder-amber-200/40 focus:border-yellow-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-amber-100 font-medium mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="flex">
                    <span className="px-3 py-2 bg-[#26060b] border border-r-0 border-red-900 rounded-l-lg text-xs font-mono text-amber-300">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      placeholder="98843 18569"
                      className="w-full px-3 py-2 text-xs bg-[#120204] border border-red-900 rounded-r-lg text-white font-mono placeholder-amber-200/40 focus:border-yellow-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-amber-100 font-medium mb-1">
                    GSTIN (For 18% Input Tax Credit)
                  </label>
                  <input
                    type="text"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    placeholder="33AAAAA0000A1Z5"
                    className="w-full px-3 py-2 text-xs bg-[#120204] border border-red-900 rounded-lg text-white font-mono placeholder-amber-200/40 focus:border-yellow-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs text-amber-100 font-medium mb-1">
                    Delivery City & State
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={deliveryCity}
                      onChange={(e) => setDeliveryCity(e.target.value)}
                      placeholder="Chennai"
                      className="w-full px-3 py-2 text-xs bg-[#120204] border border-red-900 rounded-lg text-white focus:border-yellow-400 focus:outline-none"
                    />
                    <select
                      value={deliveryState}
                      onChange={(e) => setDeliveryState(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#120204] border border-red-900 rounded-lg text-white focus:border-yellow-400 focus:outline-none"
                    >
                      <option value="Tamil Nadu">Tamil Nadu</option>
                      <option value="Karnataka">Karnataka</option>
                      <option value="Andhra Pradesh">Andhra Pradesh</option>
                      <option value="Telangana">Telangana</option>
                      <option value="Maharashtra">Maharashtra</option>
                      <option value="Gujarat">Gujarat</option>
                      <option value="Other India">Other State (Pan-India)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-amber-100 font-medium mb-1">
                    Delivery Pincode
                  </label>
                  <input
                    type="text"
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="600056"
                    className="w-full px-3 py-2 text-xs bg-[#120204] border border-red-900 rounded-lg text-white font-mono placeholder-amber-200/40 focus:border-yellow-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Step 4: Commercial Payment Option */}
            <div className="space-y-3">
              <span className="text-xs font-mono text-yellow-400 uppercase tracking-wider font-bold">
                4. Payment Terms & Settlement Mode
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentTerm('advance-discount')}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    paymentTerm === 'advance-discount'
                      ? 'bg-amber-400/15 border-yellow-400 text-white shadow-md'
                      : 'bg-[#150306] border-red-900 text-amber-200/70 hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">100% Advance RTGS</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-green-500/20 text-green-300 font-bold border border-green-500/40">
                      Save 3%
                    </span>
                  </div>
                  <div className="text-[11px] text-amber-200/80 mt-1">
                    Direct NEFT/RTGS bank transfer with instant 3% early payment cash discount.
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentTerm('dispatch-split')}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    paymentTerm === 'dispatch-split'
                      ? 'bg-amber-400/15 border-yellow-400 text-white shadow-md'
                      : 'bg-[#150306] border-red-900 text-amber-200/70 hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold text-white">30% Advance + 70% Dispatch</div>
                  <div className="text-[11px] text-amber-200/80 mt-1">
                    Standard B2B milestone terms against proforma and dispatch lorry receipt (LR).
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentTerm('commercial-emi')}
                  className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                    paymentTerm === 'commercial-emi'
                      ? 'bg-amber-400/15 border-yellow-400 text-white shadow-md'
                      : 'bg-[#150306] border-red-900 text-amber-200/70 hover:text-white'
                  }`}
                >
                  <div className="text-xs font-bold text-white">Equipment Leasing / EMI</div>
                  <div className="text-[11px] text-amber-200/80 mt-1">
                    12 to 24-month commercial equipment loan support with partner NBFCs.
                  </div>
                </button>
              </div>
            </div>

            {/* Price Summary Banner */}
            <div className="p-4 rounded-xl bg-[#120204] border border-red-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs text-amber-300 font-mono">
                  Order Summary ({quantity}x {activeMachine.name}):
                </div>
                <div className="text-xs text-amber-200/80">
                  Taxable: ₹{taxableAmount.toLocaleString('en-IN')} + 18% GST (₹{gstAmount.toLocaleString('en-IN')})
                </div>
              </div>

              <div className="sm:text-right">
                <div className="text-xs text-amber-200/70 uppercase tracking-wider font-mono">Total Estimated Payable</div>
                <div className="text-2xl font-extrabold font-mono text-yellow-400">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </div>
                <div className="text-[11px] text-amber-300/80 font-mono">
                  (₹{(grandTotal / 100000).toFixed(2)} Lakhs)
                </div>
              </div>
            </div>

            {/* Bottom Form Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookDemoInstead(activeMachine.id);
                }}
                className="text-xs text-amber-300 hover:text-yellow-400 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <HelpCircle className="w-4 h-4" />
                <span>Prefer to see it on-site first? Book Free Demo</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3 text-xs font-bold uppercase tracking-wider text-red-950 bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-300 rounded-lg shadow-xl shadow-yellow-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Generating Proforma PO...</span>
                ) : (
                  <>
                    <span>Confirm Purchase Order & Proforma</span>
                    <ArrowRight className="w-4 h-4 text-red-950" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
