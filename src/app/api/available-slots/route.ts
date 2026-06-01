import { NextRequest, NextResponse } from 'next/server';
import { generateTimeSlots, isDateAvailable } from '@/lib/bookingSlots';
import { parse } from 'date-fns';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const dateStr = searchParams.get('date');

  if (!dateStr) {
    return NextResponse.json({ error: 'Date parameter is required' }, { status: 400 });
  }

  const date = parse(dateStr, 'yyyy-MM-dd', new Date());

  if (!isDateAvailable(date)) {
    return NextResponse.json({ slots: [] });
  }

  const slots = generateTimeSlots(date);

  // In a real app, you'd filter out already-booked slots from a database
  return NextResponse.json({ slots });
}
