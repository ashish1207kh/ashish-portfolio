import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

import { CONTENT } from '@/data/content';
import { origin, person, Schema, sectionMeta } from './seo';

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  ...sectionMeta('home'),
  authors: [{ name: CONTENT.name, url: origin }],
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } },
};

const graph = [
  { '@type': 'WebSite', '@id': origin + '/#site', url: origin + '/', name: CONTENT.name, publisher: { '@id': person } },
  { '@type': 'Person', '@id': person, name: CONTENT.name, url: origin + '/',
    description: CONTENT.about, sameAs: [CONTENT.contact.linkedin, CONTENT.contact.github],
    homeLocation: { '@type': 'City', name: 'Chennai' },
    knowsAbout: ['Network security', 'Security operations', 'Vulnerability assessment', 'Web development'],
    knowsLanguage: ['English', 'Tamil', 'Telugu'] },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans bg-bg text-text-main scanlines selection:bg-cyan/20 selection:text-cyan">
        <Schema graph={graph} />
        {children}
      </body>
    </html>
  );
}
