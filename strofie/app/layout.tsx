import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'Strofie — Afrikaanse poësie',
  description: 'Ontdek, lees en deel Afrikaanse gedigte.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="af">
      <body>
        <Header />
        <main className="container py-8">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
