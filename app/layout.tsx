import React from "react"
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: 'Gutters ATL - Professional Gutter Services in Atlanta',
  description: 'Expert gutter cleaning, gutter guards, power washing, and holiday light installation in Atlanta. Veteran owned. Trusted by Atlanta homeowners for over 10 years. Call (678) 737-4550.',
  keywords: 'gutter cleaning Atlanta, gutter guards Atlanta, power washing Atlanta, holiday lights Atlanta, gutter services near me',
  openGraph: {
    title: 'Gutters ATL - Professional Gutter Services in Atlanta',
    description: 'Expert gutter cleaning, gutter guards, power washing, and holiday light installation. Veteran owned, 10+ years experience.',
    url: 'https://guttersatl.com',
    siteName: 'Gutters ATL',
    type: 'website',
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased ${inter.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
