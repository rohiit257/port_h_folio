import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Portfolio | Developer & B.Tech Student',
  description: 'Portfolio of a B.Tech final year student and developer. Showcasing projects, skills, and experience in web development.',
  keywords: ['developer', 'portfolio', 'B.Tech', 'web development', 'student', 'React', 'Next.js'],
  authors: [{ name: 'Developer' }],
  viewport: 'width=device-width, initial-scale=1',
  openGraph: {
    title: 'Portfolio | Developer & B.Tech Student',
    description: 'Portfolio of a B.Tech final year student and developer.',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

