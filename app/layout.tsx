import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'greek'], variable: '--font-inter' })
const jetbrains = JetBrains_Mono({ subsets: ['latin', 'greek'], variable: '--font-jetbrains' })

export const metadata: Metadata = {
  title: 'Ψηφιακός Κόσμος — Παιχνίδι Γνώσεων',
  description: 'Ο εκπαιδευτικός δημιουργεί παιχνίδι με κωδικό, οι μαθητές συμμετέχουν και συλλέγουν πόντους σε ζωντανή κατάταξη.',
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0f14',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="el" className={`dark ${inter.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
