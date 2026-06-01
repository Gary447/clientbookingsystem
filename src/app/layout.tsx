import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Book a Session | Professional Booking',
  description: 'Book your consultation or session online. Easy scheduling with secure payment.',
  keywords: ['booking', 'consultation', 'appointment', 'schedule'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50">
        {children}
      </body>
    </html>
  );
}
