import Link from 'next/link';

const FEATURES = [
  { title: 'Book in seconds', body: 'Classes, PT and inductions — pick a time and pay in one flow.' },
  { title: 'Flexible memberships', body: 'Monthly or yearly. Upgrade or cancel whenever you like.' },
  { title: 'Track your progress', body: 'Log lifts, see PBs and watch your numbers climb.' },
];

export default function HomePage() {
  return (
    <>
      <section className="glow">
        <div className="mx-auto max-w-4xl px-4 pb-20 pt-20 text-center sm:pt-28">
          <p className="eyebrow">Alta Zenith Fitness</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
            Train higher.
            <br />
            <span className="text-accent">Reach your peak.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">
            A local gym with real coaching, great classes and simple online booking.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/pricing" className="btn-primary">See memberships</Link>
            <Link href="/book" className="btn-ghost">Book a session</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 pb-24 sm:grid-cols-3">
        {FEATURES.map((f, i) => (
          <div key={f.title} className="card p-6">
            <span className="font-display text-sm font-semibold text-accent">0{i + 1}</span>
            <h3 className="mt-3 font-display text-xl font-semibold text-white">{f.title}</h3>
            <p className="mt-2 text-sm text-muted">{f.body}</p>
          </div>
        ))}
      </section>
    </>
  );
}
