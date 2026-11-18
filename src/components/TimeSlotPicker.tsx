'use client';

import { useEffect, useState } from 'react';
import { format } from 'date-fns';
import type { TimeSlot } from '@/lib/bookingSlots';

interface TimeSlotPickerProps {
  date: Date;
  selectedSlot: string | null;
  onSlotSelect: (slot: string) => void;
}

export default function TimeSlotPicker({ date, selectedSlot, onSlotSelect }: TimeSlotPickerProps) {
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/available-slots?date=${format(date, 'yyyy-MM-dd')}`)
      .then((r) => r.json())
      .then((data) => setSlots(data.slots || []))
      .catch(() => setSlots([]))
      .finally(() => setLoading(false));
  }, [date]);

  if (loading) {
    return (
      <div className="flex h-24 items-center justify-center">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
      </div>
    );
  }

  if (slots.length === 0) {
    return <p className="py-6 text-center text-sm text-muted">No slots available for this date.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {slots.map((slot) => (
        <button
          key={slot.id}
          onClick={() => slot.available && onSlotSelect(slot.time)}
          disabled={!slot.available}
          className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors ${
            selectedSlot === slot.time
              ? 'border-accent bg-accent text-ink'
              : slot.available
                ? 'border-line bg-raised text-white hover:border-white/30'
                : 'cursor-not-allowed border-line text-muted/40'
          }`}
        >
          {slot.label}
        </button>
      ))}
    </div>
  );
}
