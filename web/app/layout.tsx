import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Somil Jha — The Workbench (A Portfolio That Runs)',
  description:
    'A distributed systems portfolio that runs: deterministic consensus simulator, RFC 6962 transparency log, and verifiable cryptographic receipts.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
