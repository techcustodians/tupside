import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

import './globals.css';
import '@tupside/ui/styles.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Tupside',
  description: 'Enterprise music distribution, publishing, and artist management platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans`}>{children}</body>
    </html>
  );
}
