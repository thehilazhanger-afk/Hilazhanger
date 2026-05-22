import type { Metadata } from 'next'
import { Playfair_Display, Lora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif'
})

const lora = Lora({ 
  subsets: ["latin"],
  weight: ['400', '500', '600'],
  variable: '--font-sans'
})

export const metadata: Metadata = {
  title: 'Hilaz Hanger | Where Fantasy Unfolds',
  description: 'Discover timeless elegance and romantic luxury at Hilaz Hanger. Curated women\'s fashion where fantasy unfolds.',
  keywords: ['luxury fashion', 'women\'s clothing', 'romantic style', 'elegant dresses', 'premium fashion'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${playfair.variable} ${lora.variable} font-serif antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
