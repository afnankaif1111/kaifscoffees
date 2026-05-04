// src/app/layout.tsx
import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import '../styles/globals.css'
import { Providers } from '@/components/layout/Providers'
import { Navbar } from '@/components/layout/Navbar'
import { CustomCursor } from '@/components/ui/CustomCursor'
import { PageLoader } from '@/components/ui/PageLoader'
import { Toaster } from 'react-hot-toast'

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: ['300', '400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: {
    default: "Kaif's Coffees — Premium Coffee & Bites",
    template: "%s | Kaif's Coffees",
  },
  description: 'Premium coffee, gourmet burgers, and quick bites. Order now for lightning-fast delivery.',
  keywords: ['coffee', 'burgers', 'delivery', 'premium', 'kaifs coffees'],
  openGraph: {
    title: "Kaif's Coffees",
    description: 'Premium coffee, gourmet burgers, and quick bites delivered to your door.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link 
          rel="preconnect" 
          href="https://api.fontshare.com" 
        />
        <link 
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap" 
          rel="stylesheet" 
        />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className={`${outfit.variable} font-body bg-[#0d0905] text-cream-100 overflow-x-hidden`}>
        <Providers>
          <CustomCursor />
          <PageLoader />
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: '#150e07',
                color: '#f5e6c8',
                border: '1px solid rgba(212, 132, 42, 0.3)',
                fontFamily: 'var(--font-outfit)',
              },
              success: {
                iconTheme: { primary: '#d4842a', secondary: '#0d0905' },
              },
              error: {
                iconTheme: { primary: '#ef4444', secondary: '#0d0905' },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}
