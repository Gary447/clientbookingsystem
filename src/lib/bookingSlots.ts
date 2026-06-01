import { format, addMinutes, setHours, setMinutes, isWeekend, isBefore, startOfDay } from 'date-fns';

export interface TimeSlot {
  id: string;
  time: string;
  label: string;
  available: boolean;
}

const START_HOUR = 9;
const END_HOUR = 17;
const SLOT_DURATION_MINUTES = 60;

export function generateTimeSlots(date: Date): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const dayStart = startOfDay(date);

  let current = setMinutes(setHours(dayStart, START_HOUR), 0);
  const end = setMinutes(setHours(dayStart, END_HOUR), 0);

  while (isBefore(current, end)) {
    const timeStr = format(current, 'HH:mm');
    const label = format(current, 'h:mm a');
    slots.push({
      id: timeStr,
      time: timeStr,
      label,
      available: true,
    });
    current = addMinutes(current, SLOT_DURATION_MINUTES);
  }

  return slots;
}

export function isDateAvailable(date: Date): boolean {
  const today = startOfDay(new Date());
  if (isBefore(date, today)) return false;
  if (isWeekend(date)) return false;
  return true;
}

export function formatBookingDate(dateStr: string): string {
  const date = new Date(dateStr);
  return format(date, 'EEEE, d MMMM yyyy');
}

export function formatBookingTime(timeStr: string): string {
  const [hours, minutes] = timeStr.split(':').map(Number);
  const date = setMinutes(setHours(new Date(), hours), minutes);
  return format(date, 'h:mm a');
}
