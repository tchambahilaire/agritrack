import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Providers } from './providers'
import { Toaster } from 'react-hot-toast'
import DarkModeToggle from '@/components/DarkModeToggle'

export const metadata: Metadata = {
  metadataBase: new URL('https://agritrack.com'),
  title: {
    default: 'AgriTrack - Traçabilité Agricole Camerounaise',
    template: '%s | AgriTrack',
  },
  description: 'Plateforme de traçabilité des produits agricoles au Cameroun. Connectez-vous directement avec les agriculteurs camerounais.',
  keywords: ['agriculture', 'cameroun', 'traçabilité', 'produits agricoles', 'agritrack', 'agriculteurs', 'consommateurs'],
  authors: [{ name: 'AgriTrack Team' }],
  openGraph: {
    title: 'AgriTrack - Traçabilité Agricole Camerounaise',
    description: 'Connectez-vous directement avec les agriculteurs camerounais',
    url: 'https://agritrack.com',
    siteName: 'AgriTrack',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgriTrack - Traçabilité Agricole Camerounaise',
    description: 'Connectez-vous directement avec les agriculteurs camerounais',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://agritrack.com',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#007a5e',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body>
        <Providers>
          {children}
          <Toaster 
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#007a5e',
                color: '#fff',
                borderRadius: '16px',
              },
              success: {
                style: {
                  background: '#007a5e',
                },
              },
              error: {
                style: {
                  background: '#dc2626',
                },
              },
            }}
          />
          <DarkModeToggle />
        </Providers>
      </body>
    </html>
  )
}
// Ajouter dans le Toaster
<Toaster
  position="top-right"
  toastOptions={{
    duration: 4000,
    style: {
      background: '#1a1a1a',
      color: '#fff',
      borderRadius: '16px',
      padding: '16px',
    },
    success: {
      style: {
        background: '#059669',
      },
      icon: '✅',
    },
    error: {
      style: {
        background: '#DC2626',
      },
      icon: '❌',
    },
    loading: {
      style: {
        background: '#2563EB',
      },
    },
  }}
/>
