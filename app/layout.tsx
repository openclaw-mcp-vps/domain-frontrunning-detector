import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Domain Frontrunning Detector — Stop Registrars From Stealing Your Searches',
  description: 'Safely check domain availability without revealing your searches to registrars. Get alerted when domains get registered after your searches — a sign of frontrunning.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="81741d04-7de6-4946-925e-61ae10d9be97"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
