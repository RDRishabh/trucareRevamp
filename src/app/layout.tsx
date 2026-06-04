import type { Metadata } from 'next';
import { Hanken_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import './globals.css';

const hanken = Hanken_Grotesk({
  subsets: ['latin'],
  variable: '--font-hanken',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['400', '500', '600'],
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono-labs',
  weight: ['500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'TRUCARE | Healing Powered by Plants, Perfected by Science',
  description: 'Harnessing plant-based power and dermatology-backed innovation for fast, visible results. Experience the new standard in medical wellness.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${hanken.variable} ${inter.variable} ${jetbrains.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-background text-on-background font-inter selection:bg-success-teal selection:text-white flex flex-col">
        <CartProvider>
          <Header />
          <CartDrawer />
          <div className="flex-1 flex flex-col">
            {children}
          </div>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
