import type {Metadata} from 'next';
import { Montserrat, Playfair_Display, Noto_Sans_Arabic } from 'next/font/google';
import localFont from 'next/font/local';
import './globals.css';

// Self-hosted text faces (ADR-006 / docs/05 §2). next/font downloads these at
// build time and serves them from `/_next/static` — no runtime request to
// Google Fonts, no DNS/TLS round-trips on 2G, no third-party cookie surface.
// Weights/styles mirror exactly what the tree uses (400–700 + italics).
const montserrat = Montserrat({
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-montserrat',
});

const playfair = Playfair_Display({
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

const notoArabic = Noto_Sans_Arabic({
  weight: ['400', '600', '700'],
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-arabic',
});

// Self-hosted icon face. Same variable file Google serves today (opsz/wght/
// FILL/GRAD), vendored into `public/fonts` so it loads same-origin and is
// preloaded — this is what eliminates the ligature-word FOUT ("diversity_3",
// "favorite", …) that broke the navbar layout. `display: 'block'` keeps the
// icon slots blank rather than painting words while the file loads; the
// `.material-symbols-outlined` clip in globals.css is the second layer.
const materialSymbols = localFont({
  src: '../public/fonts/material-symbols-outlined.woff2',
  weight: '100 700',
  style: 'normal',
  display: 'block',
  variable: '--font-symbols',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://anwn.af'),
  applicationName: "Afghanistan National Women's Network",
  title: {
    default: "Afghanistan National Women's Network (ANWN)",
    template: "%s · ANWN",
  },
  description:
    'Advancing civic advocacy, constitutional rights, educational access, and grassroots leadership across provincial networks. Dignified, independent, and dedicated to sovereign equity.',
  // `app/icon.svg` is the served favicon; declaring it keeps the link stable if
  // the file is later moved into a metadata route.
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
  },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Afghanistan National Women's Network (ANWN)",
    description:
      'Advancing civic advocacy, constitutional rights, educational access, and grassroots leadership across provincial networks. Dignified, independent, and dedicated to sovereign equity.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Afghanistan National Women's Network (ANWN)",
    description:
      'Advancing civic advocacy, constitutional rights, educational access, and grassroots leadership across provincial networks.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${playfair.variable} ${notoArabic.variable} ${materialSymbols.variable}`}
    >
      <body suppressHydrationWarning className="bg-background font-body-md text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
