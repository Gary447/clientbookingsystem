'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

function SuccessContent() {
  const params = useSearchParams();
  const sessionId = params.get('session_id');
  const membership = params.get('type') === 'membership';

  return (
    <div className="glow flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="card w-full max-w-md p-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent">
          <svg className="h-7 w-7 text-ink" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <polyline points="20 6 9 17 4 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-white">
          {membership ? 'Welcome to Alta Zenith' : 'You’re booked in'}
        </h1>
        <p className="mt-2 text-sm text-muted">
          {membership
            ? 'Your membership is active. See you on the gym floor.'
            : 'Payment received. A confirmation email is on its way.'}
        </p>
        {sessionId && (
          <p className="mt-6 font-mono text-xs text-muted">Ref: {sessionId.slice(-12).toUpperCase()}</p>
        )}
        <Link href="/" className="btn-primary mt-6 w-full">Back to home</Link>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={null}>
      <SuccessContent />
    </Suspense>
  );
}
