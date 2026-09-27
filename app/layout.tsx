import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: "Afghanistan National Women's Network (ANWN)",
  description:
    'Advancing civic advocacy, constitutional rights, educational access, and grassroots leadership across provincial networks. Dignified, independent, and dedicated to sovereign equity.',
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,300..900;1,300..900&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Noto+Sans+Arabic:wght@400;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning className="bg-background font-body-md text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
