import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Navigation } from '@/components/navigation'
import { Footer } from '@/components/footer'
import './globals.css'

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins'
})

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
})

export const metadata: Metadata = {
  title: 'Aurevia Polymers | Precision Plastic Injection Molding',
  description: 'Aurevia Polymers Pvt. Ltd. - Manufacturing high-quality plastic components for electronics, appliances, packaging, and industrial applications. ISO 9001:2015 certified.',
  keywords: 'plastic injection molding, custom plastic components, OEM manufacturing, industrial plastics, prototype development, batch production, Maharashtra, India',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${inter.variable} font-sans antialiased`}>
        <Navigation />
        <main>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
