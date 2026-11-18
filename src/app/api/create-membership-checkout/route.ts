import { NextRequest, NextResponse } from 'next/server';
import { getStripe } from '@/lib/stripe';
import { PLANS } from '@/lib/catalog';

export async function POST(request: NextRequest) {
  try {
    const { planId, billing } = (await request.json()) as { planId: string; billing: 'monthly' | 'annual' };

    // Price is looked up on the server, never trusted from the browser
    const plan = PLANS.find((p) => p.id === planId);
    if (!plan) return NextResponse.json({ error: 'Unknown plan' }, { status: 400 });

    const annual = billing === 'annual';
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

    const session = await getStripe().checkout.sessions.create({
      mode: 'subscription',
      line_items: [
        {
          price_data: {
            currency: 'gbp',
            product_data: { name: `Alta Zenith ${plan.name} membership` },
            unit_amount: annual ? plan.annualPence * 12 : plan.monthlyPence,
            recurring: { interval: annual ? 'year' : 'month' },
          },
          quantity: 1,
        },
      ],
      metadata: { kind: 'membership', plan: plan.name, billing },
      success_url: `${baseUrl}/success?type=membership&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/cancel`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error: unknown) {
    console.error('Membership checkout error:', error);
    const message = error instanceof Error ? error.message : 'Failed to create checkout session';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
