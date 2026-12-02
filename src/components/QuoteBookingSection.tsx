import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Minus, Plus, RotateCcw } from 'lucide-react';
import { ADD_ONS, SERVICES, ServiceId } from '../data/maidsData';

interface QuoteBookingSectionProps {
  selectedService: ServiceId;
  onChangeService: (service: ServiceId) => void;
}

type FrequencyId = 'onetime' | 'monthly' | 'biweekly' | 'weekly';

const FREQUENCIES: { id: FrequencyId; label: string; discountPct: number }[] = [
  { id: 'onetime', label: 'One-Time', discountPct: 0 },
  { id: 'monthly', label: 'Monthly (-10%)', discountPct: 10 },
  { id: 'biweekly', label: 'Bi-Weekly (-15%)', discountPct: 15 },
  { id: 'weekly', label: 'Weekly (-20%)', discountPct: 20 },
];

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  zipCode?: string;
}

export function QuoteBookingSection({
  selectedService,
  onChangeService,
}: QuoteBookingSectionProps) {
  const [metro, setMetro] = useState<'Austin' | 'Houston'>('Austin');
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [frequency, setFrequency] = useState<FrequencyId>('biweekly');
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);

  // Form fields
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService === 'deep' || selectedService === 'makeready') {
      setFrequency('onetime');
    }
  }, [selectedService]);

  const activeService = SERVICES.find((s) => s.id === selectedService) ?? SERVICES[0];
  const activeFreq = FREQUENCIES.find((f) => f.id === frequency) ?? FREQUENCIES[0];

  // Estimate math
  const basePrice = activeService.startingPrice;
  const bedroomExtra = Math.max(0, bedrooms - 2) * (selectedService === 'commercial' ? 35 : 25);
  const bathroomExtra = Math.max(0, bathrooms - 1) * 28;
  const addOnsTotal = ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).reduce(
    (sum, item) => sum + item.price,
    0,
  );

  const subtotal = basePrice + bedroomExtra + bathroomExtra + addOnsTotal;
  const discountRate =
    selectedService === 'routine' || selectedService === 'commercial'
      ? activeFreq.discountPct
      : 0;
  const discountAmount = Math.round((subtotal * discountRate) / 100);
  const estimatedTotal = subtotal - discountAmount;

  const baseMinutes =
    selectedService === 'routine'
      ? 120
      : selectedService === 'deep'
        ? 210
        : selectedService === 'makeready'
          ? 240
          : 150;
  const addOnMinutes = ADD_ONS.filter((a) => selectedAddOns.includes(a.id)).reduce(
    (sum, item) => sum + item.minutes,
    0,
  );
  const totalMinutes =
    baseMinutes + Math.max(0, bedrooms - 2) * 25 + Math.max(0, bathrooms - 1) * 25 + addOnMinutes;
  const hoursLow = (totalMinutes / 60).toFixed(1);
  const hoursHigh = ((totalMinutes + 45) / 60).toFixed(1);

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address for your estimate copy.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      nextErrors.phone = 'Enter a 10-digit Texas or US phone number.';
    }
    const zipDigits = zipCode.replace(/\D/g, '');
    if (zipDigits.length !== 5) {
      nextErrors.zipCode = 'Enter your 5-digit service ZIP code.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    const code = `MM-${metro === 'Austin' ? 'ATX' : 'HOU'}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setZipCode('');
    setPreferredDate('');
    setNotes('');
    setErrors({});
  };

  return (
    <section id="quote" className="py-12 sm:py-14 lg:py-16 border-b border-[#E4E2DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <p className="text-xs sm:text-sm font-medium text-[#1B4D3E] mb-1.5">
            Transparent Pricing &amp; Booking
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#161B18]">
            Build your instant cleaning estimate.
          </h2>
          <p className="text-sm sm:text-base text-[#525B56] mt-1.5 leading-relaxed">
            Configure your home or office specs below for an immediate price range, then reserve
            your preferred arrival window with our local dispatch team.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Calculator Column */}
          <div className="lg:col-span-7 bg-white border border-[#E4E2DA] rounded-2xl p-5 sm:p-7">
            <div className="space-y-6">
              {/* Step 1: Metro & Service */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <span className="block text-xs font-semibold text-[#161B18] mb-2">
                    Service Area
                  </span>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#F2F1EC] rounded-xl border border-[#E4E2DA]">
                    {(['Austin', 'Houston'] as const).map((city) => (
                      <button
                        key={city}
                        type="button"
                        onClick={() => setMetro(city)}
                        className={`min-h-10 px-3 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                          metro === city
                            ? 'bg-white text-[#161B18] shadow-xs'
                            : 'text-[#525B56] hover:text-[#161B18]'
                        }`}
                      >
                        {city}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service-select"
                    className="block text-xs font-semibold text-[#161B18] mb-2"
                  >
                    Cleaning Type
                  </label>
                  <select
                    id="service-select"
                    value={selectedService}
                    onChange={(e) => onChangeService(e.target.value as ServiceId)}
                    className="w-full min-h-12 px-3.5 py-2.5 text-sm font-medium text-[#161B18] bg-white border border-[#E4E2DA] rounded-xl focus:border-[#1B4D3E]"
                  >
                    {SERVICES.map((svc) => (
                      <option key={svc.id} value={svc.id}>
                        {svc.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Step 2: Property Size Steppers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex items-center justify-between p-4 rounded-xl border border-[#E4E2DA] bg-[#FAFAF8]">
                  <div>
                    <p className="text-sm font-semibold text-[#161B18]">
                      {selectedService === 'commercial' ? 'Zones / Rooms' : 'Bedrooms'}
                    </p>
                    <p className="text-xs text-[#525B56]">
                      {selectedService === 'commercial' ? 'Private offices & bays' : 'Sleeping rooms'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setBedrooms((b) => Math.max(1, b - 1))}
                      aria-label="Decrease bedrooms"
                      className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E4E2DA] bg-white text-[#161B18] hover:bg-[#F2F1EC] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-7 text-center font-mono text-base font-semibold text-[#161B18] tabular-nums">
                      {bedrooms}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBedrooms((b) => Math.min(7, b + 1))}
                      aria-label="Increase bedrooms"
                      className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E4E2DA] bg-white text-[#161B18] hover:bg-[#F2F1EC] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl border border-[#E4E2DA] bg-[#FAFAF8]">
                  <div>
                    <p className="text-sm font-semibold text-[#161B18]">Bathrooms</p>
                    <p className="text-xs text-[#525B56]">Full &amp; half baths</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setBathrooms((b) => Math.max(1, b - 1))}
                      aria-label="Decrease bathrooms"
                      className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E4E2DA] bg-white text-[#161B18] hover:bg-[#F2F1EC] cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-7 text-center font-mono text-base font-semibold text-[#161B18] tabular-nums">
                      {bathrooms}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBathrooms((b) => Math.min(6, b + 1))}
                      aria-label="Increase bathrooms"
                      className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-[#E4E2DA] bg-white text-[#161B18] hover:bg-[#F2F1EC] cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 3: Cadence */}
              {(selectedService === 'routine' || selectedService === 'commercial') && (
                <div>
                  <span className="block text-xs font-semibold text-[#161B18] mb-2">
                    Visit Frequency (Recurring Savings)
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {FREQUENCIES.map((freq) => {
                      const active = frequency === freq.id;
                      return (
                        <button
                          key={freq.id}
                          type="button"
                          onClick={() => setFrequency(freq.id)}
                          className={`min-h-11 px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl border transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                              : 'bg-white text-[#525B56] border-[#E4E2DA] hover:text-[#161B18] hover:border-[#161B18]/30'
                          }`}
                        >
                          {freq.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Step 4: Specialty Add-ons */}
              <div>
                <span className="block text-xs font-semibold text-[#161B18] mb-2">
                  Optional A La Carte Add-Ons
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ADD_ONS.map((addon) => {
                    const checked = selectedAddOns.includes(addon.id);
                    return (
                      <label
                        key={addon.id}
                        className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors min-h-12 ${
                          checked
                            ? 'bg-[#1B4D3E]/5 border-[#1B4D3E] text-[#161B18]'
                            : 'bg-[#FAFAF8] border-[#E4E2DA] text-[#525B56] hover:border-[#161B18]/30'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 text-sm font-medium text-[#161B18]">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleAddOn(addon.id)}
                            className="w-4 h-4 accent-[#1B4D3E] rounded"
                          />
                          <span>{addon.label}</span>
                        </span>
                        <span className="font-mono text-xs font-semibold text-[#161B18] tabular-nums shrink-0">
                          +${addon.price}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Estimate Summary Bar */}
            <div className="mt-8 pt-6 border-t border-[#E4E2DA] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1 text-sm text-[#525B56]">
                <p>
                  Estimated team duration:{' '}
                  <strong className="text-[#161B18] tabular-nums">
                    {hoursLow}–{hoursHigh} hrs
                  </strong>{' '}
                  (2-person W-2 crew)
                </p>
                {discountAmount > 0 && (
                  <p className="text-[#1B4D3E] font-medium tabular-nums">
                    Recurring plan savings applied: -${discountAmount} per visit
                  </p>
                )}
              </div>

              <div className="sm:text-right">
                <p className="text-xs font-medium text-[#525B56]">Estimated Total</p>
                <p className="font-display text-3xl sm:text-4xl font-semibold text-[#161B18] tabular-nums">
                  ${estimatedTotal}
                </p>
              </div>
            </div>
          </div>

          {/* Right Booking / Lead Form Column */}
          <div className="lg:col-span-5 bg-[#F2F1EC] border border-[#E4E2DA] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            {submittedRef ? (
              <div className="my-auto py-6 space-y-5">
                <div className="inline-flex items-center gap-2 text-[#1B4D3E] font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Estimate &amp; Request Confirmed</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#161B18]">
                  Thank you, {fullName.split(' ')[0]}.
                </h3>
                <p className="text-sm text-[#525B56] leading-relaxed">
                  Our {metro} scheduling coordinator has received your {activeService.title.toLowerCase()} request
                  for ZIP <strong className="text-[#161B18] tabular-nums">{zipCode}</strong>. We will reach out
                  to <strong className="text-[#161B18]">{phone}</strong> within 2 business hours to lock in your arrival window.
                </p>

                <div className="bg-white border border-[#E4E2DA] rounded-xl p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#525B56]">Reference ID</span>
                    <span className="font-mono font-semibold text-[#161B18] tabular-nums">
                      {submittedRef}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#525B56]">Estimated Total</span>
                    <span className="font-mono font-semibold text-[#161B18] tabular-nums">
                      ${estimatedTotal}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#525B56]">Scope</span>
                    <span className="text-[#161B18] font-medium tabular-nums">
                      {bedrooms} Bed · {bathrooms} Bath
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#161B18] bg-white border border-[#E4E2DA] hover:bg-[#FAFAF8] rounded-lg transition-colors cursor-pointer min-h-11"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Create Another Estimate
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="pb-3 border-b border-[#E4E2DA]">
                  <h3 className="font-display text-xl font-semibold text-[#161B18]">
                    Lock In Your {metro} Window
                  </h3>
                  <p className="text-xs sm:text-sm text-[#525B56] mt-1">
                    No payment charged until cleaning is complete.
                  </p>
                </div>

                <div>
                  <label htmlFor="full-name" className="block text-xs font-semibold text-[#161B18] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="Claire Henderson"
                    className="w-full min-h-11 px-3.5 py-2 text-sm bg-white border border-[#E4E2DA] rounded-xl text-[#161B18] placeholder:text-[#525B56]/60"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-[#161B18] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="you@example.com"
                      className="w-full min-h-11 px-3.5 py-2 text-sm bg-white border border-[#E4E2DA] rounded-xl text-[#161B18] placeholder:text-[#525B56]/60"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-[#161B18] mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="(512) 555-0148"
                      className="w-full min-h-11 px-3.5 py-2 text-sm bg-white border border-[#E4E2DA] rounded-xl text-[#161B18] placeholder:text-[#525B56]/60"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="zip" className="block text-xs font-semibold text-[#161B18] mb-1.5">
                      Service ZIP Code *
                    </label>
                    <input
                      id="zip"
                      type="text"
                      inputMode="numeric"
                      maxLength={5}
                      value={zipCode}
                      onChange={(e) => {
                        setZipCode(e.target.value);
                        if (errors.zipCode) setErrors((prev) => ({ ...prev, zipCode: undefined }));
                      }}
                      placeholder={metro === 'Austin' ? '78704' : '77007'}
                      className="w-full min-h-11 px-3.5 py-2 text-sm bg-white border border-[#E4E2DA] rounded-xl text-[#161B18] placeholder:text-[#525B56]/60 font-mono tabular-nums"
                    />
                    {errors.zipCode && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.zipCode}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="preferred-date" className="block text-xs font-semibold text-[#161B18] mb-1.5">
                      Preferred Date
                    </label>
                    <input
                      id="preferred-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full min-h-11 px-3.5 py-2 text-sm bg-white border border-[#E4E2DA] rounded-xl text-[#161B18]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-xs font-semibold text-[#161B18] mb-1.5">
                    Special Priorities or Pet Notes
                  </label>
                  <textarea
                    id="notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="E.g., friendly golden retriever, focus on master bath stone..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E4E2DA] rounded-xl text-[#161B18] placeholder:text-[#525B56]/60"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-12 px-5 py-3 text-sm sm:text-base font-semibold text-white bg-[#1B4D3E] hover:bg-[#143B2F] rounded-xl transition-colors duration-150 cursor-pointer"
                >
                  Request Booking for ${estimatedTotal}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
