import { SiteFooter } from '@/footer';
import { SiteHeader } from '@/header';
import { SITE_URL } from '@/shared/config/site';
import { routing } from '@/shared/i18n/routing';
import { setRouteLocale } from '@/shared/i18n/routeLocale';
import '@/shared/styles/globals.css';
import { ScrollToTopButton } from '@/shared/ui';
import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getTranslations } from 'next-intl/server';
import localFont from 'next/font/local';

// The site-wide text face, preloaded everywhere. The other faces are declared where they
// are used — Balsamiq in shared/fonts/display.ts, so only its routes preload it; Montserrat
// in shared/fonts/montserrat.ts, which the header imports, so it preloads site-wide.
const geistSans = localFont({
  src: '../../shared/fonts/Geist-Variable.woff2',
  variable: '--font-geist-sans',
});

// Open Graph wants language_TERRITORY.
const OG_LOCALES: Record<string, string> = { en: 'en_GB', it: 'it_IT', uk: 'uk_UA' };

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Omit<LayoutProps, 'children'>): Promise<Metadata> {
  const locale = await setRouteLocale(params);
  const t = await getTranslations({ locale, namespace: 'site' });

  return {
    description: t('description'),
    metadataBase: new URL(SITE_URL),
    openGraph: { locale: OG_LOCALES[locale] ?? locale, siteName: t('name'), type: 'website' },
    title: { default: t('name'), template: `%s — ${t('name')}` },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const locale = await setRouteLocale(params);

  return (
    <html data-scroll-behavior="smooth" lang={locale}>
      <body
        className={`${geistSans.variable} font-sans antialiased flex min-h-screen flex-col bg-background text-foreground`}
        suppressHydrationWarning
      >
        <NextIntlClientProvider>
          <SiteHeader />

          <main className="site-page flex-1 flex flex-col">{children}</main>

          <SiteFooter />

          <ScrollToTopButton />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
