import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/components/theme-provider';
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: {
    default: 'Kalika Papers Hub - Your One-Stop Disposable Goods Supplier',
    template: '%s | Kalika Papers Hub',
  },
  description: 'Kalika Papers offers a wide range of quality disposable paper and plastic products in Sinnar. From plastic bags to paper dishes, we have it all. Contact Raj Dhonnat for orders.',
  keywords: ['Kalika Papers', 'disposable goods', 'Sinnar', 'paper dish', 'plastic carry bag', 'paper glass', 'Raj Dhonnat'],
  openGraph: {
    title: 'Kalika Papers Hub - Your One-Stop Disposable Goods Supplier',
    description: 'Quality disposable paper and plastic products in Sinnar. Contact us for bulk orders.',
    url: 'https://kalika-papers-hub.vercel.app', // Replace with your actual domain
    siteName: 'Kalika Papers Hub',
    images: [
      {
        url: 'https://picsum.photos/seed/kalika-og/1200/630', // Replace with a proper OG image
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn('min-h-screen font-body antialiased', inter.variable, spaceGrotesk.variable)}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="relative flex min-h-dvh flex-col bg-background">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
