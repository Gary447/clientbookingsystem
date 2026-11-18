import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { sendConfirmationEmail } from '@/lib/nodemailer';
import { appendToGoogleSheets } from '@/lib/googleSheets';
import type Stripe from 'stripe';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    console.error('Missing STRIPE_WEBHOOK_SECRET');
    return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 });
  }

  let event: Stripe.Event;
  try {
    event = getStripe().webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Webhook signature verification failed';
    console.error('Webhook verification failed:', message);
    return NextResponse.json({ error: message }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const metadata = session.metadata;

    if (!metadata) {
      console.error('No metadata on checkout session:', session.id);
      return NextResponse.json({ received: true });
    }

    // Membership sign-ups: log to Sheets only (booking email doesn't apply)
    if (metadata.kind === 'membership') {
      try {
        await appendToGoogleSheets({
          timestamp: new Date().toISOString(),
          name: session.customer_details?.name ?? '',
          email: session.customer_details?.email ?? '',
          phone: session.customer_details?.phone ?? '',
          service: `Membership: ${metadata.plan} (${metadata.billing})`,
          bookingDate: '',
          bookingTime: '',
          paymentStatus: 'subscribed',
        });
      } catch (sheetsError) {
        console.error('Failed to log membership to Google Sheets:', sheetsError);
      }
      return NextResponse.json({ received: true });
    }

    const {
      customerName,
      customerEmail,
      customerPhone,
      bookingDate,
      bookingTime,
      service,
      servicePrice,
    } = metadata;

    // Send confirmation emails
    try {
      await sendConfirmationEmail({
        customerName,
        customerEmail,
        customerPhone,
        bookingDate,
        bookingTime,
        service,
        servicePrice,
      });
      console.log('Confirmation emails sent for session:', session.id);
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError);
      // Don't return error — log and continue so other tasks still run
    }

    // Log to Google Sheets
    try {
      await appendToGoogleSheets({
        timestamp: new Date().toISOString(),
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        service,
        bookingDate,
        bookingTime,
        paymentStatus: 'paid',
      });
      console.log('Booking logged to Google Sheets for session:', session.id);
    } catch (sheetsError) {
      console.error('Failed to log to Google Sheets:', sheetsError);
    }
  }

  return NextResponse.json({ received: true });
}
