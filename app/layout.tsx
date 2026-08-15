'use client'

import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Providers } from './providers'
import { Toaster } from 'react-hot-toast'
import DarkModeToggle from '@/components/DarkModeToggle'
import { I18nextProvider } from 'react-i18next'
import i18n from '@/lib/i18n'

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
        <I18nextProvider i18n={i18n}>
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
        </I18nextProvider>
      </body>
    </html>
  )
}
