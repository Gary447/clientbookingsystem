'use client';

import { useState } from 'react';
import { format } from 'date-fns';
import ServiceCard from '@/components/ServiceCard';
import BookingCalendar from '@/components/BookingCalendar';
import TimeSlotPicker from '@/components/TimeSlotPicker';
import BookingForm from '@/components/BookingForm';
import { formatBookingDate, formatBookingTime } from '@/lib/bookingSlots';
import { SERVICES, type Service } from '@/lib/catalog';

const STEPS = ['Session', 'Date & time', 'Your details'];

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="mb-5 text-sm text-muted transition-colors hover:text-white">
      ← Back
    </button>
  );
}

export default function BookPage() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState<Service | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePayment = async (details: { name: string; email: string; phone: string }) => {
    if (!service || !date || !time) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: details.name,
          customerEmail: details.email,
          customerPhone: details.phone,
          bookingDate: format(date, 'yyyy-MM-dd'),
          bookingTime: time,
          serviceId: service.id,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to start payment');
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="glow">
      <div className="mx-auto max-w-4xl px-4 pb-24 pt-14">
        <div className="text-center">
          <p className="eyebrow">Book</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white">Book a session</h1>
        </div>

        {/* Progress */}
        <ol className="mx-auto mt-8 flex max-w-md items-center justify-between gap-2 text-xs">
          {STEPS.map((label, i) => (
            <li key={label} className="flex flex-1 flex-col items-center gap-2">
              <span className={`h-1 w-full rounded-full ${i <= step ? 'bg-accent' : 'bg-line'}`} />
              <span className={i === step ? 'font-semibold text-white' : 'text-muted'}>{label}</span>
            </li>
          ))}
        </ol>

        <div className="card mt-8 p-5 sm:p-8">
          {step === 0 && (
            <>
              <h2 className="font-display text-xl font-semibold text-white">Choose a session</h2>
              <div className="mt-5 space-y-3">
                {SERVICES.map((s) => (
                  <ServiceCard key={s.id} service={s} selected={service?.id === s.id} onSelect={setService} />
                ))}
              </div>
              <div className="mt-6 flex justify-end">
                <button onClick={() => setStep(1)} disabled={!service} className="btn-primary">
                  Continue →
                </button>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <BackButton onClick={() => setStep(0)} />
              <h2 className="font-display text-xl font-semibold text-white">Pick a date & time</h2>
              <p className="mt-1 text-sm text-muted">{service?.name}</p>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <BookingCalendar
                  selectedDate={date}
                  onDateSelect={(d) => {
                    setDate(d);
                    setTime(null);
                  }}
                />
                <div>
                  <h3 className="mb-3 text-sm font-semibold text-white">
                    {date ? `Times — ${format(date, 'EEE d MMM')}` : 'Select a date first'}
                  </h3>
                  {date ? (
                    <TimeSlotPicker date={date} selectedSlot={time} onSlotSelect={setTime} />
                  ) : (
                    <div className="flex h-32 items-center justify-center rounded-xl border border-dashed border-line">
                      <p className="text-sm text-muted">Pick a date to see times</p>
                    </div>
                  )}
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button onClick={() => setStep(2)} disabled={!date || !time} className="btn-primary">
                  Continue →
                </button>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <BackButton onClick={() => setStep(1)} />
              <h2 className="font-display text-xl font-semibold text-white">Your details</h2>

              <div className="mt-5 space-y-2 rounded-xl border border-line bg-raised p-4 text-sm">
                <Row label="Session" value={service?.name} />
                <Row label="Date" value={date ? formatBookingDate(format(date, 'yyyy-MM-dd')) : ''} />
                <Row label="Time" value={time ? formatBookingTime(time) : ''} />
                <div className="flex justify-between border-t border-line pt-2">
                  <span className="text-white">Total</span>
                  <span className="font-display text-lg font-bold text-accent">{service?.price}</span>
                </div>
              </div>

              {error && (
                <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-300">{error}</p>
              )}

              <div className="mt-6">
                <BookingForm onSubmit={handlePayment} loading={loading} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value?: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted">{label}</span>
      <span className="text-right font-medium text-white">{value}</span>
    </div>
  );
}
