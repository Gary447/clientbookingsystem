export default function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-muted sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} Alta Zenith Fitness</p>
        <p>Payments secured by Stripe</p>
      </div>
    </footer>
  );
}
