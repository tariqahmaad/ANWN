import type {Metadata} from 'next';
import localFont from 'next/font/local';
import './globals.css';

// Text faces are self-hosted (ADR-006 / docs/05 §2, NFR-3/NFR-6): the woff2
// files live in `public/fonts` and the @font-face rules in globals.css. They
// used to come from `next/font/google`, which fetches Google's CSS during the
// build — that made production builds depend on a third party and failed on
// Vercel when Google's response could not be parsed. Same files, same metrics,
// zero build-time network.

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
      className={materialSymbols.variable}
    >
      <body suppressHydrationWarning className="bg-background font-body-md text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
