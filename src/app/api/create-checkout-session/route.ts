import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import type { BookingMetadata } from '@/lib/stripe';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      bookingDate,
      bookingTime,
      service,
      servicePrice,
      priceInPence,
    } = body as BookingMetadata & { priceInPence: number };

    if (!customerName || !customerEmail || !customerPhone || !bookingDate || !bookingTime || !service) {
      return NextResponse.json({ error: 'Missing required booking fields' }, { status: 400 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: customerEmail,
      line_items: [
        {
          price_data: {
            currency: 'gbp',
            product_data: {
              name: service,
              description: `Booking for ${bookingDate} at ${bookingTime}`,
            },
            unit_amount: priceInPence,
          },
          quantity: 1,
        },
      ],
      metadata: {
        customerName,
        customerEmail,
        customerPhone,
        bookingDate,
        bookingTime,
        service,
        servicePrice,
      },
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/cancel`,
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error: unknown) {
    console.error('Stripe checkout error:', error);
    const message = error instanceof Error ? error.message : 'Failed to create checkout session';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
