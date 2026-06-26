import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
  preload: true,
  fallback: ['system-ui', 'sans-serif'],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: true,
  fallback: ['ui-monospace', 'monospace'],
})

export const metadata: Metadata = {
  title: 'NeuraFlow — AI Data Automation Platform',
  description:
    'Automate data pipelines with AI precision. Real-time sync, smart alerts, 200+ integrations. Start free.',
  robots: { index: true, follow: true },
  alternates: {
    canonical: 'https://neuraflow.vercel.app',
  },
  openGraph: {
    title: 'NeuraFlow — AI Data Automation Platform',
    description:
      'Automate data pipelines with AI precision. Real-time sync, smart alerts, 200+ integrations. Start free.',
    url: 'https://neuraflow.vercel.app',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'NeuraFlow — AI Data Automation Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NeuraFlow — AI Data Automation Platform',
    description:
      'Automate data pipelines with AI precision. Real-time sync, smart alerts, 200+ integrations. Start free.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-arctic text-nocturnal antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
