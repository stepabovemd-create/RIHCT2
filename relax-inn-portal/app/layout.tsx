import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Relax Inn – Hartford City | Affordable Extended Stay',
  description: 'Relax Inn Hartford City: simple, affordable motel rooms with weekly and monthly rates. Clean rooms, Wi‑Fi, parking, and friendly service.',
  themeColor: '#1d4ed8',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
