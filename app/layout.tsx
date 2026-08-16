import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Providers } from './providers'
import { Toaster } from 'react-hot-toast'
import DarkModeToggle from '@/components/DarkModeToggle'

export const metadata: Metadata = {
  title: 'AgriTrack - Traçabilité Agricole Camerounaise',
  description: 'Plateforme de traçabilité des produits agricoles au Cameroun',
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
