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
      <div className="flex items-center justify-center h-24">
        <div className="animate-spin w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <p className="text-slate-500 text-sm text-center py-6">No slots available for this date.</p>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
      {slots.map((slot) => (
        <button
          key={slot.id}
          onClick={() => slot.available && onSlotSelect(slot.time)}
          disabled={!slot.available}
          className={`
            py-2.5 px-3 rounded-lg text-sm font-medium border transition-all duration-150
            ${selectedSlot === slot.time
              ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
              : slot.available
                ? 'bg-white border-slate-200 text-slate-700 hover:border-indigo-400 hover:text-indigo-600'
                : 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
            }
          `}
        >
          {slot.label}
          {!slot.available && <span className="block text-xs font-normal">Booked</span>}
        </button>
      ))}
    </div>
  );
}
