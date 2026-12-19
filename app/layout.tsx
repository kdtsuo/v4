import type { Metadata } from 'next';
import { Inter, Shrikhand } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import './App.css';
import { AuthProvider, ToastProvider } from '@/contexts';
import { Navbar } from '@/components/';
import { Footer } from '@/components/';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Script from 'next/script';
import { cn } from '@/lib/utils';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

// Page and section titles: the closest match to the lettering in the KDT logo.
const shrikhand = Shrikhand({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-shrikhand',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://kdtsuo.vercel.app'),
  title: 'kdt ♥ kpop dance team',
  description:
    'all things kpop at ubco! dance classes, events, performances and meetups for all kpop fans ♥',
  openGraph: {
    images: [
      {
        url: '/assets/img/kdtlogobanner.webp',
        width: 1200,
        height: 630,
        alt: 'KDT Logo',
      },
    ],
  },
  twitter: {
    images: ['/assets/img/kdtlogobanner.webp'],
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={cn('font-sans', inter.variable, shrikhand.variable)}
      suppressHydrationWarning
    >
      <body className='antialiased'>
        <AuthProvider>
          <ThemeProvider attribute='class' defaultTheme='system' enableSystem>
            <ToastProvider>
              <TooltipProvider>
                <Navbar />
                {children}
                <Footer />
                <Toaster />
                <Analytics />
                <SpeedInsights />
              </TooltipProvider>
            </ToastProvider>
          </ThemeProvider>
        </AuthProvider>
        <Script id='custom-console-message' strategy='afterInteractive'>
          {`
            console.log(
              "%chey! I'm looking for a future partner to run some business with in the future that has a strong interest with shadcn-ui and react.\\nEmail me at mail@rinm.dev",
              "color: #fff; background: #111; padding: 8px; font-size: 16px; border-radius: 4px;"
            );
          `}
        </Script>
      </body>
    </html>
  );
}
