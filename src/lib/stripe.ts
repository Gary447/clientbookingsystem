import Stripe from 'stripe';

let client: Stripe | null = null;

// Created on first use so the site still builds/runs before keys are added
export function getStripe(): Stripe {
  if (!process.env.STRIPE_SECRET_KEY) {
    throw new Error('Payments not set up yet: add STRIPE_SECRET_KEY to your environment.');
  }
  client ??= new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: '2023-10-16',
    typescript: true,
  });
  return client;
}

export interface BookingMetadata {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  bookingDate: string;
  bookingTime: string;
  service: string;
  servicePrice: string;
}
