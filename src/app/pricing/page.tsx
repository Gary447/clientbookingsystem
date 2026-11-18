'use client';

import { useState } from 'react';
import Link from 'next/link';
import { PLANS, formatPence } from '@/lib/catalog';

const FAQ = [
  { q: 'Is there a joining fee?', a: 'No. You only pay your monthly or yearly membership.' },
  { q: 'Can I cancel?', a: 'Yes. Monthly plans cancel any time with 30 days notice.' },
  { q: 'Can I try before I join?', a: 'Book a class drop-in or an induction first — no membership needed.' },
];

export default function PricingPage() {
  const [annual, setAnnual] = useState(false);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const join = async (planId: string) => {
    setLoadingId(planId);
    setError(null);
    try {
      const res = await fetch('/api/create-membership-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId, billing: annual ? 'annual' : 'monthly' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not start checkout');
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Something went wrong');
      setLoadingId(null);
    }
  };

  return (
    <div className="glow">
      <div className="mx-auto max-w-6xl px-4 pb-24 pt-16 sm:pt-24">
        <div className="text-center">
          <p className="eyebrow">Pricing</p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Simple plans. No contracts.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-muted">Pick a plan, start training today.</p>

          {/* Monthly / annual toggle */}
          <div className="mt-8 inline-flex rounded-full border border-line bg-surface p-1 text-sm">
            {(['Monthly', 'Yearly'] as const).map((label) => {
              const active = (label === 'Yearly') === annual;
              return (
                <button
                  key={label}
                  onClick={() => setAnnual(label === 'Yearly')}
                  className={`rounded-full px-5 py-2 font-semibold transition-colors ${
                    active ? 'bg-accent text-ink' : 'text-muted hover:text-white'
                  }`}
                >
                  {label}
                  {label === 'Yearly' && <span className={active ? ' text-ink/70' : ' text-accent'}> −20%</span>}
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <p className="mx-auto mt-6 max-w-md rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-center text-sm text-red-300">
            {error}
          </p>
        )}

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {PLANS.map((plan) => {
            const price = annual ? plan.annualPence : plan.monthlyPence;
            return (
              <div
                key={plan.id}
                className={`card relative flex flex-col p-7 ${
                  plan.highlighted ? 'border-accent/60 shadow-[0_0_60px_-20px_rgba(212,255,58,0.45)]' : ''
                }`}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-bold text-ink">
                    Most popular
                  </span>
                )}
                <h2 className="font-display text-2xl font-semibold text-white">{plan.name}</h2>
                <p className="mt-1 text-sm text-muted">{plan.tagline}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-5xl font-bold text-white">{formatPence(price)}</span>
                  <span className="mb-1.5 text-sm text-muted">/month</span>
                </div>
                <p className="mt-1 h-5 text-xs text-muted">
                  {annual ? `Billed ${formatPence(price * 12)} yearly` : ''}
                </p>
                <button
                  onClick={() => join(plan.id)}
                  disabled={loadingId !== null}
                  className={`mt-6 w-full ${plan.highlighted ? 'btn-primary' : 'btn-ghost'}`}
                >
                  {loadingId === plan.id ? 'Opening checkout…' : `Join ${plan.name}`}
                </button>
                <ul className="mt-7 space-y-3 text-sm">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-white/90">
                      <svg className="mt-0.5 h-4 w-4 flex-none text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="card mt-6 flex flex-col items-start justify-between gap-4 p-7 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-xl font-semibold text-white">Not ready to commit?</h3>
            <p className="mt-1 text-sm text-muted">Book a single class, PT session or induction.</p>
          </div>
          <Link href="/book" className="btn-ghost">Book one session</Link>
        </div>

        <div className="mx-auto mt-20 max-w-2xl">
          <h2 className="text-center font-display text-3xl font-bold text-white">Questions</h2>
          <div className="mt-8 divide-y divide-line border-y border-line">
            {FAQ.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-white">
                  {item.q}
                  <span className="text-accent transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
