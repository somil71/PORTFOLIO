import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Somil Jha — Developer Portfolio',
  description:
    'Projects, skills and community work by Somil Jha, a software developer and GDG on Campus lead at IILM University.',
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
