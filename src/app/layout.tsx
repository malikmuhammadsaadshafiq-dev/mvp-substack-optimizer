import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SubStack Optimizer',
  description: 'SaaS subscription management platform calculating license utilization rates',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-bg-base text-text-primary antialiased">
        {children}
      </body>
    </html>
  )
}