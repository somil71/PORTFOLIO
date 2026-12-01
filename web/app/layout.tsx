import type { Metadata } from 'next';
import './globals.css';
import './appearance.css';
import './showcase.css';
import './community.css';
import './evidence.css';
import { siteUrl } from '../lib/site';

const themeInitialization = `(function(){var theme;try{theme=localStorage.getItem('portfolio-theme')}catch(e){}if(theme!=='dark'&&theme!=='light'){theme=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=theme})()`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Somil Jha — Developer Portfolio',
  description:
    'Projects, skills and community work by Somil Jha, a software developer and GDG on Campus lead at IILM University.',
  authors: [{ name: 'Somil Jha', url: 'https://github.com/somil71' }],
  openGraph: {
    type: 'website', siteName: 'Somil Jha', title: 'Somil Jha — Software, systems & AI research',
    description: 'Independently built projects, inspectable engineering evidence and campus community work.',
    images: [{ url: '/portfolio/social-card.png', width: 1200, height: 630, alt: 'Somil Jha — full-stack development, systems tooling and AI research' }],
  },
  twitter: { card: 'summary_large_image', images: ['/portfolio/social-card.png'] },
  icons: { icon: '/icon.svg', apple: '/portfolio/apple-touch-icon.png' },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitialization }} /></head>
      <body>{children}</body>
    </html>
  );
}
