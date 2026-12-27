import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Inter_Tight, Manrope } from 'next/font/google';
import { CONTENT } from '@/data/content';
import { origin, person, Schema, sectionMeta } from './seo';
import { SmoothScroll } from '@/components/SmoothScroll';
import './globals.css';

const geist = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist',
  weight: '100 900',
  display: 'swap',
});

const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
  display: 'swap',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-inter-tight',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FAFAFA',
  colorScheme: 'light',
};

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  ...sectionMeta('home'),
  authors: [{ name: CONTENT.name, url: origin }],
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } },
};

const graph = [
  {
    '@type': 'WebSite',
    '@id': origin + '/#site',
    url: origin + '/',
    name: CONTENT.name,
    publisher: { '@id': person },
  },
  {
    '@type': 'ProfilePage',
    '@id': origin + '/#profile',
    url: origin + '/',
    mainEntity: { '@id': person },
  },
  {
    '@type': 'Person',
    '@id': person,
    name: CONTENT.name,
    url: origin + '/',
    image: origin + '/images/ashish-portrait-bw.png',
    email: 'mailto:' + CONTENT.contact.email,
    description: CONTENT.about,
    sameAs: [CONTENT.contact.linkedin, CONTENT.contact.github],
    homeLocation: { '@type': 'City', name: 'Chennai' },
    knowsAbout: [
      'Network security',
      'Security operations',
      'Vulnerability assessment',
      'Full-stack web development',
    ],
    knowsLanguage: ['English', 'Tamil', 'Telugu'],
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${geist.variable} ${geistMono.variable} ${interTight.variable} ${manrope.variable}`}
    >
      <head>
        <link rel="preload" href="/images/ashish-portrait-bw.png" as="image" />
      </head>
      <body className="font-sans bg-bg text-ink antialiased">
        <Schema graph={graph} />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
