import type { Metadata } from 'next';
import './globals.css';
import './appearance.css';
import './showcase.css';
import './community.css';

const themeInitialization = `(function(){var theme;try{theme=localStorage.getItem('portfolio-theme')}catch(e){}if(theme!=='dark'&&theme!=='light'){theme=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=theme})()`;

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
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInitialization }} /></head>
      <body>{children}</body>
    </html>
  );
}
