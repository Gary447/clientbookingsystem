import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { SERVICES } from '@/lib/catalog';

export async function POST(request: NextRequest) {
  try {
    const { customerName, customerEmail, customerPhone, bookingDate, bookingTime, serviceId } =
      (await request.json()) as Record<string, string>;

    if (!customerName || !customerEmail || !customerPhone || !bookingDate || !bookingTime || !serviceId) {
      return NextResponse.json({ error: 'Missing required booking fields' }, { status: 400 });
    }

    // Price is looked up on the server, never trusted from the browser
    const service = SERVICES.find((s) => s.id === serviceId);
    if (!service) return NextResponse.json({ error: 'Unknown service' }, { status: 400 });

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    const session = await getStripe().checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      customer_email: customerEmail,
      line_items: [
        {
          price_data: {
            currency: 'gbp',
            product_data: {
              name: service.name,
              description: `Booking for ${bookingDate} at ${bookingTime}`,
            },
            unit_amount: service.priceInPence,
          },
          quantity: 1,
        },
      ],
      metadata: {
        kind: 'booking',
        customerName,
        customerEmail,
        customerPhone,
        bookingDate,
        bookingTime,
        service: service.name,
        servicePrice: service.price,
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
