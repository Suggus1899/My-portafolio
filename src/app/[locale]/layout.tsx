import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing, type AppLocale} from '@/i18n/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}
import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import '../globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollProgressBar from '@/components/ScrollProgressBar';
import ScrollToTop from '@/components/ScrollToTop';
import SchemaOrg from '@/components/SchemaOrg';
import { SITE_URL } from '@/config/constants';
import { getLocalizedAlternates, ogImage, ogLocale, resolveAppLocale } from '@/lib/seo';
import { Analytics } from '@vercel/analytics/next';
import { MotionConfig } from 'framer-motion';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' });

const siteUrl = SITE_URL;

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const { locale } = await params;
  const appLocale = resolveAppLocale(locale);

  const t = await getTranslations({ locale: appLocale, namespace: 'Index' });

  return {
    metadataBase: new URL(siteUrl),
    title: t('title'),
    description: t('description'),
    alternates: getLocalizedAlternates(appLocale),
    openGraph: {
      title: t('title'),
      description: t('description'),
      url: `/${appLocale}`,
      siteName: 'Gustavo Colina',
      locale: ogLocale[appLocale],
      type: 'website',
      images: [ogImage]
    },
    twitter: {
      card: 'summary_large_image',
      title: t('title'),
      description: t('description'),
      images: [ogImage.url]
    }
  };
}

export default async function RootLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as AppLocale)) {
    notFound();
  }
 
  // Without this next-intl reads the locale from headers(), which opts every page out of static rendering.
  setRequestLocale(locale);

  const [messages, tHero] = await Promise.all([
    getMessages(),
    getTranslations({ locale: locale as AppLocale, namespace: 'Hero' })
  ]);
 
  return (
    <html lang={locale} suppressHydrationWarning>
      <head />
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased bg-white text-zinc-900 dark:bg-[#0a0a0a] dark:text-zinc-100 transition-colors duration-300 selection:bg-zinc-800 selection:text-white dark:selection:bg-zinc-200 dark:selection:text-black`} suppressHydrationWarning>
        <SchemaOrg siteUrl={siteUrl} locale={locale as AppLocale} jobTitle={tHero('role')} />
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <NextIntlClientProvider messages={messages}>
            <MotionConfig reducedMotion="user">
              <ScrollProgressBar />
              <Navbar />
              <main id="main-content" className="pt-24 min-h-screen page-gradient">
                {children}
              </main>
              <Footer />
              <ScrollToTop />
            </MotionConfig>
          </NextIntlClientProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
