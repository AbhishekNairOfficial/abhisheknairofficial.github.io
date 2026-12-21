import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import {
  Archivo,
  Archivo_Black as ArchivoBlack,
  Inter,
  JetBrains_Mono as JetBrainsMono,
} from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import {
  JOB_TITLE,
  META_DESCRIPTION,
  META_SITE_URL,
  META_TITLE,
  NAME,
  OG_IMAGE_ALT,
  OG_IMAGE_SIZE,
  SAME_AS_PROFILE_URLS,
  SKIP_TO_MAIN_LABEL,
  THEME_STORAGE_KEY,
} from '@/config/constants';

const archivoBlack = ArchivoBlack({
  subsets: ['latin'],
  variable: '--font-archivo-black',
  weight: '400',
  display: 'swap',
});

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo-face',
  axes: ['wdth'],
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetBrainsMono = JetBrainsMono({
  weight: ['400', '500', '600', '700'],
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(META_SITE_URL),
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: META_TITLE,
    description: META_DESCRIPTION,
    url: META_SITE_URL,
    siteName: META_TITLE,
    type: 'website',
    images: [
      {
        url: `${META_SITE_URL}/opengraph-image`,
        width: OG_IMAGE_SIZE.width,
        height: OG_IMAGE_SIZE.height,
        alt: OG_IMAGE_ALT,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: META_TITLE,
    description: META_DESCRIPTION,
    images: [`${META_SITE_URL}/opengraph-image`],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var saved=localStorage.getItem('${THEME_STORAGE_KEY}');var systemDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=saved==='light'||saved==='dark'?saved:(systemDark?'dark':'light');document.documentElement.setAttribute('data-theme',resolved);}catch(e){var fallbackDark=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;document.documentElement.setAttribute('data-theme',fallbackDark?'dark':'light');}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: NAME,
    jobTitle: JOB_TITLE,
    url: META_SITE_URL,
    image: `${META_SITE_URL}/images/profile-picture.jpg`,
    description: META_DESCRIPTION,
    sameAs: SAME_AS_PROFILE_URLS,
  };

  return (
    <html
      className={`${archivoBlack.variable} ${archivo.variable} ${inter.variable} ${jetBrainsMono.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        <script
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
          type="application/ld+json"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <a
            className="skip-link"
            href="#main"
          >
            {SKIP_TO_MAIN_LABEL}
          </a>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
