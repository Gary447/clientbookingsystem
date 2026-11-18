import type { Metadata } from 'next';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Alta Zenith Fitness',
  description: 'Memberships, classes and personal training at Alta Zenith Fitness.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-ink">
        {process.env.NEXT_PUBLIC_TEST_MODE === 'true' && (
          <div className="bg-accent px-4 py-1.5 text-center text-xs font-semibold text-ink">
            TEST VERSION — use card 4242 4242 4242 4242, any future date, any CVC. No real money is taken.
          </div>
        )}
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
