import Link from 'next/link';

export default function CancelPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-16">
      <div className="card w-full max-w-md p-8 text-center">
        <h1 className="font-display text-3xl font-bold text-white">Payment cancelled</h1>
        <p className="mt-2 text-sm text-muted">No money was taken and nothing was booked.</p>
        <div className="mt-6 flex flex-col gap-3">
          <Link href="/pricing" className="btn-primary">Back to pricing</Link>
          <Link href="/book" className="btn-ghost">Book a session</Link>
        </div>
      </div>
    </div>
  );
}
