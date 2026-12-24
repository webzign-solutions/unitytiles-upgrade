
import './globals.css';
import { SITE_URL } from '../lib/site';

const url = SITE_URL;

// Default SEO metadata
const title =
  'Tiles & Sanitaryware Showrooms in Kerala | Unity Tiles';

const description =
  'Wall and floor tiles, sanitaryware, CP fittings and adhesives at Unity Tiles showrooms in Kodakara and Alathur. Call or WhatsApp us.';

export const metadata = {
  metadataBase: new URL(url),

  title,
  description,

  keywords: [
    'tiles shop Kerala',
    'best tiles showroom Kerala',
    'tiles and sanitary shop Kerala',
  ],

  alternates: {
    canonical: '/',
  },

  openGraph: {
    title,
    description,
    url: url,
    siteName: 'Unity Tiles',
    type: 'website',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Unity Tiles showroom',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/og-image.jpg'],
  },

  icons: {
    icon: '/images/logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />

        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />

        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>{children}</body>
    </html>
  );
}
