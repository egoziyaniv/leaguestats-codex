import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Soccer League Management',
  description: 'Comprehensive soccer league statistics and management',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
