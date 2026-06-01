'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import ServiceCard, { type Service } from '@/components/ServiceCard';
import BookingCalendar from '@/components/BookingCalendar';
import TimeSlotPicker from '@/components/TimeSlotPicker';
import BookingForm from '@/components/BookingForm';
import { formatBookingDate, formatBookingTime } from '@/lib/bookingSlots';

const SERVICES: Service[] = [
  {
    id: 'consultation',
    name: 'Initial Consultation',
    description: 'A 1-hour introductory session to discuss your goals and create a personalised plan.',
    duration: '1 hour',
    price: '£50',
    priceInPence: 5000,
  },
  {
    id: 'full-session',
    name: 'Full Session',
    description: 'An in-depth 2-hour session covering everything in detail with full written notes.',
    duration: '2 hours',
    price: '£150',
    priceInPence: 15000,
  },
  {
    id: 'follow-up',
    name: 'Follow-up Session',
    description: 'A 45-minute follow-up to review progress and adjust your plan as needed.',
    duration: '45 minutes',
    price: '£75',
    priceInPence: 7500,
  },
];

const STEPS = ['Service', 'Date & Time', 'Your Details', 'Payment'];

export default function HomePage() {
  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canProceedStep0 = !!selectedService;
  const canProceedStep1 = !!selectedDate && !!selectedTime;

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    setSelectedTime(null);
  };

  const handlePayment = async (details: { name: string; email: string; phone: string }) => {
    if (!selectedService || !selectedDate || !selectedTime) return;
    setPaymentLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: details.name,
          customerEmail: details.email,
          customerPhone: details.phone,
          bookingDate: format(selectedDate, 'yyyy-MM-dd'),
          bookingTime: selectedTime,
          service: selectedService.name,
          servicePrice: selectedService.price,
          priceInPence: selectedService.priceInPence,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to create checkout session');
      if (data.url) window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setPaymentLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-slate-800 text-base leading-tight">Book an Appointment</h1>
              <p className="text-slate-400 text-xs">Secure online booking</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500">
            <svg className="w-3.5 h-3.5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Payments secured by Stripe
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8">
          {STEPS.map((label, i) => (
            <div key={label} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    i < step
                      ? 'bg-indigo-600 text-white'
                      : i === step
                        ? 'bg-indigo-600 text-white ring-4 ring-indigo-100'
                        : 'bg-slate-200 text-slate-500'
                  }`}
                >
                  {i < step ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <polyline points="20 6 9 17 4 12" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <span className={`text-xs mt-1 font-medium hidden sm:block ${i === step ? 'text-indigo-600' : 'text-slate-400'}`}>
                  {label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`h-0.5 w-12 sm:w-20 mx-1 mb-4 ${i < step ? 'bg-indigo-600' : 'bg-slate-200'}`} />
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          {/* Step 0: Select Service */}
          {step === 0 && (
            <div className="p-6 sm:p-8">
              <h2 className="text-xl font-bold text-slate-800 mb-1">Choose a Service</h2>
              <p className="text-slate-500 text-sm mb-6">Select the service you'd like to book.</p>
              <div className="space-y-3">
                {SERVICES.map((s) => (
                  <ServiceCard
                    key={s.id}
                    service={s}
                    selected={selectedService?.id === s.id}
                    onSelect={setSelectedService}
                  />
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setStep(1)}
                  disabled={!canProceedStep0}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-6 rounded-xl transition-colors flex items-center gap-2"
                >
                  Continue
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step 1: Date & Time */}
          {step === 1 && (
            <div className="p-6 sm:p-8">
              <button onClick={() => setStep(0)} className="flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600 mb-4 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </button>
              <h2 className="text-xl font-bold text-slate-800 mb-1">Choose a Date & Time</h2>
              <p className="text-slate-500 text-sm mb-6">
                Booking: <strong className="text-slate-700">{selectedService?.name}</strong>
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-600 mb-3">Select a Date</h3>
                  <BookingCalendar selectedDate={selectedDate} onDateSelect={handleDateSelect} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-600 mb-3">
                    {selectedDate
                      ? `Available Times — ${format(selectedDate, 'EEE d MMM')}`
                      : 'Select a date first'}
                  </h3>
                  {selectedDate ? (
                    <TimeSlotPicker
                      date={selectedDate}
                      selectedSlot={selectedTime}
                      onSlotSelect={setSelectedTime}
                    />
                  ) : (
                    <div className="h-32 flex items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-300">
                      <p className="text-slate-400 text-sm">Pick a date to see available times</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  disabled={!canProceedStep1}
                  className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-6 rounded-xl transition-colors flex items-center gap-2"
                >
                  Continue
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Your Details */}
          {step === 2 && (
            <div className="p-6 sm:p-8">
              <button onClick={() => setStep(1)} className="flex items-center gap-1 text-sm text-slate-500 hover:text-indigo-600 mb-4 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </button>
              <h2 className="text-xl font-bold text-slate-800 mb-1">Your Details</h2>
              <p className="text-slate-500 text-sm mb-6">Almost there! Fill in your contact details to complete the booking.</p>

              {/* Booking summary */}
              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-4 mb-6">
                <h3 className="text-xs font-semibold text-indigo-700 uppercase tracking-wide mb-2">Booking Summary</h3>
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Service</span>
                    <span className="font-semibold text-slate-800">{selectedService?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Date</span>
                    <span className="font-semibold text-slate-800">{selectedDate ? formatBookingDate(format(selectedDate, 'yyyy-MM-dd')) : ''}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Time</span>
                    <span className="font-semibold text-slate-800">{selectedTime ? formatBookingTime(selectedTime) : ''}</span>
                  </div>
                  <div className="flex justify-between border-t border-indigo-200 pt-2 mt-2">
                    <span className="text-slate-700 font-medium">Total</span>
                    <span className="font-bold text-indigo-700 text-base">{selectedService?.price}</span>
                  </div>
                </div>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4 text-sm text-red-700">
                  {error}
                </div>
              )}

              <BookingForm onSubmit={handlePayment} loading={paymentLoading} />
            </div>
          )}
        </div>

        {/* Trust badges */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            SSL Encrypted
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            Powered by Stripe
          </div>
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Confirmation email sent instantly
          </div>
        </div>
      </main>
    </div>
  );
}
