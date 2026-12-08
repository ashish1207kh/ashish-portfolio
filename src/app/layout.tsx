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
  title: 'Ashish N — Full-Stack Developer & Cyber Security Analyst',
  description:
    'I build secure, fast web applications — and the systems that defend them.',
  openGraph: {
    title: 'Ashish N — Full-Stack Developer & Cyber Security Analyst',
    description:
      'I build secure, fast web applications — and the systems that defend them.',
    images: ['/images/og-image.jpg'],
    type: 'website',
  },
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
        {children}
      </body>
    </html>
  );
}
