'use client';

import { useState } from 'react';
import { format, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, getDay, isSameMonth, isSameDay, isToday } from 'date-fns';
import { isDateAvailable } from '@/lib/bookingSlots';

interface BookingCalendarProps {
  selectedDate: Date | null;
  onDateSelect: (date: Date) => void;
}

export default function BookingCalendar({ selectedDate, onDateSelect }: BookingCalendarProps) {
  const [viewMonth, setViewMonth] = useState(new Date());

  const monthStart = startOfMonth(viewMonth);
  const monthEnd = endOfMonth(viewMonth);
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

  // Pad start of month to align with Mon-Sun grid
  const startPad = (getDay(monthStart) + 6) % 7; // Mon=0 ... Sun=6
  const paddedDays: (Date | null)[] = [
    ...Array(startPad).fill(null),
    ...days,
  ];

  const prevMonth = () => setViewMonth(subMonths(viewMonth, 1));
  const nextMonth = () => setViewMonth(addMonths(viewMonth, 1));

  const today = new Date();
  const isCurrentMonthOrFuture = viewMonth >= startOfMonth(today);

  return (
    <div className="rounded-xl border border-line bg-raised p-4">
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={prevMonth}
          disabled={!isCurrentMonthOrFuture || isSameMonth(viewMonth, today)}
          className="p-2 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Previous month"
        >
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h3 className="font-semibold text-white text-sm">
          {format(viewMonth, 'MMMM yyyy')}
        </h3>
        <button
          onClick={nextMonth}
          className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          aria-label="Next month"
        >
          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-1">
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => (
          <div key={d} className="text-center text-xs font-medium text-muted py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Day grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {paddedDays.map((day, i) => {
          if (!day) return <div key={`pad-${i}`} />;

          const available = isDateAvailable(day);
          const isSelected = selectedDate ? isSameDay(day, selectedDate) : false;
          const isTodayDate = isToday(day);

          return (
            <button
              key={day.toISOString()}
              onClick={() => available && onDateSelect(day)}
              disabled={!available}
              className={`
                relative h-9 w-full rounded-lg text-sm font-medium transition-all duration-150
                ${isSelected
                  ? 'bg-accent text-ink font-bold'
                  : available
                    ? 'text-white hover:bg-white/10'
                    : 'text-muted/30 cursor-not-allowed'
                }
                ${isTodayDate && !isSelected ? 'ring-1 ring-accent/60' : ''}
              `}
            >
              {format(day, 'd')}
            </button>
          );
        })}
      </div>

      <p className="text-xs text-muted mt-3 text-center">
        Weekdays only · Mon – Fri
      </p>
    </div>
  );
}
