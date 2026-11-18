import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#d4ff3a" />
        <path d="M7 24 L16 8 L25 24 Z M12.5 24 L16 17.5 L19.5 24" fill="none" stroke="#0a0a0c" strokeWidth="2.4" strokeLinejoin="round" />
      </svg>
      <span className="font-display text-lg font-bold tracking-tight text-white">
        Alta Zenith
      </span>
    </Link>
  );
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ink/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
        <Logo />
        <nav className="flex items-center gap-1 text-sm sm:gap-2">
          <Link href="/pricing" className="rounded-full px-3 py-2 text-muted transition-colors hover:text-white">
            Pricing
          </Link>
          <Link href="/book" className="rounded-full px-3 py-2 text-muted transition-colors hover:text-white">
            Book
          </Link>
          <Link href="/pricing" className="btn-primary !px-4 !py-2 text-sm">
            Join
          </Link>
        </nav>
      </div>
    </header>
  );
}
