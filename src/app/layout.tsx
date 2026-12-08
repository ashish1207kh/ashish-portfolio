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

export const metadata: Metadata = {
  metadataBase: new URL('https://ashishcybersec.site'),
  title: {
    default: 'Ashish N — Full-Stack Developer & Cyber Security Analyst',
    template: '%s | Ashish N',
  },
  description:
    'Portfolio of Ashish N — Final-year B.E. CSE (Cyber Security) student, Full-Stack Developer, Cyber Security Analyst, and Network Security Engineer based in Chennai.',
  keywords: [
    'Ashish N',
    'Full-Stack Developer',
    'Cyber Security Analyst',
    'Network Security Engineer',
    'SentinelGrid-SOC',
    'BGP Self-Healing',
    'Chennai',
    'Portfolio',
  ],
  authors: [{ name: 'Ashish N', url: 'https://ashishcybersec.site' }],
  creator: 'Ashish N',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Ashish N — Full-Stack Developer & Cyber Security Analyst',
    description:
      'I build secure, fast web applications — and the systems that defend them.',
    url: 'https://ashishcybersec.site',
    siteName: 'Ashish N',
    images: ['/images/og-image.jpg'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ashish N — Full-Stack Developer & Cyber Security Analyst',
    description:
      'I build secure, fast web applications — and the systems that defend them.',
    images: ['/images/og-image.jpg'],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Ashish N',
  url: 'https://ashishcybersec.site',
  email: 'mailto:ashishmails06@gmail.com',
  jobTitle: 'Full-Stack Developer & Cyber Security Analyst',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Chennai',
    addressRegion: 'Tamil Nadu',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.linkedin.com/in/ashish-naveen',
    'https://github.com/ashish1207kh',
  ],
};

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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
