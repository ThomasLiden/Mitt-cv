import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { content } from '@/lib/content'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: `${content.personal.name} - ${content.personal.role}`,
  description: content.personal.tagline,
  keywords: ['systemutvecklare', 'webbutvecklare', 'frontend', 'react', 'next.js', 'portfolio', 'cv'],
  authors: [{ name: content.personal.name }],
  openGraph: {
    title: `${content.personal.name} - ${content.personal.role}`,
    description: content.personal.tagline,
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sv" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}

